#!/bin/bash
# Cong cu dung video va skill thiet ke. Loi mang khong lam hong phien.
export PATH="$PATH:/root/.local/bin"
command -v yt-dlp >/dev/null || uv tool install -q yt-dlp || true
if [ ! -x /opt/video-tools/bin/auto-editor ]; then
  uv venv -q --clear /opt/video-tools &&
    uv pip install -q --python /opt/video-tools/bin/python faster-whisper auto-editor || true
fi
command -v hyperframes >/dev/null || npm i -g --silent hyperframes || true

# add_skills <repo> <skill>...: chep skill vao ~/.claude/skills, khong ghi de
add_skills() {
  repo=$1; shift; tmp=$(mktemp -d); mkdir -p ~/.claude/skills
  GIT_LFS_SKIP_SMUDGE=1 git clone -q --depth 1 --filter=blob:none --sparse \
    "https://github.com/$repo" "$tmp/r" &&
    git -C "$tmp/r" sparse-checkout set $(printf 'skills/%s ' "$@") &&
    for s in "$@"; do [ -e ~/.claude/skills/$s ] || cp -r "$tmp/r/skills/$s" ~/.claude/skills/; done
  rm -rf "$tmp"
}
add_skills heygen-com/hyperframes hyperframes hyperframes-cli hyperframes-registry media-use || true
add_skills anthropics/skills frontend-design webapp-testing || true
add_skills vercel-labs/agent-skills web-design-guidelines react-best-practices || true
exit 0
