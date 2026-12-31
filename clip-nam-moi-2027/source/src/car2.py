import sys,torch,numpy as np,json,librosa
torch.set_num_threads(2)
from pathlib import Path
from chatterbox.vc import ChatterboxVC
m=ChatterboxVC.from_local(Path('vc'),'cpu'); m.set_target_voice('vc/ref.wav'); k=sys.argv[1]; a,z=json.load(open('vc/car.json'))[k]
o=librosa.load(f'tts/car_{k}.mp3',sr=48000)[0]; np.save(f'vc/sl_{k}.npy',o[a:z])
for s in range(6):
    torch.manual_seed(20+s); w=librosa.resample(m.generate(f'tts/car_{k}.mp3').squeeze().numpy(),orig_sr=m.sr,target_sr=48000); x=w[a:z].copy(); x[:240]*=np.linspace(0,1,240); x[-480:]*=np.linspace(1,0,480); np.save(f'vc/sq_{k}_{s}.npy',x)
