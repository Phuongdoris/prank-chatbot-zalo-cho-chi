"""Sinh data.js, icons.js, hanzi.js. Cần: pip install pypinyin; NPM = thư mục có @iconify-json/fluent-emoji và hanzi-writer-data."""
import json,sys,hashlib,pathlib,re
from pypinyin import lazy_pinyin,Style
from noi_dung import *
npm=pathlib.Path(sys.argv[1])/'node_modules'; out=pathlib.Path(__file__).parent.parent
# Thanh nhẹ và chữ đa âm pypinyin hay đọc khác giáo trình
FIX={"爸爸":"bàba","妈妈":"māma","哥哥":"gēge","妹妹":"mèimei","爷爷":"yéye","奶奶":"nǎinai","姐姐":"jiějie","弟弟":"dìdi","兔子":"tùzi","橘子":"júzi","孩子":"háizi","葡萄":"pútao","眼睛":"yǎnjing","耳朵":"ěrduo","鼻子":"bízi","嘴巴":"zuǐba","名字":"míngzi","朋友":"péngyou","学生":"xuésheng","饺子":"jiǎozi","尺子":"chǐzi","椅子":"yǐzi","多少":"duōshao","早上":"zǎoshang","晚上":"wǎnshang","太阳":"tàiyáng","什么":"shénme","喜欢":"xǐhuan","认识":"rènshi","怎么":"zěnme","怎么样":"zěnmeyàng","谢谢":"xièxie","我们":"wǒmen","觉得":"juéde","照片":"zhàopiàn","呢":"ne","吗":"ma","吧":"ba","的":"de","得":"de","了":"le","还":"hái","都":"dōu","便":"biàn","这儿":"zhèr","西瓜":"xīguā","漂亮":"piàoliang","不错":"búcuò","一直":"yìzhí","一共":"yígòng","一起":"yìqǐ","一":"yī","中学生":"zhōngxuéshēng","地铁站":"dìtiězhàn","没问题":"méi wèntí","睡觉":"shuìjiào","上":"shàng","里":"lǐ","发":"fā","宝宝":"bǎobao","踢足球":"tī zúqiú","小明":"Xiǎomíng","阿兰":"Ālán","越南":"Yuènán","中国":"Zhōngguó","小美":"Xiǎoměi","小安":"Xiǎo'ān","星期几":"xīngqījǐ","哪儿":"nǎr","个":"gè","啊":"a","谁":"shéi","不远":"bù yuǎn"}
def py(w):
    if w in FIX: return FIX[w]
    s=lazy_pinyin(w,style=Style.TONE); r=s[0]
    for x in s[1:]: r+=("'" if x[0] in 'aāáǎàeēéěèoōóǒò' else '')+x
    return r
au={}; BE=''  # BE: đuôi mã âm thanh giọng trẻ em ('b' bé trai/chung, 'g' bé gái)
def aid(t,l='zh'):
    k=hashlib.md5((l+t).encode()).hexdigest()[:8]+BE; au[k]=[l,t]; return k
P=re.compile(r'^[，。？！]$'); icons=set("puzzle-piece trophy musical-note bullseye clapping-hands magnifying-glass-tilted-left coin speech-balloon ferris-wheel brick memo seedling rainbow butterfly cherry-blossom red-paper-lantern kite sunflower tulip honeybee lady-beetle wrapped-gift video-game dumpling light-bulb keyboard stopwatch musical-notes locomotive boy pencil microphone open-book watermelon star panda lock crescent-moon speaker-high-volume balloon books graduation-cap".replace('lock','locked').split()); chars=set()
def word(s):
    a=s.split('|'); ic,_,n=(a[2] if len(a)>2 else '').partition('*')
    if ic: icons.add(ic)
    return dict(h=a[0],p=py(a[0]),v=a[1],i=ic,n=int(n or 1),a=aid(a[0]))
def sent(s):
    z,v=s.split('|'); t=z.split(); full=''.join(t)
    return dict(t=[[x,'' if P.match(x) else ('yì' if x=='一' and i+1<len(t) and t[i+1]=='杯' else 'bù' if x=='不' else py(x))] for i,x in enumerate(t)],v=v,a=aid(full))
def canh(x,ai):
    global BE; BE={'trai':'b','gai':'g','ban':''}[ai]; r=dict(r=x[0],**sent(x[2:])); BE='b'; return r
D={'mam':[],'nhi':[],'teen':[]}
BE='b'
for t,i,w in MAM: icons.add(i); D['mam'].append(dict(t=t,i=i,w=[*map(word,w)]))
for (t,i,w,s,c),(nen,a,z,hc) in zip(NHI,CANH): icons.add(i); chars|=set(c); D['nhi'].append(dict(t=t,i=i,w=[*map(word,w)],s=[*map(sent,s)],c=[dict(h=x,p=py(x)) for x in c],h=dict(n=nen,A=a,B=z,d=[canh(x,a if x[0]=='A' else z) for x in hc])))
BE=''
for t,w,d,g,gt,s,c in TEEN:
    chars|=set(c); D['teen'].append(dict(t=t,w=[*map(word,w)],d=[dict(r=x[0],**sent(x[2:])) for x in d],g=[g,gt],s=[*map(sent,s)],c=[dict(h=x,p=py(x)) for x in c]))
BE='b'
L={k:aid(v,'vi') for k,v in LOI.items()}
j=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
(out/'data.js').write_text('// Sinh bởi tools/build.py, đừng sửa tay\nconst BAI='+j(D).replace('{"t":','\n{"t":')+';\nconst LOI='+j(L)+';\n')
E=json.load(open(npm/'@iconify-json/fluent-emoji/icons.json')); al=E.get('aliases',{})
def body(n):
    while n not in E['icons']: n=al[n]['parent']
    return E['icons'][n]['body']
(out/'icons.js').write_text('// Fluent Emoji, Microsoft, giấy phép MIT\nconst HINH={\n'+',\n'.join(j(n)+':'+j(body(n)) for n in sorted(icons))+'};\n')
(out/'hanzi.js').write_text('// hanzi-writer-data / Make Me a Hanzi\nconst NET={\n'+',\n'.join(j(c)+':'+j(json.load(open(npm/f'hanzi-writer-data/{c}.json'))) for c in sorted(chars))+'};\n')
(out/'tools/am_thanh.json').write_text(json.dumps(au,ensure_ascii=False,indent=0))
print(len(au),'âm thanh',len(icons),'hình')
for k in D:
    for b in D[k]:
        print(b['t'],'·',' '.join(w['h']+w['p'] for w in b['w']))
        for s in b.get('d',[])+b.get('h',{}).get('d',[]): print('   ',' '.join(x[1] or x[0] for x in s['t']))
