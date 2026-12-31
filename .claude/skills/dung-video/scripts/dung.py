"""Cắt khoảng lặng, thêm phụ đề tô màu từng từ, nhạc nền và chuẩn âm lượng."""
import argparse
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path


def run(cmd):
    r = subprocess.run([str(c) for c in cmd], capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"Lỗi khi chạy {Path(str(cmd[0])).name}:\n{(r.stderr or r.stdout)[-1500:]}")
    return r.stdout


def probe(path):
    return json.loads(run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", path]))


def stamp(t, sep=","):
    ms = round(t * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02}{sep}{ms % 1000:03}"


def transcribe(path, model, lang):
    """Trả về các dòng ngắn; mỗi dòng là danh sách (bắt đầu, kết thúc, từ)."""
    # Tải mô hình qua HTTPS thường: kiểu tải Xet cần thêm máy chủ ngoài danh sách cho phép
    os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
    import numpy as np
    from faster_whisper import WhisperModel

    # Giải mã bằng FFmpeg: bộ giải mã đi kèm faster-whisper lỗi với một số bản PyAV
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-vn", "-ac", "1", "-ar", "16000",
                          "-f", "f32le", "-"], capture_output=True, check=True).stdout
    audio = np.frombuffer(pcm, np.float32)
    segments, _ = WhisperModel(model, device="cpu", compute_type="int8").transcribe(
        audio, language=lang, word_timestamps=True, vad_filter=True)
    lines, cur = [], []
    for seg in segments:
        for w in seg.words:
            if cur and w.start - cur[-1][1] > 0.6:
                lines.append(cur)
                cur = []
            cur.append((w.start, w.end, w.word.strip()))
            if len(cur) >= 5 or re.search(r"[.!?,]$", w.word):
                lines.append(cur)
                cur = []
        if cur:
            lines.append(cur)
            cur = []
    # Gộp từ lẻ cuối câu vào dòng trước
    out = []
    for l in lines:
        if len(l) == 1 and out and l[0][0] - out[-1][-1][1] < 0.3 and not re.search(r"[.!?,]$", out[-1][-1][2]):
            out[-1].extend(l)
        else:
            out.append(l)
    return out


def read_srt(path):
    def sec(s):
        h, m, x = s.replace(",", ".").split(":")
        return int(h) * 3600 + int(m) * 60 + float(x)

    lines = []
    for block in re.split(r"\n\s*\n", Path(path).read_text(encoding="utf-8-sig").strip()):
        rows = block.splitlines()
        i = next((i for i, r in enumerate(rows) if "-->" in r), None)
        if i is None:
            continue
        a, b = (sec(x.split()[0]) for x in rows[i].split("-->"))
        words = " ".join(rows[i + 1:]).split()
        step = (b - a) / max(len(words), 1)
        if words:
            lines.append([(a + k * step, a + (k + 1) * step, w) for k, w in enumerate(words)])
    return lines


def write_srt(lines, path):
    path.write_text("\n".join(
        f"{i}\n{stamp(l[0][0])} --> {stamp(l[-1][1])}\n{' '.join(w for *_, w in l)}\n"
        for i, l in enumerate(lines, 1)), encoding="utf-8")


def write_ass(lines, path, w, h, color):
    size = round(min(w, h) * 0.075)
    bgr = color[4:6] + color[2:4] + color[0:2]
    out = [f"""[Script Info]
ScriptType: v4.00+
PlayResX: {w}
PlayResY: {h}
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: S,Inter,{size},&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,{max(2, size // 14)},1,2,{w // 12},{w // 12},{round(h * 0.22) if h > w else round(h * 0.08)},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"""]
    for l in lines:
        words = [re.sub(r"[{}\\]", "", x[2]) for x in l]
        for k, (start, end, _) in enumerate(l):
            end = l[k + 1][0] if k + 1 < len(l) else end
            text = " ".join(
                f"{{\\c&H{bgr}&}}{x}{{\\c&HFFFFFF&}}" if j == k else x for j, x in enumerate(words))
            a, b = (stamp(t, ".")[1:-1] for t in (start, max(end, start + 0.05)))
            out.append(f"Dialogue: 0,{a},{b},S,,0,0,0,,{text}")
    path.write_text("\n".join(out) + "\n", encoding="utf-8")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("vao", type=Path)
    p.add_argument("ra", type=Path)
    p.add_argument("--nhac", type=Path, help="nhạc nền, tự lặp và nhỏ đi khi có giọng nói")
    p.add_argument("--srt", type=Path, help="phụ đề có sẵn, khớp với video sau khi cắt")
    p.add_argument("--mau", default="FFD400", help="màu tô từ đang nói, dạng RRGGBB")
    p.add_argument("--model", default="large-v3-turbo")
    p.add_argument("--ngon-ngu", default="vi")
    p.add_argument("--giu-lang", action="store_true", help="không cắt khoảng lặng")
    p.add_argument("--doc", action="store_true", help="cắt khung thành 1080x1920")
    p.add_argument("--khong-phu-de", action="store_true")
    p.add_argument("--chi-phu-de", action="store_true", help="chỉ xuất file .srt")
    a = p.parse_args()

    if not re.fullmatch(r"[0-9A-Fa-f]{6}", a.mau):
        p.error("--mau phải có dạng RRGGBB")
    if a.vao.resolve() == a.ra.resolve():
        p.error("file ra trùng file gốc")
    a.ra.parent.mkdir(parents=True, exist_ok=True)
    if a.chi_phu_de:
        write_srt(transcribe(a.vao, a.model, a.ngon_ngu), a.ra.with_suffix(".srt"))
        return print(a.ra.with_suffix(".srt"))

    src = a.vao
    if not a.giu_lang:
        src = a.ra.with_suffix(".cat.mp4")
        run([Path(sys.executable).with_name("auto-editor"), a.vao, "--margin", "0.15s", "--no-open", "-o", src])
    info = probe(src)
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    if not any(s["codec_type"] == "audio" for s in info["streams"]):
        sys.exit("Video không có tiếng nên không dựng được bằng script này.")
    w, h = v["width"], v["height"]
    rot = next((abs(int(d["rotation"])) for d in v.get("side_data_list", []) if "rotation" in d), 0)
    if rot in (90, 270):
        w, h = h, w
    if a.doc:
        w, h = 1080, 1920

    with tempfile.TemporaryDirectory() as tmp:
        vf = f"scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h}," if a.doc else ""
        vf += "format=yuv420p"
        if not a.khong_phu_de:
            lines = read_srt(a.srt) if a.srt else transcribe(src, a.model, a.ngon_ngu)
            if not a.srt:
                write_srt(lines, a.ra.with_suffix(".srt"))
            write_ass(lines, Path(tmp, "s.ass"), w, h, a.mau)
            vf += f",ass={tmp}/s.ass"
        graph = f"[0:v]{vf}[v];"
        cmd = ["ffmpeg", "-y", "-v", "error", "-i", src]
        if a.nhac:
            cmd += ["-stream_loop", "-1", "-i", a.nhac]
            graph += ("[0:a]asplit[g][k];[1:a]volume=0.25[m];"
                      "[m][k]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[n];"
                      "[g][n]amix=duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]")
        else:
            graph += "[0:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]"
        run(cmd + ["-filter_complex", graph, "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", "18",
                   "-preset", "medium", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                   "-t", info["format"]["duration"], "-movflags", "+faststart", a.ra])
    print(a.ra)


if __name__ == "__main__":
    main()
