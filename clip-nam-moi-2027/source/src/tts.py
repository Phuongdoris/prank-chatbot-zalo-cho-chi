import asyncio,edge_tts,os,json,sys,subprocess,numpy as np
VI=('vi-VN-NamMinhNeural','+14%','+8Hz'); ZH=('zh-CN-YunxiNeural','-6%','+4Hz')
L=[
('hook','vi','Khoan khoan! Mùng một tháng một, bạn định chúc người Trung câu này hả?'),
('xnkl','zh','新年快乐！'),
('better','vi','Không sai đâu! Nhưng riêng ngày này, người ta có một câu chuẩn bài hơn nhiều!'),
('ydkl','zh','元旦快乐！'),
('repeat','vi','Đọc chậm theo Ada nè!'),
('slow','zh','元旦，快乐！'),
('why','vi','Vì sao lại là hai chữ này?'),
('yuan','zh','元！'),
('yuanvi','vi','Nguyên, nghĩa là khởi đầu.'),
('dan','zh','旦！'),
('danvi','vi','Đán, là mặt trời nhô lên khỏi đường chân trời.'),
('trap','vi','Coi chừng bẫy nha! Tết Nguyên Đán của mình là Tết Âm lịch. Còn với người Trung, chữ này là mùng một tháng một Dương lịch!'),
('cjvi','vi','Tết Âm thì người ta gọi là:'),
('cj','zh','春节！'),
('vocab','vi','Bỏ túi thêm bốn từ để quẩy đêm nay!'),
('v1','zh','跨年！'),('v1v','vi','Đón giao thừa!'),
('v2','zh','倒计时！'),('v2v','vi','Đếm ngược!'),
('v3','zh','放烟花！'),('v3v','vi','Bắn pháo hoa!'),
('v4','zh','干杯！'),('v4v','vi','Cạn ly!'),
('go','vi','Rồi, cả nhà đếm ngược cùng Ada nào!'),
('c5','zh','五！'),('c4','zh','四！'),('c3','zh','三！'),('c2','zh','二！'),('c1','zh','一！'),
('boom','zh','元旦快乐！'),
('bye','zh','再见，二零二六！你好，二零二七！'),
('wish','zh','祝大家事业顺利，身体健康，天天开心！'),
('wishvi','vi','Chúc cả nhà sự nghiệp hanh thông, sức khỏe dồi dào, ngày nào cũng vui!'),
('cta','vi','Đừng đợi tới Tết Âm! Năm mới bắt đầu ngay bây giờ. Bình luận bốn chữ này để lấy vía nha!'),
('end','zh','元旦快乐！'),
]
RATE={'better':'+22%','slow':'-30%','boom':'+5%','v1':'-8%','v2':'-8%','v3':'-8%','v4':'-8%','yuan':'-15%','dan':'-15%'}
async def one(k,l,t,sem):
    async with sem:
        v,r,p=VI if l=='vi' else ZH
        for a in range(4):
            try:
                c=edge_tts.Communicate(t,v,rate=RATE.get(k,r),pitch=p,proxy=os.environ['HTTPS_PROXY'],boundary='WordBoundary'); b=b'';w=[]
                async for m in c.stream():
                    if m['type']=='audio': b+=m['data']
                    elif m['type']=='WordBoundary': w.append((m['offset']/1e7,m['duration']/1e7,m['text']))
                open(f'tts/{k}.mp3','wb').write(b); break
            except Exception as e: err=e; await asyncio.sleep(2)
        else: raise err
        x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'tts/{k}.mp3','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32)
        on=np.where(np.abs(x)>.012)[0]; a=max(0,on[0]-1200); x=x[a:on[-1]+3000]
        np.save(f'tts/{k}.npy',x)
        return dict(k=k,l=l,t=t,d=len(x)/48000,w=[(round(o-a/48000,3),round(d,3),s) for o,d,s in w])
async def main():
    s=asyncio.Semaphore(4); r=await asyncio.gather(*[one(*x,s) for x in L]); json.dump(r,open('tts/lines.json','w'),ensure_ascii=False,indent=0)
    for q in r: print(q['k'],q['l'],round(q['d'],2),len(q['w']))
    print(sum(q['d'] for q in r))
asyncio.run(main())
