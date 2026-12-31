"""Nội dung bài học. Sửa/thêm bài ở đây rồi chạy lại build.py và thu_am.py.
Từ: "chữ Hán|nghĩa|hình" ; hình "ten*3" nghĩa là vẽ 3 lần. Câu: các mảnh cách nhau bằng dấu cách."""

MAM = [  # 3-5 tuổi: chỉ nghe, nhìn, chạm
 ("Gia đình", "house", ["你好|xin chào|waving-hand", "爸爸|bố|man", "妈妈|mẹ|woman", "哥哥|anh trai|boy", "妹妹|em gái|girl", "孩子|em bé|baby"]),
 ("Con vật", "panda", ["猫|con mèo|cat-face", "狗|con chó|dog-face", "鱼|con cá|tropical-fish", "鸟|con chim|bird", "兔子|con thỏ|rabbit-face", "熊猫|gấu trúc|panda"]),
 ("Trái cây", "watermelon", ["苹果|quả táo|red-apple", "香蕉|quả chuối|banana", "西瓜|dưa hấu|watermelon", "葡萄|quả nho|grapes", "草莓|dâu tây|strawberry", "橘子|quả quýt|tangerine"]),
 ("Màu sắc", "artist-palette", ["红色|màu đỏ|red-heart", "黄色|màu vàng|yellow-heart", "蓝色|màu xanh dương|blue-heart", "绿色|màu xanh lá|green-heart", "白色|màu trắng|white-heart", "黑色|màu đen|black-heart"]),
 ("Đếm số", "balloon", ["一|một|red-apple", "二|hai|red-apple*2", "三|ba|red-apple*3", "四|bốn|red-apple*4", "五|năm|red-apple*5", "六|sáu|red-apple*6"]),
 ("Bữa ăn", "cooked-rice", ["米饭|cơm|cooked-rice", "面包|bánh mì|bread", "鸡蛋|quả trứng|egg", "牛奶|sữa|glass-of-milk", "水|nước|droplet", "蛋糕|bánh kem|shortcake"]),
 ("Cơ thể", "hand-with-fingers-splayed", ["眼睛|mắt|eye", "耳朵|tai|ear", "鼻子|mũi|nose", "嘴巴|miệng|mouth", "手|bàn tay|hand-with-fingers-splayed", "脚|bàn chân|foot"]),
 ("Xe cộ", "locomotive", ["汽车|ô tô|automobile", "火车|tàu hỏa|locomotive", "飞机|máy bay|airplane", "船|thuyền|sailboat", "自行车|xe đạp|bicycle", "球|quả bóng|soccer-ball"]),
]

NHI = [  # 6-10 tuổi: thêm pinyin, chữ Hán, câu ngắn. Cuối: chữ tập viết
 ("Làm quen", "handshake", ["你好|xin chào|waving-hand", "老师|thầy cô giáo|woman-teacher", "学生|học sinh|student", "名字|tên|name-badge", "朋友|bạn bè|handshake", "再见|tạm biệt|person-raising-hand"],
  ["你 叫 什么 名字 ？|Bạn tên là gì?", "我 是 学生 。|Mình là học sinh."], "你好"),
 ("Số và tuổi", "birthday-cake", ["七|bảy|star*7", "八|tám|star*8", "九|chín|star*9", "十|mười|star*10", "岁|tuổi|birthday-cake", "几|mấy|red-question-mark"],
  ["你 几 岁 ？|Bạn mấy tuổi?", "我 八 岁 。|Mình tám tuổi."], "八十"),
 ("Gia đình em", "house", ["爷爷|ông nội|old-man", "奶奶|bà nội|old-woman", "姐姐|chị gái|girl", "弟弟|em trai|boy", "家|nhà|house", "爱|yêu|red-heart"],
  ["我 爱 妈妈 。|Con yêu mẹ.", "我 家 有 五 口 人 。|Nhà em có năm người."], "人口"),
 ("Trường học", "school", ["学校|trường học|school", "书|quyển sách|closed-book", "铅笔|bút chì|pencil", "书包|cặp sách|backpack", "尺子|cái thước|straight-ruler", "椅子|cái ghế|chair"],
  ["这 是 我 的 书包 。|Đây là cặp sách của mình.", "书 在 书包 里 。|Sách ở trong cặp."], "书本"),
 ("Thời gian", "alarm-clock", ["今天|hôm nay|calendar", "明天|ngày mai|spiral-calendar", "早上|buổi sáng|sunrise", "晚上|buổi tối|night-with-stars", "现在|bây giờ|alarm-clock", "星期一|thứ Hai|tear-off-calendar"],
  ["现在 八 点 。|Bây giờ là tám giờ.", "今天 是 星期一 。|Hôm nay là thứ Hai."], "天上"),
 ("Thời tiết", "sun-behind-rain-cloud", ["太阳|mặt trời|sun", "下雨|mưa|cloud-with-rain", "下雪|tuyết rơi|cloud-with-snow", "刮风|gió thổi|wind-face", "冷|lạnh|cold-face", "热|nóng|hot-face"],
  ["今天 很 热 。|Hôm nay rất nóng.", "明天 下雨 吗 ？|Ngày mai có mưa không?"], "雨水"),
 ("Đi mua đồ", "shopping-cart", ["钱|tiền|money-bag", "茶|trà|teacup-without-handle", "饺子|sủi cảo|dumpling", "面条|mì sợi|steaming-bowl", "买|mua|shopping-cart", "多少|bao nhiêu|abacus"],
  ["饺子 多少 钱 ？|Sủi cảo bao nhiêu tiền?", "我 想 买 面条 。|Mình muốn mua mì."], "买多"),
 ("Sở thích", "artist-palette", ["唱歌|hát|microphone", "跳舞|nhảy múa|woman-dancing", "画画|vẽ tranh|artist-palette", "游泳|bơi|person-swimming", "踢足球|đá bóng|soccer-ball", "看书|đọc sách|open-book"],
  ["我 喜欢 画画 。|Mình thích vẽ tranh.", "你 会 游泳 吗 ？|Bạn có biết bơi không?"], "画月"),
]

