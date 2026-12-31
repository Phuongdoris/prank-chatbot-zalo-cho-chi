import sys,torch,time,json,soundfile as sf,glob
torch.set_num_threads(2)
from pathlib import Path
from chatterbox.vc import ChatterboxVC
m=ChatterboxVC.from_local(Path('vc'),'cpu'); m.set_target_voice('vc/ref.wav')
out=Path(sys.argv[1]); out.mkdir(exist_ok=True)
for k in sys.argv[2:] or [q['k'] for q in json.load(open('tts/lines.json'))]:
    t=time.time(); torch.manual_seed(3); w=m.generate(f'tts/{k}.mp3').squeeze().numpy(); sf.write(out/f'{k}.wav',w,m.sr); print(k,len(w)/m.sr,'%.1fs'%(time.time()-t),flush=True)
