"""Bản thu gốc (goc/) -> audio/. Mã đuôi b, g: nâng cao độ và cộng hưởng thành giọng trẻ em (giữ nguyên hình thanh điệu)."""
import parselmouth as pm,numpy as np,subprocess,json,pathlib
from parselmouth.praat import call
from concurrent.futures import ThreadPoolExecutor
g=pathlib.Path(__file__).parent;o=g.parent/'audio';o.mkdir(exist_ok=True);J=json.load(open(g/'am_thanh.json'))
for f in o.glob('*.mp3'):
    if f.stem not in J: f.unlink()
def lam(k):
    s=g/'goc'/f'{k[:8]}.mp3'; d=o/f'{k}.mp3'
    if len(k)==8: d.write_bytes(s.read_bytes()); return
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(s),'-f','f64le','-ac','1','-ar','24000','-'],capture_output=True,check=True).stdout,np.float64)
    cao,cong=(325,1.2) if k[8]=='b' else (365,1.26)
    y=call(pm.Sound(x,24000),'Change gender',75,500,cong,cao,1.12,1.06)
    v=y.values[0]; v=v/abs(v).max()*.85
    subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(int(y.sampling_frequency)),'-ac','1','-i','-','-af','loudnorm=I=-16:TP=-2','-ar','24000','-b:a','48k',str(d)],input=v.tobytes(),check=True)
with ThreadPoolExecutor(3) as e: list(e.map(lam,J))
print(len(J),'file')
