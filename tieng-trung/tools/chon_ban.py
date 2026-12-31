"""Với mỗi từ/câu máy đọc mà nhận dạng giọng nói nghe ra khác: thử nhiều cách đọc, giữ bản nghe đúng.
python3 chon_ban.py <thư mục model> <audio-cmn> [phần] [tổng phần]"""
import sherpa_onnx as s,numpy as np,json,sys,subprocess,pathlib,glob,re
from pypinyin import lazy_pinyin,Style
from thu_am_chung import L
m=pathlib.Path(sys.argv[1]);cmn=pathlib.Path(sys.argv[2])/'64k/hsk';i,n=(int(x) for x in (sys.argv[3:5] or (0,1)));g=pathlib.Path(__file__).parent;o=g/'goc'
A=str(m/'asr/sherpa-onnx-paraformer-zh-small-2024-03-09')+'/'
R=s.OfflineRecognizer.from_paraformer(paraformer=glob.glob(A+'model*.onnx')[0],tokens=A+'tokens.txt',num_threads=1)
d=str(m/'kokoro-int8-multi-lang-v1_1/kokoro-int8-multi-lang-v1_1')+'/'
M=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(kokoro=s.OfflineTtsKokoroModelConfig(model=d+'model.int8.onnx',voices=d+'voices.bin',tokens=d+'tokens.txt',lexicon=d+'lexicon-us-en.txt,'+d+'lexicon-zh.txt',data_dir=d+'espeak-ng-data',dict_dir=d+'dict'),num_threads=1)))
GHEP={'下雨':'下 雨','下雪':'下 雪','刮风':'刮 风','看书':'看 书','中学生':'中学 生','扫码':'扫 ../syllabs/cmn-ma3','奶茶':'奶 茶','少糖':'少 糖','上网':'上 网'} # ghép từ bản thu người thật
p=lambda x:' '.join(lazy_pinyin(re.sub(r'[，。？！ ]','',x).replace('得','的'),style=Style.TONE3)).replace('ma5','ma')
def mp3(x,sr,f): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',L,'-ac','1','-ar','24000','-b:a','48k',str(f)],input=x.tobytes(),check=True)
def doc(f):
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(f),'-f','f32le','-ar','16000','-ac','1','-'],capture_output=True).stdout,np.float32);z=np.zeros(4000,np.float32)
    t=R.create_stream();t.accept_waveform(16000,np.concatenate([z,a,z]));R.decode_stream(t);return t.result.text
def ghep(ds,f): # nối các chữ, cắt khoảng lặng, chồng 40 ms
    x=[]
    for c in ds:
        y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(cmn/(c+'.mp3' if '/' in c else f'cmn-{c}.mp3')),'-af','silenceremove=start_periods=1:start_threshold=-38dB,areverse,silenceremove=start_periods=1:start_threshold=-38dB,areverse,loudnorm=I=-17','-f','f32le','-ar','24000','-ac','1','-'],capture_output=True).stdout,np.float32).copy()
        y=y[:int(24000*.5)] if c!=ds[-1] else y;h=960;y[-h:]*=np.linspace(1,0,h)
        if len(x): x=np.concatenate([x[:-h],x[-h:]+y[:h],y[h:]])
        else: x=y
    mp3(x,24000,f)
J={k[:8]:v for k,v in json.load(open(g/'am_thanh.json')).items()};may=[(k,t) for k,(l,t) in J.items() if l=='zh' and not (cmn/f'cmn-{t}.mp3').exists()]
for k,t in may[i::n]:
    f=o/f'{k}.mp3'
    if t in GHEP and '--ghep' in sys.argv: ghep(GHEP[t].split(),f);print('ghép',t,'->',doc(f),flush=True);continue
    if t in GHEP or (f.exists() and p(doc(f))==p(t)): continue
    tmp=pathlib.Path(f'/tmp/cb{i}.mp3');nghe=[]
    for sid,sp in ((3,.82),(3,.95),(10,.9),(25,.9),(45,.9)):
        a=M.generate(t,sid=sid,speed=sp);mp3(np.array(a.samples,np.float32),a.sample_rate,tmp);h=doc(tmp);nghe.append(h)
        if p(h)==p(t): f.write_bytes(tmp.read_bytes());print('ok',t,sid,flush=True);break
    else: print('CHƯA ĐƯỢC',k,t,nghe,flush=True); f.exists() or f.write_bytes(tmp.read_bytes())
