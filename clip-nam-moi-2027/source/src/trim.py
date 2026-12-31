# cut the converted takes at exactly the same points as the originals, so picture sync is unchanged
import json,subprocess,numpy as np,os
os.makedirs('tts_ada',exist_ok=True)
rd=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32)
for q in json.load(open('tts/lines.json')):
    k=q['k'];o=rd(f'tts/{k}.mp3');n=rd(f'vc/ada/{k}.wav');on=np.where(np.abs(o)>.012)[0];a=max(0,on[0]-1200);x=n[a:on[-1]+3000].copy();x[-480:]*=np.linspace(1,0,480)
    np.save(f'tts_ada/{k}.npy',x)
