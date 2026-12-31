"""Tạo audio/. python3 thu_am.py <thư mục model> <bản sao hugolpz/audio-cmn> [phần] [tổng phần]. File đã có thì bỏ qua.
Từ có trong audio-cmn: giọng người thật (CC BY-SA 4.0). Từ thiếu và câu: MeloTTS (MIT). Lời tiếng Việt: Piper vais1000 (CC BY 4.0)."""
import sherpa_onnx as s,numpy as np,json,sys,subprocess,pathlib
m=pathlib.Path(sys.argv[1]);cmn=pathlib.Path(sys.argv[2])/'64k/hsk';i,n=(int(x) for x in (sys.argv[3:5] or (0,1)));o=pathlib.Path(__file__).parent/'goc'
J={k[:8]:v for k,v in json.load(open(pathlib.Path(__file__).parent/'am_thanh.json')).items()};T={}
from thu_am_chung import L
def tts(l,t):
    if l=='zh':
        if l not in T:
            d=str(m/'vits-melo-tts-zh_en/vits-melo-tts-zh_en')+'/'
            T[l]=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(vits=s.OfflineTtsVitsModelConfig(model=d+'model.onnx',tokens=d+'tokens.txt',lexicon=d+'lexicon.txt',dict_dir=d+'dict',noise_scale=.3,noise_scale_w=.3),num_threads=1)))
        a=T[l].generate(t if t[-1] in '。？！' else t+'。',sid=0,speed=.8);return np.array(a.samples,np.float32),a.sample_rate
    from piper import PiperVoice,SynthesisConfig
    if l not in T: T[l]=PiperVoice.load(str(m/'vits-piper-vi_VN-vais1000-medium/vits-piper-vi_VN-vais1000-medium/vi_VN-vais1000-medium.onnx'))
    c=list(T[l].synthesize(t,SynthesisConfig(length_scale=1.05)));return np.concatenate([x.audio_float_array for x in c]).astype(np.float32),c[0].sample_rate
for k,(l,t) in list(J.items())[i::n]:
    f=o/(k+'.mp3')
    if f.exists(): continue
    ra=['-af',L,'-ac','1','-ar','24000','-b:a','48k',str(f)]; g=cmn/f'cmn-{t}.mp3'
    if l=='zh' and g.exists(): subprocess.run(['ffmpeg','-v','error','-y','-i',str(g)]+ra,check=True); continue
    if l=='zh' and t[-1] in '。？！': continue  # câu: chon_ban.py đọc
    x,sr=tts(l,t)
    if not len(x): print('LỖI',t); continue
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-']+ra,input=x.tobytes(),check=True)
