#!/bin/bash
# Cong cu dung video va skill thiet ke. Loi mang khong lam hong phien.
export PATH="$PATH:/root/.local/bin:/root/.bun/bin:/opt/node22/bin"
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

# reanimate: chep lai chuyen dong web/GIF/3D. Dung Playwright trung ban voi trinh duyet co san
add_skills NiazMorshed2007/reanimate reanimate || true
r=~/.claude/skills/reanimate/scripts
if [ -d $r ] && [ ! -d $r/node_modules/playwright ]; then
  v=$(node -p "require('$(npm root -g)/playwright/package.json').version")
  (cd $r && sed -i "s/\"playwright\": \"[^\"]*\"/\"playwright\": \"$v\"/" package.json &&
    bun install --silent && mkdir -p node_modules/ffmpeg-static &&
    { [ -x node_modules/ffmpeg-static/ffmpeg ] ||
      ln -sf "$(command -v ffmpeg)" node_modules/ffmpeg-static/ffmpeg; }) || true
fi

# rea-video: phan tich video mau tung canh
if ! command -v rea-video >/dev/null; then
  rm -rf /opt/rea-video
  git clone -q --depth 1 --filter=blob:none --sparse https://github.com/JuneYaooo/rea-video /opt/rea-video &&
    git -C /opt/rea-video sparse-checkout set rea_video skills &&
    uv tool install -q "/opt/rea-video[ocr]" &&
    mkdir -p ~/.claude/skills && cp -r /opt/rea-video/skills/rea-video ~/.claude/skills/ || true
fi

# OpenMontage: studio lam video tron goi tu y tuong
if [ ! -d /opt/OpenMontage/remotion-composer/node_modules ]; then
  rm -rf /opt/OpenMontage
  GIT_LFS_SKIP_SMUDGE=1 git clone -q --depth 1 https://github.com/OpenMontageInc/OpenMontage /opt/OpenMontage &&
    (cd /opt/OpenMontage && uv venv -q .venv &&
      uv pip install -q --python .venv/bin/python -r requirements.txt piper-tts &&
      cd remotion-composer && npm install --silent) || true
fi
exit 0
