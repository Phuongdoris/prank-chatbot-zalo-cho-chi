import sys,torch,numpy as np,soundfile as sf,json
torch.set_num_threads(2)
from pathlib import Path
from chatterbox.vc import ChatterboxVC
G={'vi':['cjvi','v1v','v2v','v3v','v4v','yuanvi','repeat'],'zh':['yuan','dan','c5','c4','c3','c2','c1','v3','v4']}
l=sys.argv[1]; m=ChatterboxVC.from_local(Path('vc'),'cpu'); m.set_target_voice('vc/ref.wav')
gap=np.zeros(int(.35*48000),np.float32); x=[gap];pos={};n=len(gap)
for k in G[l]: a=np.load(f'tts/{k}.npy'); pos[k]=(n,len(a)); x+=[a,gap]; n+=len(a)+len(gap)
x=np.concatenate(x); sf.write(f'vc/s_{l}.wav',x/np.abs(x).max()*.8,48000)
import librosa
for s in range(4):
    torch.manual_seed(10+s); w=m.generate(f'vc/s_{l}.wav').squeeze().numpy(); w=librosa.resample(w,orig_sr=m.sr,target_sr=48000); w=np.pad(w,(0,max(0,n-len(w))))
    for k,(a,d) in pos.items(): np.save(f'vc/sh_{k}_{s}.npy',w[a:a+d])