TEEN = [  # 11-18 tuổi: hội thoại, ngữ pháp, gõ pinyin
 ("Giới thiệu bản thân", ["介绍|giới thiệu", "认识|quen biết", "高兴|vui", "来自|đến từ", "越南|Việt Nam", "年级|khối lớp", "中学生|học sinh trung học", "爱好|sở thích"],
  ["A|你好 ！ 我 叫 小明 ， 你 呢 ？|Chào bạn! Mình tên Tiểu Minh, còn bạn?", "B|我 叫 阿兰 ， 我 来自 越南 。|Mình tên Lan, mình đến từ Việt Nam.", "A|认识 你 很 高兴 ！ 你 上 几 年级 ？|Rất vui được quen bạn! Bạn học lớp mấy?", "B|我 上 八 年级 。 你 有 什么 爱好 ？|Mình học lớp tám. Bạn có sở thích gì?"],
  "… 呢？", "Đặt 呢 sau người hoặc vật để hỏi ngược lại, không cần nhắc lại cả câu hỏi: 我叫小明，你呢？", ["认识 你 很 高兴 ！|Rất vui được quen bạn!", "我 来自 越南 。|Mình đến từ Việt Nam."], "认识"),
 ("Một ngày của mình", ["每天|mỗi ngày", "起床|thức dậy", "上学|đi học", "放学|tan học", "作业|bài tập về nhà", "运动|tập thể thao", "以后|sau khi", "睡觉|đi ngủ"],
  ["A|你 每天 几 点 起床 ？|Mỗi ngày bạn dậy lúc mấy giờ?", "B|我 每天 六 点 起床 。|Mỗi ngày mình dậy lúc sáu giờ.", "A|放学 以后 你 做 什么 ？|Tan học xong bạn làm gì?", "B|我 先 做 作业 ， 然后 运动 。|Mình làm bài tập trước, rồi tập thể thao."],
  "先 … 然后 …", "Kể hai việc theo thứ tự: 先 trước việc thứ nhất, 然后 trước việc thứ hai. 我先做作业，然后运动。", ["我 先 做 作业 ， 然后 运动 。|Mình làm bài tập trước, rồi tập thể thao.", "你 几 点 睡觉 ？|Bạn đi ngủ lúc mấy giờ?"], "学点"),
 ("Gọi trà sữa", ["奶茶|trà sữa", "点|gọi món", "杯|cốc, ly", "冰|đá", "少糖|ít đường", "一共|tổng cộng", "块|đồng (tiền)", "扫码|quét mã"],
  ["A|你好 ， 你 想 点 什么 ？|Chào bạn, bạn muốn gọi gì?", "B|我 要 一 杯 奶茶 ， 少糖 ， 去 冰 。|Cho mình một ly trà sữa, ít đường, không đá.", "A|好 的 ， 一共 十五 块 。|Vâng, tổng cộng mười lăm tệ.", "B|可以 扫码 吗 ？|Quét mã được không?"],
  "Số + lượng từ + danh từ", "Giữa số và danh từ phải có lượng từ. Đồ uống theo ly dùng 杯: 一杯奶茶, 两杯茶.", ["我 要 一 杯 奶茶 。|Cho mình một ly trà sữa.", "可以 扫码 吗 ？|Quét mã được không?"], "奶茶"),
 ("Điện thoại và ảnh", ["手机|điện thoại di động", "视频|video", "上网|lên mạng", "拍照|chụp ảnh", "照片|bức ảnh", "发|gửi", "好看|đẹp", "没问题|không vấn đề gì"],
  ["A|这 张 照片 真 好看 ！|Bức ảnh này đẹp thật!", "B|谢谢 ！ 是 我 用 手机 拍 的 。|Cảm ơn! Mình chụp bằng điện thoại đấy.", "A|你 可以 发 给 我 吗 ？|Bạn gửi cho mình được không?", "B|没问题 ， 我 现在 就 发 。|Không vấn đề gì, mình gửi ngay."],
  "是 … 的", "Nhấn mạnh một việc đã xảy ra được làm khi nào, ở đâu, bằng cách nào: 是我用手机拍的。", ["这 张 照片 真 好看 ！|Bức ảnh này đẹp thật!", "你 可以 发 给 我 吗 ？|Bạn gửi cho mình được không?"], "手机"),
 ("Hỏi đường", ["请问|xin hỏi", "地铁站|ga tàu điện ngầm", "公交车|xe buýt", "怎么|thế nào", "走|đi", "往|về phía", "右|bên phải", "远|xa"],
  ["A|请问 ， 地铁站 怎么 走 ？|Xin hỏi, đến ga tàu điện ngầm đi thế nào?", "B|一直 走 ， 然后 往 右 拐 。|Đi thẳng, rồi rẽ phải.", "A|离 这儿 远 吗 ？|Có xa đây không?", "B|不 远 ， 走 五 分钟 就 到 了 。|Không xa, đi bộ năm phút là đến."],
  "A 离 B + 远 / 近", "Nói khoảng cách giữa hai nơi: 地铁站离这儿不远。 Không dùng 从 trong mẫu câu này.", ["地铁站 离 这儿 远 吗 ？|Ga tàu điện ngầm có xa đây không?", "地铁站 怎么 走 ？|Đến ga tàu điện ngầm đi thế nào?"], "右走"),
 ("Bóng rổ cuối tuần", ["周末|cuối tuần", "篮球|bóng rổ", "比赛|trận đấu", "参加|tham gia", "练习|luyện tập", "队|đội", "赢|thắng", "加油|cố lên"],
  ["A|周末 有 篮球 比赛 ， 你 参加 吗 ？|Cuối tuần có trận bóng rổ, bạn tham gia không?", "B|参加 ！ 我 每天 都 练习 。|Có chứ! Ngày nào mình cũng luyện tập.", "A|你 打 得 真 好 ！|Bạn chơi giỏi thật!", "B|谢谢 ， 我们 一起 加油 吧 ！|Cảm ơn, chúng mình cùng cố lên nhé!"],
  "Động từ + 得 + tính từ", "Nhận xét việc làm tốt hay chưa tốt: 打得真好 là chơi giỏi thật, 跑得很快 là chạy rất nhanh.", ["你 打 得 真 好 ！|Bạn chơi giỏi thật!", "我 每天 都 练习 。|Ngày nào mình cũng luyện tập."], "加油"),
 ("Bài kiểm tra", ["考试|kỳ thi, bài thi", "成绩|thành tích, điểm số", "数学|môn Toán", "英语|tiếng Anh", "难|khó", "容易|dễ", "觉得|cảm thấy", "努力|chăm chỉ"],
  ["A|你 觉得 数学 难 吗 ？|Bạn thấy Toán có khó không?", "B|我 觉得 数学 比 英语 难 。|Mình thấy Toán khó hơn tiếng Anh.", "A|这 次 考试 你 的 成绩 怎么样 ？|Lần thi này điểm của bạn thế nào?", "B|不错 ， 但是 我 还 要 更 努力 。|Khá tốt, nhưng mình vẫn phải chăm hơn."],
  "A 比 B + tính từ", "So sánh hơn. Không thêm 很 trước tính từ: 数学比英语难 (đúng), 数学比英语很难 (sai).", ["数学 比 英语 难 。|Toán khó hơn tiếng Anh.", "你 觉得 数学 难 吗 ？|Bạn thấy Toán có khó không?"], "比大"),
 ("Ước mơ du học", ["将来|tương lai", "大学|đại học", "专业|chuyên ngành", "留学|du học", "奖学金|học bổng", "申请|xin, đăng ký", "准备|chuẩn bị", "梦想|ước mơ"],
  ["A|你 将来 想 做 什么 ？|Sau này bạn muốn làm gì?", "B|我 想 去 中国 留学 。|Mình muốn đi du học Trung Quốc.", "A|你 准备 学 什么 专业 ？|Bạn định học ngành gì?", "B|我 准备 学 设计 ， 也 想 申请 奖学金 。|Mình định học thiết kế, và cũng muốn xin học bổng."],
  "想 / 准备 + động từ", "想 là muốn, 准备 là đã có dự định rõ hơn: 我想留学 (mình muốn du học), 我准备学设计 (mình định học thiết kế).", ["我 想 去 中国 留学 。|Mình muốn đi du học Trung Quốc.", "你 准备 学 什么 专业 ？|Bạn định học ngành gì?"], "中国"),
]

# Hoạt cảnh cho bài 6-10 tuổi: (phông cảnh, tên A, tên B, các câu). Kiểu người: trai, gai, ban (cô bán hàng)
CANH = [
 ("congvien","trai","gai",["A|你好 ！ 你 叫 什么 名字 ？|Chào bạn! Bạn tên là gì?","B|你好 ！ 我 叫 小美 。|Chào bạn! Mình tên Tiểu Mỹ.","A|我 叫 小安 ， 我 是 学生 。|Mình tên Tiểu An, mình là học sinh.","B|我们 是 朋友 ！|Chúng mình là bạn!"]),
 ("tiec","trai","gai",["A|小美 ， 你 几 岁 ？|Tiểu Mỹ, bạn mấy tuổi?","B|我 七 岁 ， 你 呢 ？|Mình bảy tuổi, còn bạn?","A|我 八 岁 。|Mình tám tuổi.","B|生日 快乐 ！|Chúc mừng sinh nhật!"]),
 ("nha","trai","gai",["A|这 是 你 的 家 吗 ？|Đây là nhà bạn à?","B|是 ， 这 是 我 的 家 。|Ừ, đây là nhà mình.","A|你 家 有 几 口 人 ？|Nhà bạn có mấy người?","B|我 家 有 五 口 人 。|Nhà mình có năm người."]),
 ("lop","trai","gai",["A|这 是 谁 的 书包 ？|Đây là cặp của ai?","B|这 是 我 的 书包 。|Đây là cặp của mình.","A|书 在 哪儿 ？|Quyển sách ở đâu?","B|书 在 书包 里 。|Sách ở trong cặp."]),
 ("phong","trai","gai",["A|现在 几 点 ？|Bây giờ là mấy giờ?","B|现在 八 点 。|Bây giờ là tám giờ.","A|今天 星期几 ？|Hôm nay là thứ mấy?","B|今天 是 星期一 。|Hôm nay là thứ Hai."]),
 ("congvien","trai","gai",["A|今天 很 热 。|Hôm nay rất nóng.","B|是 啊 ， 太阳 很 大 。|Ừ, nắng to quá.","A|明天 下雨 吗 ？|Ngày mai có mưa không?","B|明天 下雨 。|Ngày mai có mưa."]),
 ("cho","trai","ban",["A|你好 ， 我 想 买 饺子 。|Chào cô, cháu muốn mua sủi cảo.","B|好 的 ， 你 要 几 个 ？|Được, cháu muốn mấy cái?","A|我 要 十 个 ， 多少 钱 ？|Cháu muốn mười cái, bao nhiêu tiền ạ?","B|十 块 钱 。|Mười đồng."]),
 ("congvien","trai","gai",["A|你 喜欢 什么 ？|Bạn thích gì?","B|我 喜欢 画画 ， 你 呢 ？|Mình thích vẽ, còn bạn?","A|我 喜欢 踢足球 。|Mình thích đá bóng.","B|我们 一起 玩 吧 ！|Chúng mình cùng chơi nhé!"]),
]

# Lời dẫn tiếng Việt cho bé chưa biết đọc
LOI = {"chao": "Chào bé! Mình là gấu Bông. Cùng chơi nhé!", "hoc": "Bé nghe và nói theo nhé!", "bong": "Nghe xem, là quả bóng nào?", "tim": "Các bạn trốn đâu rồi? Bé tìm giúp mình nhé!", "nhay": "Nhảy lên đập gạch nào!", "votay": "Vỗ tay cùng gấu Bông nhé!", "doi": "Tìm hai hình giống nhau nhé!", "gioi": "Giỏi quá!", "hay": "Hay quá!", "tuyet": "Tuyệt vời!", "thu": "Bé thử lại nhé!", "xong": "Bé giỏi lắm! Học xong một bài rồi!"}
