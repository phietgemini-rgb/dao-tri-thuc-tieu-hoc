window.DAO_DATA = window.DAO_DATA || {};
window.DAO_DATA.grades = window.DAO_DATA.grades || {};

window.DAO_DATA.grades[4] = {
  id: 4,
  name: "Đảo Khoa Học — Lớp 4",
  shortName: "Lớp 4",
  mascot: "./assets/mascots/mascot_gau_lop4.jpg",
  mascotName: "Gấu Trúc",
  themeColor: "#8B5CF6",
  bgSoft: "#F5F3FF",
  tagline: "Khám phá phân số, khoa học tự nhiên, lịch sử dựng nước và tư duy số Lớp 4!",
  subjects: [
    {
      id: "toan",
      name: "Toán học",
      icon: "math",
      color: "#3B82F6",
      mandatory: true,
      description: "Số tự nhiên đến lớp triệu, góc và đường thẳng song song – vuông góc, trung bình cộng, tìm hai số biết tổng – hiệu, phân số và biểu đồ.",
      stages: [
        {
          id: "g4_toan_s1",
          stageNum: 1,
          title: "Số đến lớp triệu, Góc & Thế kỉ",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Trong số 45 820 319, chữ số 8 thuộc hàng nào, lớp nào?",
              options: [
                "Hàng trăm, lớp đơn vị",
                "Hàng trăm nghìn, lớp nghìn",
                "Hàng chục triệu, lớp triệu",
                "Hàng nghìn, lớp nghìn"
              ],
              answer: 1,
              explain: "Từ phải sang trái: 319 thuộc lớp đơn vị; 820 thuộc lớp nghìn → chữ số 8 ở hàng trăm nghìn, lớp nghìn."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các số đo góc sau vào nhóm Góc nhọn (nhỏ hơn 90°) hay Góc tù (lớn hơn 90° và nhỏ hơn 180°):",
              baskets: [
                { id: "a", label: "Góc nhọn", color: "#3B82F6", emoji: "📐" },
                { id: "b", label: "Góc tù", color: "#8B5CF6", emoji: "🧭" }
              ],
              items: [
                { text: "Góc 45°", bucket: "a" },
                { text: "Góc 75°", bucket: "a" },
                { text: "Góc 120°", bucket: "b" },
                { text: "Góc 150°", bucket: "b" }
              ],
              explain: "Góc nhọn < 90°; góc vuông = 90°; góc tù lớn hơn 90° và nhỏ hơn 180°; góc bẹt = 180°."
            },
            {
              type: "quick_math_play",
              prompt: "Chiến thắng Bạch Đằng của Ngô Quyền diễn ra vào năm 938. Năm 938 thuộc thế kỉ thứ mấy?",
              expression: "Năm 938 → Thế kỉ ?",
              answer: "10",
              unit: "",
              explain: "Từ năm 901 đến năm 1000 là thế kỉ X (thế kỉ 10)."
            },
            {
              type: "drag_match",
              prompt: "Nối tên mỗi loại góc với đặc điểm số đo đúng của nó:",
              pairs: [
                {
                  left: "Góc nhọn",
                  right: "Bé hơn góc vuông (nhỏ hơn 90°)"
                },
                {
                  left: "Góc vuông",
                  right: "Có số đo đúng bằng 90°"
                },
                {
                  left: "Góc tù",
                  right: "Lớn hơn góc vuông và bé hơn góc bẹt"
                },
                {
                  left: "Góc bẹt",
                  right: "Bằng hai góc vuông (180°)"
                }
              ],
              explain: "Ghi nhớ mốc 90° (góc vuông) và 180° (góc bẹt) để phân biệt nhanh cả bốn loại góc."
            }
          ]
        },
        {
          id: "g4_toan_s2",
          stageNum: 2,
          title: "Trung bình cộng & Tìm hai số (Tổng – Hiệu)",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quick_math_play",
              prompt: "Tìm số trung bình cộng của 3 số: 24, 36 và 45.",
              expression: "(24 + 36 + 45) : 3 = ?",
              answer: "35",
              unit: "",
              explain: "Tổng ba số là 24 + 36 + 45 = 105. Trung bình cộng là 105 : 3 = 35."
            },
            {
              type: "story_choice",
              prompt: "Giải bài toán Tìm hai số khi biết tổng và hiệu:",
              sceneEmoji: "🐼",
              character: "Gấu Trúc",
              story: "Thư viện lớp có tổng cộng 64 quyển sách truyện và sách khoa học. Số sách truyện nhiều hơn sách khoa học là 12 quyển. Hỏi có bao nhiêu quyển sách truyện?",
              choices: [
                {
                  text: "38 quyển (vì (64 + 12) : 2 = 38)",
                  correct: true,
                  outcome: "Tuyệt vời! Số lớn = (Tổng + Hiệu) : 2 = (64 + 12) : 2 = 38 quyển."
                },
                {
                  text: "26 quyển (vì (64 - 12) : 2 = 26)",
                  correct: false,
                  outcome: "26 là số quyển sách khoa học (số bé), đề hỏi sách truyện (số lớn) nhé!"
                },
                {
                  text: "52 quyển (vì 64 - 12 = 52)",
                  correct: false,
                  outcome: "Chưa chia đôi rồi! Hai lần số sách khoa học mới bằng 52."
                }
              ],
              explain: "Công thức chuẩn: Số lớn = (Tổng + Hiệu) : 2; Số bé = (Tổng - Hiệu) : 2."
            },
            {
              type: "drag_match",
              prompt: "Ghép tên cặp đường thẳng hoặc hình học với tính chất đúng:",
              pairs: [
                { left: "Hai đường thẳng song song", right: "Không bao giờ cắt nhau" },
                { left: "Hai đường thẳng vuông góc", right: "Cắt nhau tạo thành bốn góc vuông" },
                { left: "Hình thoi", right: "Có 4 cạnh bằng nhau và 2 cặp cạnh đối song song" }
              ],
              explain: "Nắm chắc tính chất đường song song, vuông góc giúp nhận diện hình bình hành và hình thoi dễ dàng."
            }
          ]
        },
        {
          id: "g4_toan_s3",
          stageNum: 3,
          title: "Phân số, Rút gọn & Biểu đồ cột",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Quan sát hình biểu diễn phân số bên dưới. Phần đã tô màu biểu thị phân số nào?",
              visual: { kind: "fraction", num: 3, den: 4, color: "#8B5CF6" },
              options: ["1/4", "3/4", "4/3", "2/4"],
              answer: 1,
              explain: "Hình được chia thành 4 phần bằng nhau và tô màu 3 phần, biểu thị phân số 3/4."
            },
            {
              type: "drag_match",
              prompt: "Ghép mỗi phân số với phân số tối giản tương ứng:",
              pairs: [
                { left: "4/8", right: "1/2" },
                { left: "6/9", right: "2/3" },
                { left: "15/20", right: "3/4" },
                { left: "10/25", right: "2/5" }
              ],
              explain: "Chia cả tử số và mẫu số cho cùng một số tự nhiên lớn hơn 1: 4/8 = 1/2; 6/9 = 2/3; 15/20 = 3/4; 10/25 = 2/5."
            },
            {
              type: "quiz_visual",
              prompt: "Trên biểu đồ cột số cây trồng được: Tổ 1 trồng 18 cây, Tổ 2 trồng 24 cây, Tổ 3 trồng 21 cây. Hỏi cả 3 tổ trồng được bao nhiêu cây?",
              visual: { kind: "emoji_scene", emojis: "📊🌱🌳", caption: "Biểu đồ số cây xanh" },
              options: ["53 cây", "60 cây", "63 cây", "65 cây"],
              answer: 2,
              explain: "Tổng số cây cả 3 tổ trồng được là: 18 + 24 + 21 = 63 cây."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các phân số sau vào giỏ Bé hơn 1 hoặc Lớn hơn 1:",
              baskets: [
                {
                  id: "a",
                  label: "Phân số bé hơn 1",
                  color: "#0EA5E9",
                  emoji: "⬇️"
                },
                {
                  id: "b",
                  label: "Phân số lớn hơn 1",
                  color: "#F59E0B",
                  emoji: "⬆️"
                }
              ],
              items: [
                {
                  text: "3/5",
                  bucket: "a"
                },
                {
                  text: "7/9",
                  bucket: "a"
                },
                {
                  text: "8/5",
                  bucket: "b"
                },
                {
                  text: "11/4",
                  bucket: "b"
                }
              ],
              explain: "Phân số có tử số bé hơn mẫu số thì bé hơn 1; tử số lớn hơn mẫu số thì lớn hơn 1."
            }
          ]
        },
        {
          id: "g4_toan_s4",
          stageNum: 4,
          title: "Thử thách Boss: Phép tính phân số & Đổi đơn vị",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Tính kết quả phép cộng phân số: 2/5 + 1/5 = ?",
              visual: { kind: "fraction", num: 3, den: 5, color: "#3B82F6" },
              options: ["3/10", "3/5", "2/25", "1/5"],
              answer: 1,
              explain: "Cộng hai phân số cùng mẫu số: giữ nguyên mẫu số, cộng tử số: (2 + 1)/5 = 3/5."
            },
            {
              type: "quick_math_play",
              prompt: "Đổi đơn vị đo diện tích: 4 m² 25 dm² = ? dm²",
              expression: "4 m² 25 dm² = ? dm²",
              answer: "425",
              unit: "dm²",
              explain: "1 m² = 100 dm². Vậy 4 m² 25 dm² = 400 dm² + 25 dm² = 425 dm²."
            },
            {
              type: "story_choice",
              prompt: "Giải bài toán phân số của một số để qua ải Boss!",
              sceneEmoji: "🍰",
              character: "Gấu Trúc",
              story: "Một khay bánh có 24 chiếc bánh quy. Gấu Trúc mang tặng các bạn 3/4 số bánh đó. Hỏi Gấu Trúc đã tặng bao nhiêu chiếc bánh?",
              choices: [
                {
                  text: "18 chiếc bánh (vì 24 × 3 : 4 = 18)",
                  correct: true,
                  outcome: "Chuẩn xác 100%! Gấu Trúc thật hào phóng và giỏi toán."
                },
                {
                  text: "6 chiếc bánh (vì 24 : 4 = 6)",
                  correct: false,
                  outcome: "6 chiếc mới là 1/4 số bánh thôi, 3/4 phải nhân thêm 3 nhé!"
                },
                {
                  text: "12 chiếc bánh (vì một nửa số bánh)",
                  correct: false,
                  outcome: "Một nửa là 2/4 (1/2), ở đây là 3/4 số bánh cơ."
                }
              ],
              explain: "Muốn tìm 3/4 của 24, ta lấy 24 × 3/4 = (24 : 4) × 3 = 18 chiếc."
            },
            {
              type: "quick_math_play",
              prompt: "Đổi đơn vị đo khối lượng sau sang ki-lô-gam: 3 tấn 50 kg = ? kg",
              expression: "3 tấn 50 kg = ? kg",
              answer: "3050",
              unit: "kg",
              explain: "1 tấn = 1 000 kg nên 3 tấn = 3 000 kg. Cộng thêm 50 kg ta được 3 050 kg."
            }
          ]
        }
      ]
    },
    {
      id: "tieng_viet",
      name: "Tiếng Việt",
      icon: "vietnamese",
      color: "#EF4444",
      mandatory: true,
      description: "Danh từ – động từ – tính từ, nhân hóa, thành phần Chủ ngữ – Vị ngữ, dấu ngoặc kép – gạch ngang và viết đoạn văn miêu tả.",
      stages: [
        {
          id: "g4_tieng_viet_s1",
          stageNum: 1,
          title: "Danh từ, Động từ, Tính từ & Viết hoa",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép mỗi từ dưới đây với đúng từ loại của nó:",
              pairs: [
                { left: "dòng sông", right: "Danh từ" },
                { left: "cuộn chảy", right: "Động từ" },
                { left: "mênh mông", right: "Tính từ" }
              ],
              explain: "'Dòng sông' chỉ sự vật (danh từ); 'cuộn chảy' chỉ hoạt động (động từ); 'mênh mông' chỉ tính chất, kích thước (tính từ)."
            },
            {
              type: "quiz_visual",
              prompt: "Dòng nào viết hoa ĐÚNG quy tắc tên người, tên địa lí Việt Nam?",
              options: [
                "Nguyễn trãi, sông hồng, thành phố Huế",
                "Nguyễn Trãi, sông Hồng, thành phố Huế",
                "nguyễn Trãi, Sông Hồng, Thành Phố Huế",
                "Nguyễn Trãi, sông hồng, thành phố huế"
              ],
              answer: 1,
              explain: "Tên riêng người và địa lí viết hoa chữ cái đầu của mỗi tiếng tạo thành tên riêng: Nguyễn Trãi, sông Hồng, thành phố Huế."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các danh từ sau vào Danh từ chung hoặc Danh từ riêng:",
              baskets: [
                { id: "a", label: "Danh từ chung", color: "#3B82F6", emoji: "📚" },
                { id: "b", label: "Danh từ riêng", color: "#EF4444", emoji: "🏛️" }
              ],
              items: [
                { text: "ngọn núi", bucket: "a" },
                { text: "nhà thơ", bucket: "a" },
                { text: "Hà Nội", bucket: "b" },
                { text: "Trần Quốc Toản", bucket: "b" }
              ],
              explain: "Danh từ chung gọi tên một loại sự vật nói chung; danh từ riêng gọi tên riêng một sự vật nhất định và phải viết hoa."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các từ thành câu văn miêu tả buổi sáng có đủ Danh từ, Động từ và Tính từ:",
              hint: "Bắt đầu bằng hình ảnh mặt trời buổi sớm.",
              tokens: [
                "dịu dàng",
                "chiếu",
                "nắng ấm",
                "Ông mặt trời",
                "xuống sân trường."
              ],
              answerOrder: [
                "Ông mặt trời",
                "dịu dàng",
                "chiếu",
                "nắng ấm",
                "xuống sân trường."
              ],
              joinWith: " ",
              explain: "Câu có danh từ (ông mặt trời, nắng ấm, sân trường), động từ (chiếu), tính từ (dịu dàng, ấm)."
            }
          ]
        },
        {
          id: "g4_tieng_viet_s2",
          stageNum: 2,
          title: "Biện pháp nhân hóa & Vốn từ nhân hậu",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Câu thơ 'Chị tre chải tóc bên ao / Nàng mây áo trắng ghé vào soi gương' sử dụng biện pháp tu từ nào?",
              visual: { kind: "emoji_scene", emojis: "🎋☁️🪞", caption: "Thiên nhiên như có tâm hồn" },
              options: ["Chỉ dùng liệt kê", "Nhân hóa", "Nói quá", "Chơi chữ"],
              answer: 1,
              explain: "Tác giả gọi tre là 'chị', mây là 'nàng' và tả hành động như con người ('chải tóc', 'soi gương') — đó là biện pháp nhân hóa."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp thành câu tục ngữ ca ngợi lòng nhân hậu, thương người:",
              hint: "Truyền thống lá lành đùm lá rách",
              tokens: ["thương", "như", "Thương người", "thể", "thân"],
              answerOrder: ["Thương người", "như", "thể", "thương", "thân"],
              joinWith: " ",
              explain: "Câu tục ngữ: 'Thương người như thể thương thân' khuyên con người biết yêu thương, giúp đỡ đồng bào."
            },
            {
              type: "drag_match",
              prompt: "Ghép thành ngữ với ý nghĩa đúng về ý chí, nghị lực:",
              pairs: [
                { left: "Có công mài sắt, có ngày nên kim", right: "Kiên trì bền bỉ ắt sẽ thành công" },
                { left: "Lửa thử vàng, gian nan thử sức", right: "Khó khăn giúp tôi luyện bản lĩnh con người" },
                { left: "Thất bại là mẹ thành công", right: "Biết rút kinh nghiệm sau sai lầm sẽ tiến bộ" }
              ],
              explain: "Các thành ngữ, tục ngữ đúc kết bài học quý về sự kiên trì và dũng cảm vượt khó."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại câu văn: Câu sử dụng biện pháp Nhân hóa hay Câu miêu tả thông thường:",
              baskets: [
                {
                  id: "a",
                  label: "Có biện pháp nhân hóa",
                  color: "#EC4899",
                  emoji: "🌷"
                },
                {
                  id: "b",
                  label: "Miêu tả thông thường",
                  color: "#64748B",
                  emoji: "📄"
                }
              ],
              items: [
                {
                  text: "Bác bàng già giang rộng cánh tay che mát cho đàn em nhỏ.",
                  bucket: "a"
                },
                {
                  text: "Những giọt sương mai thì thầm trò chuyện trên lá cỏ.",
                  bucket: "a"
                },
                {
                  text: "Cây bàng ở góc sân trường có tán lá rất rộng.",
                  bucket: "b"
                },
                {
                  text: "Buổi sáng trên mặt lá cỏ có nhiều giọt sương.",
                  bucket: "b"
                }
              ],
              explain: "Nhân hóa là gọi hoặc tả vật bằng những từ ngữ vốn dùng cho con người (bác, giang tay, thì thầm trò chuyện)."
            }
          ]
        },
        {
          id: "g4_tieng_viet_s3",
          stageNum: 3,
          title: "Chủ ngữ – Vị ngữ & Dấu câu",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Trong câu 'Những chú chim sơn ca hót vang trên bầu trời xanh.', bộ phận nào là Chủ ngữ?",
              options: [
                "Những chú chim sơn ca",
                "hót vang",
                "trên bầu trời xanh",
                "bầu trời xanh"
              ],
              answer: 0,
              explain: "Chủ ngữ trả lời cho câu hỏi 'Con gì? / Ai? / Cái gì?' thực hiện hoạt động nêu ở vị ngữ: 'Những chú chim sơn ca'."
            },
            {
              type: "drag_match",
              prompt: "Ghép dấu câu với tác dụng phù hợp trong văn bản:",
              pairs: [
                { left: "Dấu gạch ngang (-)", right: "Đặt đầu dòng lời nói trực tiếp của nhân vật hoặc liệt kê" },
                { left: "Dấu ngoặc kép (\"...\")", right: "Dẫn lời nói trực tiếp hoặc đánh dấu từ dùng với ý nghĩa đặc biệt" },
                { left: "Dấu hai chấm (:)", right: "Báo hiệu bộ phận đứng sau là lời giải thích hoặc lời nói nhân vật" }
              ],
              explain: "Sử dụng đúng dấu câu giúp văn bản rõ ràng, phân biệt rành mạch lời người kể và lời nhân vật."
            },
            {
              type: "word_builder",
              prompt: "Ghép các từ sau thành câu có đủ Trạng ngữ – Chủ ngữ – Vị ngữ:",
              hint: "Bắt đầu bằng thời gian 'Mùa xuân,'",
              tokens: ["đua nhau", "trăm hoa", "khoe sắc.", "Mùa xuân,"],
              answerOrder: ["Mùa xuân,", "trăm hoa", "đua nhau", "khoe sắc."],
              joinWith: " ",
              explain: "'Mùa xuân,' là trạng ngữ chỉ thời gian; 'trăm hoa' là chủ ngữ; 'đua nhau khoe sắc' là vị ngữ."
            },
            {
              type: "story_choice",
              prompt: "Giúp Gấu Trúc chọn dấu câu đúng khi viết lời đối thoại của nhân vật trong bài văn kể chuyện!",
              sceneEmoji: "💬",
              character: "Gấu Trúc",
              story: "Gấu Trúc muốn viết lại câu nói trực tiếp của cô giáo sau dấu hai chấm trong đoạn văn.",
              choices: [
                {
                  text: "Đặt lời nói trực tiếp sau dấu hai chấm và trong dấu ngoặc kép (hoặc xuống dòng gạch đầu dòng).",
                  correct: true,
                  outcome: "Chính xác! Đó là hai cách trình bày lời nói trực tiếp chuẩn xác trong tiếng Việt."
                },
                {
                  text: "Dùng dấu chấm hỏi đặt vào đầu và cuối lời nói.",
                  correct: false,
                  outcome: "Dấu chấm hỏi chỉ đặt ở cuối câu hỏi, không dùng bao quanh lời nói trực tiếp."
                },
                {
                  text: "Viết dính liền không cần bất kỳ dấu câu nào.",
                  correct: false,
                  outcome: "Không có dấu câu sẽ khiến người đọc không phân biệt được đâu là lời nhân vật."
                }
              ],
              explain: "Dấu ngoặc kép hoặc dấu gạch đầu dòng giúp đánh dấu rõ lời nói trực tiếp của nhân vật."
            }
          ]
        },
        {
          id: "g4_tieng_viet_s4",
          stageNum: 4,
          title: "Thử thách Boss: Viết đoạn văn miêu tả",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "word_builder",
              prompt: "Sắp xếp 3 phần cấu tạo chuẩn của một bài văn miêu tả cây cối:",
              hint: "Bố cục 3 phần quen thuộc",
              tokens: ["Kết bài", "Thân bài", "Mở bài"],
              answerOrder: ["Mở bài", "Thân bài", "Kết bài"],
              joinWith: " → ",
              explain: "Bài văn miêu tả gồm 3 phần: Mở bài (giới thiệu cây), Thân bài (tả bao quát rồi từng bộ phận), Kết bài (nêu tình cảm, ích lợi)."
            },
            {
              type: "story_choice",
              prompt: "Chọn cách mở bài gián tiếp thật hay cho bài văn tả cây phượng vĩ sân trường:",
              sceneEmoji: "🌺",
              character: "Gấu Trúc",
              story: "Gấu Trúc đang viết phần Mở bài cho bài văn tả cây phượng vĩ ở góc sân trường mình.",
              choices: [
                {
                  text: "Mỗi độ hè về, tiếng ve ngân vang báo hiệu mùa chia tay cũng là lúc cây phượng già góc sân trường em thắp lên những chùm hoa đỏ rực.",
                  correct: true,
                  outcome: "Xuất sắc! Mở bài gián tiếp dẫn dắt bằng hình ảnh mùa hè và tiếng ve thật giàu cảm xúc."
                },
                {
                  text: "Sân trường em có trồng một cây phượng vĩ.",
                  correct: false,
                  outcome: "Đây là mở bài trực tiếp đơn giản, chưa phải mở bài gián tiếp giàu hình ảnh."
                },
                {
                  text: "Em rất thích ăn kem vào mùa hè nóng bức.",
                  correct: false,
                  outcome: "Câu này chưa dẫn vào đối tượng miêu tả là cây phượng vĩ rồi!"
                }
              ],
              explain: "Mở bài gián tiếp nói về một sự vật, kỷ niệm hoặc khung cảnh liên quan rồi mới dẫn tự nhiên vào đối tượng miêu tả."
            },
            {
              type: "quiz_visual",
              prompt: "Cặp từ nào sau đây là cặp từ ĐỒNG NGHĨA?",
              options: [
                "Dũng cảm – Hèn nhát",
                "Rộng lớn – Bao la",
                "Sáng sủa – Tối tăm",
                "Nhanh nhẹn – Chậm chạp"
              ],
              answer: 1,
              explain: "'Rộng lớn' và 'bao la' có nghĩa giống nhau hoặc gần giống nhau (từ đồng nghĩa); các cặp còn lại là từ trái nghĩa."
            }
          ]
        }
      ]
    },
    {
      id: "tieng_anh",
      name: "Tiếng Anh",
      icon: "english",
      color: "#0EA5E9",
      mandatory: true,
      description: "Quốc tịch, thời gian biểu hằng ngày, môn học yêu thích, ngoại hình, nghề nghiệp và các hoạt động giải trí bằng tiếng Anh.",
      stages: [
        {
          id: "g4_tieng_anh_s1",
          stageNum: 1,
          title: "Countries & Daily Routines",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "drag_match",
              prompt: "Match each country with the correct nationality:",
              speech: "Match countries and nationalities",
              lang: "en",
              pairs: [
                { left: "Viet Nam", right: "Vietnamese" },
                { left: "Japan", right: "Japanese" },
                { left: "England", right: "English" },
                { left: "Australia", right: "Australian" }
              ],
              explain: "Where are you from? — I'm from Viet Nam. What nationality are you? — I'm Vietnamese."
            },
            {
              type: "quiz_visual",
              prompt: "Look at the clock. What time do you get up?",
              speech: "What time is it?",
              lang: "en",
              visual: { kind: "clock", hour: 6, minute: 30 },
              options: [
                "It's six o'clock.",
                "It's six thirty.",
                "It's seven thirty.",
                "It's six fifteen."
              ],
              answer: 1,
              explain: "6 giờ 30 phút trong tiếng Anh nói là 'six thirty' (hoặc 'half past six')."
            },
            {
              type: "word_builder",
              prompt: "Put the words in order to ask where someone is from:",
              speech: "Where are you from?",
              lang: "en",
              hint: "Bạn đến từ đâu?",
              tokens: ["from?", "you", "are", "Where"],
              answerOrder: ["Where", "are", "you", "from?"],
              joinWith: " ",
              explain: "Câu hỏi quê quán/quốc gia: 'Where are you from?'."
            },
            {
              type: "sort_baskets",
              lang: "en",
              prompt: "Sort the words into Countries or Nationalities:",
              baskets: [
                {
                  id: "a",
                  label: "Countries",
                  color: "#3B82F6",
                  emoji: "🌍"
                },
                {
                  id: "b",
                  label: "Nationalities",
                  color: "#10B981",
                  emoji: "🪪"
                }
              ],
              items: [
                {
                  text: "Viet Nam",
                  bucket: "a"
                },
                {
                  text: "Japan",
                  bucket: "a"
                },
                {
                  text: "Australian",
                  bucket: "b"
                },
                {
                  text: "British",
                  bucket: "b"
                }
              ],
              explain: "Viet Nam, Japan là tên quốc gia; Australian (người Úc), British (người Anh) là quốc tịch."
            }
          ]
        },
        {
          id: "g4_tieng_anh_s2",
          stageNum: 2,
          title: "Days & School Subjects",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Which subject teaches you about numbers and shapes?",
              speech: "What is your favourite subject?",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "➗📐📊", caption: "Favourite subject" },
              options: ["Music", "Art", "Maths", "History"],
              answer: 2,
              explain: "Môn học về các con số và hình học trong tiếng Anh là 'Maths'."
            },
            {
              type: "sort_baskets",
              prompt: "Sort the words into Days of the week or School subjects:",
              baskets: [
                { id: "a", label: "Days of the week", color: "#0EA5E9", emoji: "📅" },
                { id: "b", label: "School subjects", color: "#8B5CF6", emoji: "📘" }
              ],
              items: [
                { text: "Monday", bucket: "a" },
                { text: "Wednesday", bucket: "a" },
                { text: "Science", bucket: "b" },
                { text: "Vietnamese", bucket: "b" }
              ],
              explain: "Monday, Wednesday là các thứ trong tuần; Science (Khoa học), Vietnamese (Tiếng Việt) là môn học."
            },
            {
              type: "word_builder",
              prompt: "Arrange the words to answer when you have English:",
              speech: "I have English on Tuesdays and Fridays.",
              lang: "en",
              hint: "Tôi có môn Tiếng Anh vào thứ Ba và thứ Sáu",
              tokens: ["and", "on", "English", "Tuesdays", "have", "I", "Fridays."],
              answerOrder: ["I", "have", "English", "on", "Tuesdays", "and", "Fridays."],
              joinWith: " ",
              explain: "Trước các thứ trong tuần ta dùng giới từ 'on': 'on Tuesdays and Fridays'."
            },
            {
              type: "drag_match",
              lang: "en",
              prompt: "Match each school subject with what you usually do in class:",
              pairs: [
                {
                  left: "Maths",
                  right: "solve problems with numbers"
                },
                {
                  left: "Music",
                  right: "sing songs and play instruments"
                },
                {
                  left: "Art",
                  right: "draw and paint pictures"
                },
                {
                  left: "Science",
                  right: "do simple experiments"
                }
              ],
              explain: "Maths (Toán), Music (Âm nhạc), Art (Mĩ thuật), Science (Khoa học)."
            }
          ]
        },
        {
          id: "g4_tieng_anh_s3",
          stageNum: 3,
          title: "Food, Drinks & Appearance",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Match each food or drink with its English word:",
              speech: "Would you like some food?",
              lang: "en",
              pairs: [
                { left: "nước cam", right: "orange juice" },
                { left: "bánh mì", right: "bread" },
                { left: "thịt gà", right: "chicken" },
                { left: "sữa", right: "milk" }
              ],
              explain: "orange juice = nước cam, bread = bánh mì, chicken = thịt gà, milk = sữa."
            },
            {
              type: "quiz_visual",
              prompt: "Choose the polite response when someone asks: 'Would you like some orange juice?'",
              speech: "Would you like some orange juice?",
              lang: "en",
              options: [
                "Yes, please.",
                "I'm from Ha Noi.",
                "I go to school at seven.",
                "He is tall."
              ],
              answer: 0,
              explain: "Khi đồng ý nhận lời mời ăn/uống, ta nói lịch sự: 'Yes, please.' (Vâng, làm ơn); nếu từ chối nói: 'No, thanks.'"
            },
            {
              type: "word_builder",
              prompt: "Build a sentence describing a tall basketball player:",
              speech: "My brother is tall and strong.",
              lang: "en",
              hint: "Anh trai tôi cao và khỏe mạnh",
              tokens: ["is", "strong.", "brother", "tall", "and", "My"],
              answerOrder: ["My", "brother", "is", "tall", "and", "strong."],
              joinWith: " ",
              explain: "Câu miêu tả ngoại hình: 'My brother is tall and strong.'"
            }
          ]
        },
        {
          id: "g4_tieng_anh_s4",
          stageNum: 4,
          title: "Boss Challenge: Jobs, Animals & Holidays",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "story_choice",
              prompt: "Help Panda answer a question about future jobs:",
              sceneEmoji: "🐼",
              character: "Panda",
              story: "At the English club, your friend asks: 'What does your mother do?' (Mẹ bạn làm nghề gì?)",
              choices: [
                {
                  text: "She is a nurse. She works in a hospital.",
                  correct: true,
                  outcome: "Perfect! You answered both the job and the workplace accurately."
                },
                {
                  text: "She is cooking dinner.",
                  correct: false,
                  outcome: "'What does she do?' asks about her job, not what she is doing right now."
                },
                {
                  text: "She likes apples.",
                  correct: false,
                  outcome: "Not quite! Try answering with a profession like teacher, nurse, or engineer."
                }
              ],
              explain: "'What does your mother do?' dùng để hỏi nghề nghiệp; ta trả lời bằng cấu trúc 'She is a/an + nghề nghiệp'."
            },
            {
              type: "quiz_visual",
              prompt: "Why do you like lions? — 'Because they are ...'",
              speech: "I like lions because they are strong.",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "🦁👑", caption: "At the zoo" },
              options: ["scary and small", "strong and fast", "slow and shy", "tiny"],
              answer: 1,
              explain: "Sư tử khỏe mạnh và nhanh nhẹn ('strong and fast')."
            },
            {
              type: "word_builder",
              prompt: "Arrange the words to talk about Tet holiday:",
              speech: "We decorate our house at Tet.",
              lang: "en",
              hint: "Chúng tôi trang trí nhà cửa vào dịp Tết",
              tokens: ["our", "at", "decorate", "We", "Tet.", "house"],
              answerOrder: ["We", "decorate", "our", "house", "at", "Tet."],
              joinWith: " ",
              explain: "Câu đúng: 'We decorate our house at Tet.'"
            },
            {
              type: "drag_match",
              lang: "en",
              prompt: "Match each job with the correct workplace:",
              pairs: [
                {
                  left: "a teacher",
                  right: "in a school"
                },
                {
                  left: "a doctor",
                  right: "in a hospital"
                },
                {
                  left: "a farmer",
                  right: "on a farm"
                },
                {
                  left: "a cook",
                  right: "in a restaurant kitchen"
                }
              ],
              explain: "Teacher làm việc ở school; doctor ở hospital; farmer ở farm; cook ở kitchen/restaurant."
            }
          ]
        }
      ]
    },
    {
      id: "khoa_hoc",
      name: "Khoa học",
      icon: "science",
      color: "#06B6D4",
      mandatory: true,
      description: "Tính chất và vòng tuần hoàn của nước, không khí, ánh sáng, âm thanh, nhiệt độ, dinh dưỡng và chuỗi thức ăn.",
      stages: [
        {
          id: "g4_khoa_hoc_s1",
          stageNum: 1,
          title: "Nước & Vòng tuần hoàn của nước",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép 3 thể của nước với ví dụ tương ứng trong tự nhiên:",
              pairs: [
                { left: "Thể lỏng", right: "Nước sông, nước mưa, nước uống" },
                { left: "Thể rắn", right: "Nước đá, tuyết rơi, băng giá" },
                { left: "Thể khí", right: "Hơi nước bốc lên khi đun sôi" }
              ],
              explain: "Nước tồn tại ở 3 thể: rắn (0°C trở xuống), lỏng và khí (hơi nước)."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các hiện tượng tạo thành vòng tuần hoàn của nước trong tự nhiên:",
              hint: "Từ mặt biển/sông bay lên tạo mây rồi rơi xuống",
              tokens: ["Ngưng tụ thành mây", "Mưa rơi xuống mặt đất", "Nước bay hơi lên cao"],
              answerOrder: ["Nước bay hơi lên cao", "Ngưng tụ thành mây", "Mưa rơi xuống mặt đất"],
              joinWith: " → ",
              explain: "Nước từ sông hồ bay hơi, gặp lạnh ngưng tụ thành mây, hạt nước nặng rơi xuống thành mưa lại chảy về sông biển."
            },
            {
              type: "quiz_visual",
              prompt: "Tính chất nào sau đây KHÔNG phải của nước tinh khiết?",
              visual: { kind: "emoji_scene", emojis: "💧🧪", caption: "Thí nghiệm tính chất của nước" },
              options: [
                "Không màu, không mùi, không vị",
                "Có hình dạng nhất định như viên gạch",
                "Chảy từ cao xuống thấp",
                "Hòa tan được muối, đường"
              ],
              answer: 1,
              explain: "Nước ở thể lỏng không có hình dạng nhất định mà có hình dạng của vật chứa nó."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các hành động: Bảo vệ nguồn nước sạch hay Gây ô nhiễm, lãng phí nước:",
              baskets: [
                {
                  id: "a",
                  label: "Bảo vệ và tiết kiệm nước",
                  color: "#0EA5E9",
                  emoji: "💧"
                },
                {
                  id: "b",
                  label: "Gây ô nhiễm, lãng phí",
                  color: "#EF4444",
                  emoji: "⚠️"
                }
              ],
              items: [
                {
                  text: "Khóa chặt vòi nước sau khi sử dụng",
                  bucket: "a"
                },
                {
                  text: "Tận dụng nước vo gạo để tưới cây cảnh",
                  bucket: "a"
                },
                {
                  text: "Vứt rác thải sinh hoạt xuống mương thoát nước",
                  bucket: "b"
                },
                {
                  text: "Để vòi nước chảy tràn khi đang đánh răng",
                  bucket: "b"
                }
              ],
              explain: "Nước ngọt sạch là tài nguyên quý giá, mỗi học sinh cần tiết kiệm và giữ gìn vệ sinh nguồn nước."
            }
          ]
        },
        {
          id: "g4_khoa_hoc_s2",
          stageNum: 2,
          title: "Không khí & Ánh sáng",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Thành phần khí nào trong không khí duy trì sự hô hấp của con người, động vật và duy trì sự cháy?",
              options: ["Khí ni-tơ", "Khí ô-xi (O₂)", "Khí các-bô-níc", "Hơi nước"],
              answer: 1,
              explain: "Không khí gồm 2 thành phần chính là khí ni-tơ (khoảng 78%) và khí ô-xi (khoảng 21% - duy trì sự sống và sự cháy)."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các vật sau vào nhóm Vật phát sáng (nguồn sáng) hay Vật được chiếu sáng:",
              baskets: [
                { id: "a", label: "Vật tự phát sáng", color: "#F59E0B", emoji: "☀️" },
                { id: "b", label: "Vật được chiếu sáng", color: "#06B6D4", emoji: "🌙" }
              ],
              items: [
                { text: "Mặt Trời", bucket: "a" },
                { text: "Ngọn nến đang cháy", bucket: "a" },
                { text: "Mặt Trăng", bucket: "b" },
                { text: "Quyển sách trên bàn", bucket: "b" }
              ],
              explain: "Mặt Trăng không tự phát sáng mà phản chiếu ánh sáng từ Mặt Trời nên là vật được chiếu sáng."
            },
            {
              type: "quiz_visual",
              prompt: "Bóng tối xuất hiện ở phía sau vật cản sáng khi có ánh sáng chiếu vào. Khi đưa vật cản lại gần ngọn đèn pin hơn, kích thước bóng trên tường sẽ thế nào?",
              visual: { kind: "emoji_scene", emojis: "🔦✋🌑", caption: "Thí nghiệm bóng tối" },
              options: ["Nhỏ lại", "To ra", "Biến mất hoàn toàn", "Không thay đổi"],
              answer: 1,
              explain: "Khi vật cản sáng lại gần nguồn sáng (đèn pin), vùng khuất sáng mở rộng nên bóng tối trên màn chắn to ra."
            },
            {
              type: "drag_match",
              prompt: "Nối hiện tượng thực tế với tính chất khoa học của Không khí và Ánh sáng:",
              pairs: [
                {
                  left: "Bơm căng quả bóng bay",
                  right: "Không khí chiếm khoảng không gian và có thể bị nén"
                },
                {
                  left: "Thắp nến trong cốc đậy kín",
                  right: "Nến tắt dần vì hết khí ô-xi duy trì sự cháy"
                },
                {
                  left: "Bóng râm dưới gốc cây trưa nắng",
                  right: "Ánh sáng truyền theo đường thẳng bị tán lá chắn lại"
                },
                {
                  left: "Đeo kính râm khi nắng gắt",
                  right: "Giảm cường độ ánh sáng mạnh bảo vệ mắt"
                }
              ],
              explain: "Hiểu tính chất của không khí và ánh sáng giúp ta giải thích được nhiều hiện tượng quen thuộc quanh mình."
            }
          ]
        },
        {
          id: "g4_khoa_hoc_s3",
          stageNum: 3,
          title: "Âm thanh & Sự truyền nhiệt",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Âm thanh được phát ra khi vật như thế nào?",
              visual: { kind: "emoji_scene", emojis: "🥁🔊", caption: "Âm thanh phát ra từ mặt trống" },
              options: [
                "Khi vật đứng yên tuyệt đối",
                "Khi vật rung động",
                "Khi vật bị làm lạnh",
                "Khi đặt trong chân không"
              ],
              answer: 1,
              explain: "Mọi âm thanh đều phát ra khi có sự rung động (như gõ mặt trống, gảy dây đàn, dây thanh quản rung khi nói)."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các vật liệu dẫn nhiệt tốt và vật liệu cách nhiệt (dẫn nhiệt kém):",
              baskets: [
                { id: "a", label: "Dẫn nhiệt tốt", color: "#EF4444", emoji: "🍳" },
                { id: "b", label: "Cách nhiệt tốt", color: "#10B981", emoji: "🧤" }
              ],
              items: [
                { text: "Nhôm (làm đáy nồi)", bucket: "a" },
                { text: "Đồng, thép", bucket: "a" },
                { text: "Nhựa cứng (làm quai nồi)", bucket: "b" },
                { text: "Gỗ khô, len bông", bucket: "b" }
              ],
              explain: "Kim loại dẫn nhiệt tốt nên dùng nấu ăn; gỗ, nhựa, vải dẫn nhiệt kém dùng làm tay cầm chống bỏng và giữ ấm."
            },
            {
              type: "story_choice",
              prompt: "Bảo vệ thính giác và môi trường yên tĩnh:",
              sceneEmoji: "🎧",
              character: "Gấu Trúc",
              story: "Gấu Trúc thích nghe nhạc qua tai nghe khi học bài nhưng hay vặn âm lượng mức tối đa suốt hàng giờ liền.",
              choices: [
                {
                  text: "Giảm âm lượng ở mức vừa phải (dưới 60%) và không đeo tai nghe liên tục quá lâu",
                  correct: true,
                  outcome: "Đúng rồi! Tiếng ồn lớn kéo dài sẽ làm tổn thương màng nhĩ và giảm thính lực."
                },
                {
                  text: "Vặn to hết cỡ cho át hết tiếng xung quanh",
                  correct: false,
                  outcome: "Âm thanh quá lớn tác động trực tiếp vào tai rất dễ gây điếc sớm."
                },
                {
                  text: "Đeo tai nghe bật nhạc to suốt đêm khi đi ngủ",
                  correct: false,
                  outcome: "Thính giác cũng cần được nghỉ ngơi trong không gian yên tĩnh vào ban đêm."
                }
              ],
              explain: "Phòng chống tác hại của tiếng ồn là giữ âm lượng hợp lý và trồng nhiều cây xanh để hấp thụ bớt tiếng ồn."
            }
          ]
        },
        {
          id: "g4_khoa_hoc_s4",
          stageNum: 4,
          title: "Thử thách Boss: Sinh vật, Chuỗi thức ăn & Dinh dưỡng",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "word_builder",
              prompt: "Sắp xếp thành một chuỗi thức ăn hợp lý trong tự nhiên:",
              hint: "Bắt đầu từ thực vật tự tổng hợp chất dinh dưỡng",
              tokens: ["Rắn", "Cây lúa", "Châu chấu", "Ếch"],
              answerOrder: ["Cây lúa", "Châu chấu", "Ếch", "Rắn"],
              joinWith: " → ",
              explain: "Chuỗi thức ăn: Cây lúa (sinh vật sản xuất) → Châu chấu → Ếch → Rắn."
            },
            {
              type: "drag_match",
              prompt: "Ghép 4 nhóm chất dinh dưỡng với thực phẩm giàu chất đó nhất:",
              pairs: [
                { left: "Chất bột đường", right: "Cơm, bánh mì, khoai, ngô" },
                { left: "Chất đạm", right: "Thịt, cá, trứng, sữa, đậu phụ" },
                { left: "Chất béo", right: "Dầu thực vật, bơ, lạc, vừng" },
                { left: "Vi-ta-min và chất khoáng", right: "Rau xanh, hoa quả tươi" }
              ],
              explain: "Bữa ăn hợp lý cần phối hợp đầy đủ cả 4 nhóm chất dinh dưỡng mỗi ngày."
            },
            {
              type: "quiz_visual",
              prompt: "Thực vật cần những yếu tố cơ bản nào để sống và phát triển bình thường?",
              options: [
                "Chỉ cần nước, không cần ánh sáng",
                "Ánh sáng, nước, không khí và chất khoáng",
                "Chỉ cần đất sét khô",
                "Chỉ cần bóng tối"
              ],
              answer: 1,
              explain: "Thực vật cần ánh sáng, nước, khí các-bô-níc/ô-xi và chất khoáng để quang hợp, hô hấp và lớn lên."
            },
            {
              type: "story_choice",
              prompt: "Gấu Trúc phát hiện chiếc bánh mì để quên ngoài bàn 4 ngày xuất hiện các đốm mốc xanh đen. Nên xử lý thế nào?",
              sceneEmoji: "🍞",
              character: "Gấu Trúc",
              story: "Trời ẩm nồm làm chiếc bánh mì bị nấm mốc phát triển nhanh chóng.",
              choices: [
                {
                  text: "Bỏ chiếc bánh đã mốc vào thùng rác và bảo quản thực phẩm khô ráo, đúng nhiệt độ.",
                  correct: true,
                  outcome: "Chính xác! Thực phẩm bị nấm mốc có chứa độc tố gây hại cho hệ tiêu hóa, tuyệt đối không ăn."
                },
                {
                  text: "Gọt bỏ lớp mốc bên ngoài rồi nướng lại ăn phần bên trong.",
                  correct: false,
                  outcome: "Sợi nấm và độc tố có thể đã lan sâu vào bên trong chiếc bánh dù mắt thường chưa thấy!"
                },
                {
                  text: "Rửa chiếc bánh bằng nước sạch rồi để tủ lạnh.",
                  correct: false,
                  outcome: "Không thể rửa sạch nấm mốc đã ngấm vào thức ăn đâu nhé."
                }
              ],
              explain: "Nấm mốc phát triển mạnh ở nơi ẩm ướt, ấm áp; thực phẩm bị mốc phải bỏ đi để phòng ngộ độc."
            }
          ]
        }
      ]
    },
    {
      id: "lich_su_dia_li",
      name: "Lịch sử & Địa lí",
      icon: "history_geo",
      color: "#D97706",
      mandatory: true,
      description: "Các vùng địa lí Việt Nam, lịch sử dựng nước Văn Lang – Âu Lạc, Hai Bà Trưng, Ngô Quyền, nhà Lý, nhà Trần và di sản đất nước.",
      stages: [
        {
          id: "g4_lich_su_dia_li_s1",
          stageNum: 1,
          title: "Bắc Bộ: Miền núi, Trung du & Đồng bằng",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Quan sát vùng được tô sáng trên bản đồ. Đỉnh núi Phan-xi-păng — 'nóc nhà Đông Dương' — thuộc vùng nào của nước ta?",
              visual: { kind: "map_vn", highlight: "north", label: "Trung du và miền núi Bắc Bộ" },
              options: [
                "Đồng bằng Nam Bộ",
                "Trung du và miền núi Bắc Bộ",
                "Tây Nguyên",
                "Duyên hải miền Trung"
              ],
              answer: 1,
              explain: "Đỉnh Phan-xi-păng cao 3.143 m nằm trên dãy Hoàng Liên Sơn thuộc vùng Trung du và miền núi Bắc Bộ."
            },
            {
              type: "quiz_visual",
              prompt: "Đồng bằng Bắc Bộ được bồi đắp bởi phù sa của hai hệ thống sông lớn nào?",
              visual: { kind: "map_vn", highlight: "north", label: "Đồng bằng Bắc Bộ" },
              options: [
                "Sông Tiền và sông Hậu",
                "Sông Hồng và sông Thái Bình",
                "Sông Hương và sông Thu Bồn",
                "Sông Đồng Nai và sông Sài Gòn"
              ],
              answer: 1,
              explain: "Đồng bằng Bắc Bộ là đồng bằng châu thổ lớn thứ hai cả nước, do phù sa sông Hồng và sông Thái Bình bồi đắp."
            },
            {
              type: "drag_match",
              prompt: "Ghép nét văn hóa đặc trưng với vùng địa lí Bắc Bộ tương ứng:",
              pairs: [
                { left: "Ruộng bậc thang Sapa", right: "Trung du và miền núi Bắc Bộ" },
                { left: "Thủ đô Hà Nội & Văn Miếu", right: "Đồng bằng Bắc Bộ" },
                { left: "Cồng chiêng & Lễ hội Lồng Tồng", right: "Đồng bào dân tộc miền núi phía Bắc" }
              ],
              explain: "Mỗi vùng miền nước ta đều có cảnh quan thiên nhiên và bản sắc văn hóa độc đáo."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại đặc điểm tự nhiên và văn hóa tiêu biểu của vùng Trung du - Miền núi Bắc Bộ và Đồng bằng Bắc Bộ:",
              baskets: [
                {
                  id: "a",
                  label: "Trung du & Miền núi Bắc Bộ",
                  color: "#10B981",
                  emoji: "⛰️"
                },
                {
                  id: "b",
                  label: "Đồng bằng Bắc Bộ",
                  color: "#F59E0B",
                  emoji: "🌾"
                }
              ],
              items: [
                {
                  text: "Ruộng bậc thang Sa Pa, Mù Cang Chải",
                  bucket: "a"
                },
                {
                  text: "Đỉnh Phan-xi-păng trên dãy Hoàng Liên Sơn",
                  bucket: "a"
                },
                {
                  text: "Hệ thống đê điều ven sông Hồng, sông Thái Bình",
                  bucket: "b"
                },
                {
                  text: "Làng gốm Bát Tràng và dân ca Quan họ Bắc Ninh",
                  bucket: "b"
                }
              ],
              explain: "Địa hình vùng núi phía Bắc nổi tiếng với ruộng bậc thang và dãy Hoàng Liên Sơn, còn Đồng bằng Bắc Bộ bằng phẳng với truyền thống đắp đê và nhiều làng nghề cổ."
            }
          ]
        },
        {
          id: "g4_lich_su_dia_li_s2",
          stageNum: 2,
          title: "Văn Lang – Âu Lạc, Hai Bà Trưng & Ngô Quyền",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép các nhân vật lịch sử tiêu biểu với sự kiện gắn liền tên tuổi:",
              pairs: [
                { left: "Các Vua Hùng", right: "Dựng nước Văn Lang, đóng đô ở Phong Châu" },
                { left: "An Dương Vương", right: "Lập nước Âu Lạc, xây thành Cổ Loa" },
                { left: "Hai Bà Trưng", right: "Khởi nghĩa năm 40 đánh đuổi quân Đông Hán" },
                { left: "Ngô Quyền", right: "Đánh thắng quân Nam Hán trên sông Bạch Đằng năm 938" }
              ],
              explain: "Chiến thắng Bạch Đằng năm 938 của Ngô Quyền đã chấm dứt hơn 1000 năm Bắc thuộc, mở ra kỷ nguyên độc lập lâu dài."
            },
            {
              type: "quiz_visual",
              prompt: "Biểu tượng văn hóa tiêu biểu của nền văn minh Đông Sơn thời Hùng Vương là hiện vật nào?",
              visual: { kind: "emoji_scene", emojis: "🥁🇻🇳✨", caption: "Di sản thời Hùng Vương" },
              options: [
                "Trống đồng Đông Sơn",
                "Tiền xu bằng nhựa",
                "Đèn lồng giấy",
                "Tàu hơi nước"
              ],
              answer: 0,
              explain: "Trống đồng Đông Sơn (Ngọc Lũ) thể hiện trình độ đúc đồng tinh xảo và đời sống phong phú của người Lạc Việt."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp câu khẳng định truyền thống bất khuất của phụ nữ Việt Nam qua cuộc khởi nghĩa Hai Bà Trưng:",
              hint: "Câu nói nổi tiếng của Hai Bà Trưng hoặc truyền thống dân tộc",
              tokens: ["đến nhà,", "đàn bà", "Giặc", "cũng đánh"],
              answerOrder: ["Giặc", "đến nhà,", "đàn bà", "cũng đánh"],
              joinWith: " ",
              explain: "Truyền thống yêu nước: 'Giặc đến nhà, đàn bà cũng đánh' tỏa sáng từ cuộc khởi nghĩa Hai Bà Trưng năm 40."
            },
            {
              type: "story_choice",
              prompt: "Tìm hiểu kế sách tài tình của Ngô Quyền trong trận chiến trên sông Bạch Đằng năm 938!",
              sceneEmoji: "⚔️",
              character: "Gấu Trúc",
              story: "Ngô Quyền chỉ huy quân dân ta chống lại đội chiến thuyền hùng mạnh của quân Nam Hán tiến vào cửa sông Bạch Đằng.",
              choices: [
                {
                  text: "Cho đóng cọc gỗ đầu vót nhọn bịt sắt dưới lòng sông, lợi dụng thủy triều lên xuống để đánh tan quân xâm lược.",
                  correct: true,
                  outcome: "Xuất sắc! Chiến thắng Bạch Đằng năm 938 đã chấm dứt hơn 1000 năm Bắc thuộc, mở ra kỷ nguyên độc lập lâu dài."
                },
                {
                  text: "Rút toàn bộ quân lên núi cao chờ quân địch tự quay về.",
                  correct: false,
                  outcome: "Ngô Quyền đã chủ động bố trí trận địa cọc ngầm lợi dụng thủy triều rất thông minh."
                },
                {
                  text: "Đốt cháy toàn bộ cầu gỗ trên cạn để ngăn bộ binh.",
                  correct: false,
                  outcome: "Quân Nam Hán tiến công bằng đường thủy qua cửa sông Bạch Đằng."
                }
              ],
              explain: "Chiến thắng Bạch Đằng năm 938 là mốc son chói lọi mở đầu thời kỳ độc lập tự chủ của dân tộc Việt Nam."
            }
          ]
        },
        {
          id: "g4_lich_su_dia_li_s3",
          stageNum: 3,
          title: "Miền Trung, Tây Nguyên & Nam Bộ",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Vùng nào nổi tiếng với các cao nguyên đất đỏ ba-zan xếp tầng, trồng nhiều cà phê, cao su và có Không gian văn hóa Cồng chiêng?",
              visual: { kind: "map_vn", highlight: "central", label: "Duyên hải miền Trung & Tây Nguyên" },
              options: [
                "Đồng bằng Bắc Bộ",
                "Tây Nguyên",
                "Đồng bằng sông Cửu Long",
                "Vùng núi Đông Bắc"
              ],
              answer: 1,
              explain: "Tây Nguyên là vùng đất cao nguyên rộng lớn, nổi tiếng với đất đỏ ba-zan màu mỡ, nhà Rông và văn hóa Cồng chiêng được UNESCO công nhận."
            },
            {
              type: "quiz_visual",
              prompt: "Vùng nào ở phía Nam nước ta là vựa lúa và vựa trái cây lớn nhất cả nước với mạng lưới sông ngòi, kênh rạch chằng chịt?",
              visual: { kind: "map_vn", highlight: "south", label: "Đồng bằng Nam Bộ" },
              options: [
                "Đồng bằng Bắc Bộ",
                "Duyên hải miền Trung",
                "Nam Bộ (Đồng bằng sông Cửu Long)",
                "Trung du Bắc Bộ"
              ],
              answer: 2,
              explain: "Đồng bằng Nam Bộ do hệ thống sông Mê Công (sông Tiền, sông Hậu) và sông Đồng Nai bồi đắp, là vựa lúa lớn nhất Việt Nam."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các địa danh nổi tiếng theo vùng miền:",
              baskets: [
                { id: "a", label: "Miền Trung & Tây Nguyên", color: "#D97706", emoji: "🏮" },
                { id: "b", label: "Nam Bộ", color: "#10B981", emoji: "🛶" }
              ],
              items: [
                { text: "Cố đô Huế & Phố cổ Hội An", bucket: "a" },
                { text: "Nhà Rông & Buôn Ma Thuột", bucket: "a" },
                { text: "Chợ nổi Cái Răng (Cần Thơ)", bucket: "b" },
                { text: "Bến Nhà Rồng (TP. Hồ Chí Minh)", bucket: "b" }
              ],
              explain: "Huế, Hội An, Buôn Ma Thuột nằm ở miền Trung – Tây Nguyên; Chợ nổi Cái Răng và Bến Nhà Rồng thuộc Nam Bộ."
            }
          ]
        },
        {
          id: "g4_lich_su_dia_li_s4",
          stageNum: 4,
          title: "Thử thách Boss: Lý – Trần & Biển đảo Tổ quốc",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "story_choice",
              prompt: "Tìm hiểu quyết định lịch sử trọng đại năm 1010:",
              sceneEmoji: "🏯",
              character: "Gấu Trúc",
              story: "Năm 1010, vua Lý Thái Tổ nhận thấy thành Hoa Lư chật hẹp nên viết 'Chiếu dời đô' chuyển kinh đô về vùng đất trung tâm rộng lớn, thế rồng cuộn hổ ngồi.",
              choices: [
                {
                  text: "Dời đô về thành Đại La và đổi tên thành Thăng Long (Hà Nội ngày nay)",
                  correct: true,
                  outcome: "Chính xác! Thăng Long có nghĩa là 'Rồng bay lên', trở thành kinh đô ngàn năm văn hiến."
                },
                {
                  text: "Dời đô về Cổ Loa và đổi tên thành Tây Đô",
                  correct: false,
                  outcome: "Chưa đúng rồi! Cổ Loa là kinh đô thời An Dương Vương."
                },
                {
                  text: "Dời đô vào đảo Phú Quốc",
                  correct: false,
                  outcome: "Không phải đâu, thành Đại La bên sông Hồng mới là nơi Lý Thái Tổ chọn."
                }
              ],
              explain: "Năm 1010, Lý Công Uẩn (Lý Thái Tổ) ban Chiếu dời đô về Đại La và đổi tên là Thăng Long."
            },
            {
              type: "quiz_visual",
              prompt: "Hai quần đảo xa bờ thiêng liêng thuộc chủ quyền Việt Nam trên Biển Đông được tô sáng trên bản đồ là:",
              visual: { kind: "map_vn", highlight: "islands", label: "Biển Đông và Hai quần đảo thiêng liêng" },
              options: [
                "Cát Bà và Cô Tô",
                "Hoàng Sa và Trường Sa",
                "Phú Quốc và Côn Đảo",
                "Lý Sơn và Phú Quý"
              ],
              answer: 1,
              explain: "Quần đảo Hoàng Sa (Đà Nẵng) và quần đảo Trường Sa (Khánh Hòa) là hai quần đảo xa bờ thuộc chủ quyền không thể tách rời của Việt Nam."
            },
            {
              type: "quiz_visual",
              prompt: "Dưới triều đại nào quân dân Đại Việt đã lập nên Hào khí Đông A, ba lần đánh thắng quân xâm lược Nguyên – Mông hùng mạnh?",
              options: ["Nhà Đinh", "Nhà Tiền Lê", "Nhà Trần", "Nhà Hồ"],
              answer: 2,
              explain: "Vua tôi nhà Trần cùng Hưng Đạo Đại vương Trần Quốc Tuấn và Hội nghị Diên Hồng đã ba lần chiến thắng quân Nguyên – Mông (1258, 1285, 1288)."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các từ thành câu khẳng định chủ quyền thiêng liêng đối với biển đảo Tổ quốc:",
              hint: "Nhắc đến hai quần đảo Hoàng Sa và Trường Sa.",
              tokens: [
                "Hoàng Sa và Trường Sa",
                "của Việt Nam.",
                "là phần lãnh thổ",
                "thiêng liêng"
              ],
              answerOrder: [
                "Hoàng Sa và Trường Sa",
                "là phần lãnh thổ",
                "thiêng liêng",
                "của Việt Nam."
              ],
              joinWith: " ",
              explain: "Quần đảo Hoàng Sa và quần đảo Trường Sa là bộ phận lãnh thổ thiêng liêng không thể tách rời của Tổ quốc Việt Nam."
            }
          ]
        }
      ]
    },
    {
      id: "tin_hoc_cong_nghe",
      name: "Tin học & Công nghệ",
      icon: "it_tech",
      color: "#6366F1",
      mandatory: true,
      description: "Phần cứng – phần mềm, tìm kiếm thông tin an toàn, soạn thảo & trình chiếu, bản quyền số, trồng hoa – lắp mô hình và lập trình Scratch.",
      stages: [
        {
          id: "g4_tin_hoc_cong_nghe_s1",
          stageNum: 1,
          title: "Phần cứng, Phần mềm & Cây thư mục",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại các thành phần sau vào Phần cứng (chạm vào được) hay Phần mềm (chương trình bên trong):",
              baskets: [
                { id: "a", label: "Phần cứng", color: "#6366F1", emoji: "🖥️" },
                { id: "b", label: "Phần mềm", color: "#10B981", emoji: "💿" }
              ],
              items: [
                { text: "Bàn phím và chuột", bucket: "a" },
                { text: "Loa và máy in", bucket: "a" },
                { text: "Phần mềm soạn thảo văn bản", bucket: "b" },
                { text: "Trình duyệt web", bucket: "b" }
              ],
              explain: "Phần cứng là các thiết bị vật lý (màn hình, chuột, máy in); phần mềm là các chương trình điều khiển máy tính hoạt động."
            },
            {
              type: "quiz_visual",
              prompt: "Để tìm kiếm thông tin về 'Vườn quốc gia Cúc Phương' nhanh và chính xác trên máy tìm kiếm, từ khóa nào là tốt nhất?",
              options: [
                "Vườn",
                "Cây cối",
                "Vườn quốc gia Cúc Phương",
                "Đi chơi cuối tuần"
              ],
              answer: 2,
              explain: "Từ khóa càng cụ thể, đúng trọng tâm thì kết quả tìm kiếm trả về càng chính xác."
            },
            {
              type: "quiz_visual",
              prompt: "Trong cây thư mục, thư mục 'Lop4A' nằm bên trong thư mục 'HocTap'. Vậy 'HocTap' là gì của 'Lop4A'?",
              options: [
                "Thư mục con",
                "Thư mục mẹ",
                "Tệp tin ảnh",
                "Thùng rác"
              ],
              answer: 1,
              explain: "Thư mục chứa một thư mục khác được gọi là thư mục mẹ; thư mục nằm bên trong là thư mục con."
            },
            {
              type: "drag_match",
              prompt: "Nối các thao tác quản lí tệp và thư mục trên máy tính với ý nghĩa đúng:",
              pairs: [
                {
                  left: "Copy (Sao chép)",
                  right: "Tạo thêm bản sao ở vị trí mới, giữ nguyên bản gốc"
                },
                {
                  left: "Move / Cut (Di chuyển)",
                  right: "Chuyển tệp sang thư mục khác, không giữ ở chỗ cũ"
                },
                {
                  left: "Rename (Đổi tên)",
                  right: "Đặt lại tên mới dễ nhớ cho tệp hoặc thư mục"
                },
                {
                  left: "Delete (Xóa)",
                  right: "Đưa tệp không cần thiết vào thùng rác"
                }
              ],
              explain: "Quản lí tệp và thư mục khoa học giúp em tìm kiếm bài học nhanh chóng và tránh xóa nhầm dữ liệu quan trọng."
            }
          ]
        },
        {
          id: "g4_tin_hoc_cong_nghe_s2",
          stageNum: 2,
          title: "Soạn thảo văn bản, Trình chiếu & Bản quyền",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép phím tắt định dạng văn bản quen thuộc với chức năng tương ứng:",
              pairs: [
                { left: "Ctrl + B", right: "In đậm chữ (Bold)" },
                { left: "Ctrl + I", right: "In nghiêng chữ (Italic)" },
                { left: "Ctrl + U", right: "Gạch chân chữ (Underline)" },
                { left: "Ctrl + S", right: "Lưu tệp văn bản (Save)" }
              ],
              explain: "Ghi nhớ bộ phím tắt Ctrl+B, Ctrl+I, Ctrl+U, Ctrl+S giúp em soạn thảo văn bản nhanh và chuyên nghiệp hơn."
            },
            {
              type: "quiz_visual",
              prompt: "Khi thiết kế một trang trình chiếu (Slide) giới thiệu về quê hương, cách trình bày nào dễ đọc và đẹp mắt nhất?",
              options: [
                "Chữ viết thật dày đặc kín màn hình, nhiều màu chói mắt",
                "Ý ngắn gọn súc tích, cỡ chữ đủ lớn, hình ảnh minh họa hài hòa với nền",
                "Chữ màu vàng nhạt trên nền trắng tinh",
                "Nhét 20 hiệu ứng nhấp nháy vào một trang"
              ],
              answer: 1,
              explain: "Trang trình chiếu chuẩn cần ngắn gọn theo ý chính, tương phản màu chữ – nền rõ ràng và minh họa hợp lý."
            },
            {
              type: "story_choice",
              prompt: "Tôn trọng bản quyền thông tin số:",
              sceneEmoji: "©️",
              character: "Gấu Trúc",
              story: "Gấu Trúc tìm thấy một bức ảnh và bài thơ rất hay trên mạng để đưa vào bài thuyết trình nhóm của mình.",
              choices: [
                {
                  text: "Ghi rõ tên tác giả và nguồn trích dẫn dưới tác phẩm khi sử dụng",
                  correct: true,
                  outcome: "Hoan hô! Ghi nguồn đầy đủ là tôn trọng quyền tác giả — phẩm chất công dân số văn minh."
                },
                {
                  text: "Xóa tên tác giả đi rồi ghi tên mình vào",
                  correct: false,
                  outcome: "Nhận vơ sản phẩm trí tuệ của người khác là vi phạm bản quyền và thiếu trung thực."
                },
                {
                  text: "Sao chép toàn bộ rồi bán lấy tiền",
                  correct: false,
                  outcome: "Không được phép khai thác thương mại tác phẩm của người khác khi chưa xin phép."
                }
              ],
              explain: "Khi sử dụng hình ảnh, bài viết hoặc nhạc của người khác trên mạng, cần tôn trọng bản quyền và ghi rõ nguồn gốc."
            },
            {
              type: "word_builder",
              prompt: "Ghép nguyên tắc tôn trọng bản quyền khi lấy hình ảnh trên Internet đưa vào bài trình chiếu (TT 02/2025):",
              hint: "Luôn ghi rõ tên tác giả hoặc nguồn trang web.",
              tokens: [
                "khi dùng",
                "ghi rõ nguồn",
                "hình ảnh trên mạng.",
                "Em luôn"
              ],
              answerOrder: [
                "Em luôn",
                "ghi rõ nguồn",
                "khi dùng",
                "hình ảnh trên mạng."
              ],
              joinWith: " ",
              explain: "Tôn trọng quyền tác giả và trích dẫn nguồn rõ ràng là phẩm chất cốt lõi của công dân số văn minh."
            }
          ]
        },
        {
          id: "g4_tin_hoc_cong_nghe_s3",
          stageNum: 3,
          title: "Trồng hoa trong chậu & Lắp ghép mô hình",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "word_builder",
              prompt: "Sắp xếp đúng thứ tự các bước trồng hoa hoặc cây cảnh trong chậu:",
              hint: "Chuẩn bị chậu đất → Đặt cây → Lấp đất tưới nước",
              tokens: ["Đặt cây vào chậu và lấp đất", "Cho sỏi/lót đáy và giá thể vào chậu", "Tưới nhẹ giữ ẩm và đặt nơi phù hợp", "Chuẩn bị chậu có lỗ thoát nước, cây giống"],
              answerOrder: ["Chuẩn bị chậu có lỗ thoát nước, cây giống", "Cho sỏi/lót đáy và giá thể vào chậu", "Đặt cây vào chậu và lấp đất", "Tưới nhẹ giữ ẩm và đặt nơi phù hợp"],
              joinWith: " → ",
              explain: "Lỗ thoát nước và lớp lót đáy giúp rễ cây không bị úng nước khi tưới."
            },
            {
              type: "quiz_visual",
              prompt: "Trong bộ lắp ghép mô hình kĩ thuật lớp 4, dụng cụ nào dùng để vặn chặt hoặc tháo rời ốc và vít?",
              options: ["Kéo cắt giấy", "Cờ-lê và tua-vít", "Thước kẻ nhựa", "Bút chì màu"],
              answer: 1,
              explain: "Cờ-lê dùng giữ đai ốc, tua-vít dùng vặn vít giúp các chi tiết thanh thẳng, tấm nhỏ liên kết chắc chắn."
            },
            {
              type: "quiz_visual",
              prompt: "Tại sao đáy chậu trồng cây cảnh cần phải có lỗ thoát nước?",
              options: [
                "Để rễ cây không bị ngập úng thối rễ khi tưới nhiều nước",
                "Để đất chảy hết ra ngoài",
                "Cho chậu nhẹ đi khi bê",
                "Để côn trùng chui vào"
              ],
              answer: 0,
              explain: "Lỗ thoát nước giúp nước dư chảy ra ngoài, giữ độ ẩm vừa phải và thoáng khí cho bộ rễ."
            }
          ]
        },
        {
          id: "g4_tin_hoc_cong_nghe_s4",
          stageNum: 4,
          title: "Thử thách Boss: Lập trình trực quan Scratch",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép nhóm khối lệnh trong Scratch với chức năng lập trình nhân vật:",
              pairs: [
                { left: "Chuyển động (Motion)", right: "Di chuyển 10 bước, xoay nhân vật" },
                { left: "Hiển thị (Looks)", right: "Nói 'Xin chào!', đổi trang phục" },
                { left: "Sự kiện (Events)", right: "Khi bấm vào lá cờ xanh" },
                { left: "Điều khiển (Control)", right: "Lặp lại 10 lần, đợi 1 giây" }
              ],
              explain: "Các khối lệnh Scratch lắp ghép như mảnh xếp hình giúp điều khiển nhân vật kể chuyện và làm trò chơi."
            },
            {
              type: "story_choice",
              prompt: "Giúp Gấu Trúc viết kịch bản cho chú Mèo đi vòng quanh hình vuông trong Scratch:",
              sceneEmoji: "🐱",
              character: "Gấu Trúc",
              story: "Để nhân vật đi hết một hình vuông có 4 cạnh bằng nhau (100 bước) và 4 góc vuông (90°), Gấu Trúc dùng vòng lặp 'Lặp lại 4 lần'. Bên trong vòng lặp đặt lệnh gì?",
              choices: [
                {
                  text: "Di chuyển 100 bước → Xoay phải 90 độ",
                  correct: true,
                  outcome: "Chuẩn lập trình viên nhí! Lặp 4 lần (đi 100 bước + rẽ 90°) sẽ vẽ khép kín đúng một hình vuông."
                },
                {
                  text: "Di chuyển 100 bước → Xoay phải 45 độ",
                  correct: false,
                  outcome: "Xoay 45° lặp 4 lần chỉ mới quay được nửa vòng tròn thôi!"
                },
                {
                  text: "Chỉ di chuyển 100 bước mà không xoay",
                  correct: false,
                  outcome: "Không xoay thì nhân vật sẽ đi thẳng một mạch 400 bước mất rồi!"
                }
              ],
              explain: "Hình vuông có 4 cạnh bằng nhau và 4 góc 90°, nên lặp lại 4 lần cụm lệnh (Di chuyển 100 bước + Xoay 90 độ)."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp trình tự khối lệnh để nhân vật chào rồi mới bước đi khi nhấn cờ xanh:",
              hint: "Sự kiện → Hiển thị → Chuyển động",
              tokens: ["Di chuyển 50 bước", "Khi bấm vào lá cờ xanh", "Nói 'Xin chào!' trong 2 giây"],
              answerOrder: ["Khi bấm vào lá cờ xanh", "Nói 'Xin chào!' trong 2 giây", "Di chuyển 50 bước"],
              joinWith: " → ",
              explain: "Chương trình luôn bắt đầu từ khối Sự kiện ('Khi bấm vào lá cờ xanh'), tiếp theo là các lệnh thực thi tuần tự."
            },
            {
              type: "quiz_visual",
              prompt: "Trong lập trình Scratch, khi đặt lệnh \"Đi tới 10 bước\" vào bên trong khối lệnh \"Lặp lại 10 lần\", điều gì sẽ xảy ra?",
              visual: {
                kind: "emoji_scene",
                emojis: "🔁🐱💻",
                caption: "Khối lệnh vòng lặp trong Scratch"
              },
              options: [
                "Nhân vật đứng yên một chỗ",
                "Nhân vật thực hiện bước đi tổng cộng 100 bước một cách gọn gàng",
                "Nhân vật biến mất khỏi sân khấu",
                "Chương trình báo lỗi vì lặp quá nhiều"
              ],
              answer: 1,
              explain: "Khối lệnh lặp giúp thực hiện tự động một hành động nhiều lần (10 × 10 = 100 bước) mà không cần ghép 10 khối giống hệt nhau."
            }
          ]
        }
      ]
    },
    {
      id: "dao_duc",
      name: "Đạo đức",
      icon: "ethics",
      color: "#F59E0B",
      mandatory: true,
      description: "Biết ơn người lao động, cảm thông sẻ chia, yêu lao động, tôn trọng tài sản người khác, bảo vệ của công và quyền trẻ em.",
      stages: [
        {
          id: "g4_dao_duc_s1",
          stageNum: 1,
          title: "Biết ơn người lao động & Cảm thông sẻ chia",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "story_choice",
              prompt: "Thể hiện lòng biết ơn với bác lao công vệ sinh môi trường:",
              sceneEmoji: "🧹",
              character: "Gấu Trúc",
              story: "Trời nắng gắt, bác lao công đang quét sạch lá rụng và rác trên con phố trước cổng trường.",
              choices: [
                {
                  text: "Bỏ rác đúng vào thùng để bác đỡ vất vả, lễ phép chào bác và mời bác cốc nước mát nếu có thể",
                  correct: true,
                  outcome: "Hành động đẹp và đầy lòng biết ơn! Nghề lao động nào cũng đáng trân trọng."
                },
                {
                  text: "Cứ vứt vỏ bánh xuống đất vì đằng nào bác cũng quét",
                  correct: false,
                  outcome: "Làm vậy là thiếu tôn trọng công sức lao động của bác."
                },
                {
                  text: "Chê nghề quét rác bẩn thỉu",
                  correct: false,
                  outcome: "Nhờ các bác lao công mà đường phố mới xanh sạch đẹp; mọi nghề lương thiện đều cao quý."
                }
              ],
              explain: "Biết ơn người lao động thể hiện qua thái độ tôn trọng, không phân biệt nghề nghiệp và giữ gìn thành quả lao động."
            },
            {
              type: "quiz_visual",
              prompt: "Khi biết gia đình bạn cùng lớp bị ảnh hưởng bởi bão lũ, việc làm nào thể hiện sự cảm thông và giúp đỡ thiết thực?",
              visual: { kind: "emoji_scene", emojis: "🤝❤️📦", caption: "Tương thân tương ái" },
              options: [
                "Chế giễu sách vở bị ướt của bạn",
                "Quyên góp sách vở, quần áo sạch và viết thư động viên bạn",
                "Thờ ơ coi như không liên quan",
                "Kể chuyện buồn của bạn để cười đùa"
              ],
              answer: 1,
              explain: "Cảm thông là biết đặt mình vào hoàn cảnh của người khác để sẻ chia và giúp đỡ bằng hành động chân thành."
            },
            {
              type: "word_builder",
              prompt: "Ghép thành câu tục ngữ nhắc nhở lòng biết ơn người lao động:",
              hint: "Hưởng thành quả luôn nhớ công người làm ra",
              tokens: ["trồng cây", "nhớ kẻ", "Ăn quả"],
              answerOrder: ["Ăn quả", "nhớ kẻ", "trồng cây"],
              joinWith: " ",
              explain: "'Ăn quả nhớ kẻ trồng cây' dạy ta luôn ghi nhớ công ơn của những người đã tạo ra thành quả cho mình hưởng thụ."
            }
          ]
        },
        {
          id: "g4_dao_duc_s2",
          stageNum: 2,
          title: "Yêu lao động & Tôn trọng tài sản người khác",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại hành vi Tôn trọng tài sản của người khác và Hành vi vi phạm:",
              baskets: [
                { id: "a", label: "Tôn trọng tài sản", color: "#10B981", emoji: "🔐" },
                { id: "b", label: "Thiếu tôn trọng", color: "#EF4444", emoji: "🚫" }
              ],
              items: [
                { text: "Hỏi mượn trước khi dùng bút của bạn", bucket: "a" },
                { text: "Nhặt được đồ đánh rơi trả lại người mất", bucket: "a" },
                { text: "Tự ý lục cặp sách của bạn khi bạn vắng mặt", bucket: "b" },
                { text: "Làm hỏng đồ mượn rồi giấu đi không trả", bucket: "b" }
              ],
              explain: "Không tự ý lấy, sử dụng hoặc xem đồ dùng riêng tư của người khác khi chưa được đồng ý."
            },
            {
              type: "quiz_visual",
              prompt: "Trong buổi lao động dọn vệ sinh sân trường, thái độ nào là đúng?",
              options: [
                "Trốn vào nhà vệ sinh đợi các bạn làm xong",
                "Vui vẻ nhận việc vừa sức và làm đến nơi đến chốn cùng các bạn",
                "Cầm chổi múa nghịch làm bụi bay mù mịt",
                "Đùn đẩy hết việc nặng cho một bạn"
              ],
              answer: 1,
              explain: "Yêu lao động là tích cực tham gia công việc chung của lớp, gia đình với tinh thần tự giác và vui vẻ."
            },
            {
              type: "story_choice",
              prompt: "Ứng xử khi nhặt được của rơi:",
              sceneEmoji: "💳",
              character: "Gấu Trúc",
              story: "Trên đường đi học về, Gấu Trúc nhặt được một chiếc ví nhỏ có thẻ học sinh và một ít tiền.",
              choices: [
                {
                  text: "Nhờ bố mẹ hoặc thầy cô liên hệ trả lại tận tay người đánh mất",
                  correct: true,
                  outcome: "Thật trung thực! 'Nhặt được của rơi trả người đánh mất' là đức tính vô cùng đáng quý."
                },
                {
                  text: "Giữ lấy tiền tiêu xài còn thẻ thì vứt đi",
                  correct: false,
                  outcome: "Đó là hành vi chiếm giữ tài sản của người khác, không trung thực."
                },
                {
                  text: "Đưa cho bạn thân giấu hộ",
                  correct: false,
                  outcome: "Người đánh mất đang rất lo lắng tìm lại giấy tờ và tiền của mình."
                }
              ],
              explain: "Trung thực với tài sản của người khác mang lại niềm vui và sự tin cậy trong cộng đồng."
            }
          ]
        },
        {
          id: "g4_dao_duc_s3",
          stageNum: 3,
          title: "Bảo vệ của công & Tình bạn đẹp",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Hành động nào sau đây thể hiện ý thức bảo vệ tài sản công cộng?",
              visual: { kind: "emoji_scene", emojis: "🏫🪑🌳", caption: "Tài sản chung của tập thể" },
              options: [
                "Viết vẽ bậy lên mặt bàn học của lớp",
                "Không đá bóng vào cửa kính phòng học và giữ gìn ghế đá công viên",
                "Đạp gãy cành cây trong vườn hoa công cộng",
                "Giật mạnh tay nắm cửa làm hỏng khóa"
              ],
              answer: 1,
              explain: "Của công là tài sản phục vụ lợi ích chung của mọi người nên mỗi cá nhân đều có trách nhiệm giữ gìn."
            },
            {
              type: "drag_match",
              prompt: "Ghép phẩm chất của tình bạn đẹp với biểu hiện cụ thể:",
              pairs: [
                { left: "Chân thành, tin cậy", right: "Giữ bí mật riêng tư và không nói xấu sau lưng bạn" },
                { left: "Giúp nhau tiến bộ", right: "Hướng dẫn bạn bài khó chứ không làm hộ bài" },
                { left: "Bao dung, lắng nghe", right: "Biết tha thứ khi bạn nhận lỗi và sửa sai" }
              ],
              explain: "Tình bạn đẹp giúp chúng ta vui vẻ, tự tin và cùng nhau tiến bộ trong học tập, cuộc sống."
            },
            {
              type: "quiz_visual",
              prompt: "Khi thấy bạn thân chuẩn bị làm một việc sai (như trốn học đi chơi điện tử), em nên làm gì?",
              options: [
                "Đi theo bạn cho vui để giữ tình bạn",
                "Khuyên ngăn chân thành để bạn không mắc lỗi và cùng vào lớp học",
                "Mặc kệ bạn tự chịu",
                "Hùa theo cổ vũ bạn"
              ],
              answer: 1,
              explain: "Người bạn tốt là người dám thẳng thắn khuyên ngăn khi bạn sắp làm điều sai trái."
            }
          ]
        },
        {
          id: "g4_dao_duc_s4",
          stageNum: 4,
          title: "Thử thách Boss: Quý trọng đồng tiền & Quyền trẻ em",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại các quyền và bổn phận của trẻ em Việt Nam:",
              baskets: [
                { id: "a", label: "Quyền của trẻ em", color: "#3B82F6", emoji: "🕊️" },
                { id: "b", label: "Bổn phận của trẻ em", color: "#F59E0B", emoji: "🎒" }
              ],
              items: [
                { text: "Được học tập, vui chơi và chăm sóc sức khỏe", bucket: "a" },
                { text: "Được bảo vệ khỏi bạo lực và xâm hại", bucket: "a" },
                { text: "Kính trọng ông bà, cha mẹ, thầy cô", bucket: "b" },
                { text: "Chăm chỉ học tập và rèn luyện thân thể", bucket: "b" }
              ],
              explain: "Bên cạnh các quyền được pháp luật bảo vệ, trẻ em cũng có bổn phận đối với gia đình, nhà trường và xã hội."
            },
            {
              type: "quiz_visual",
              prompt: "Vì sao chúng ta cần quý trọng tiền và chi tiêu tiết kiệm?",
              options: [
                "Vì tiền do công sức lao động vất vả của bố mẹ và mọi người tạo ra",
                "Để khoe khoang mình có nhiều tiền",
                "Để không bao giờ giúp đỡ ai",
                "Tiền tự sinh ra trên cây nên không cần tiết kiệm"
              ],
              answer: 0,
              explain: "Đồng tiền gắn liền với mồ hôi công sức lao động; biết tiết kiệm giúp tránh lãng phí và có quỹ dự phòng."
            },
            {
              type: "story_choice",
              prompt: "Hoàn thành bài kiểm tra đạo đức về quyền bày tỏ ý kiến:",
              sceneEmoji: "🗣️",
              character: "Gấu Trúc",
              story: "Lớp học đang họp bàn kế hoạch tổ chức Ngày hội đọc sách. Gấu Trúc có một ý tưởng rất hay nhưng hơi rụt rè.",
              choices: [
                {
                  text: "Giơ tay xin phép phát biểu ý kiến lễ phép, tự tin trước tập thể lớp",
                  correct: true,
                  outcome: "Tuyệt vời! Trẻ em có quyền được bày tỏ ý kiến về các vấn đề liên quan đến mình."
                },
                {
                  text: "Ngồi im không nói gì rồi lát về chê kế hoạch của lớp",
                  correct: false,
                  outcome: "Hãy đóng góp ý kiến xây dựng ngay trong cuộc họp để ý tưởng hay được lắng nghe!"
                },
                {
                  text: "Nói leo ngắt lời khi bạn khác đang phát biểu",
                  correct: false,
                  outcome: "Cần lắng nghe bạn nói xong rồi giơ tay phát biểu mới đúng phép lịch sự."
                }
              ],
              explain: "Trẻ em có quyền tham gia và bày tỏ ý kiến một cách tôn trọng, văn minh."
            }
          ]
        }
      ]
    },
    {
      id: "nghe_thuat",
      name: "Nghệ thuật (Âm nhạc & Mĩ thuật)",
      icon: "art",
      color: "#EC4899",
      mandatory: true,
      description: "Nhịp 2/4 và 3/4, đọc nhạc bàn tay, dân ca các vùng miền, hòa sắc tương phản, tạo hình khối nổi và sản phẩm thủ công.",
      stages: [
        {
          id: "g4_nghe_thuat_s1",
          stageNum: 1,
          title: "Nhịp điệu & Đọc nhạc bàn tay",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Quan sát dãy nốt nhạc. Nốt nào đứng cao nhất trong các nốt sau?",
              visual: { kind: "music_notes", notes: ["Đô", "Mi", "Son", "La", "Đố"] },
              options: ["Mi", "Son", "La", "Đố (Đô cao)"],
              answer: 3,
              explain: "Trong dãy đi lên Đô – Mi – Son – La – Đố, nốt Đố (Đô ở quãng tám trên) có cao độ cao nhất."
            },
            {
              type: "drag_match",
              prompt: "Ghép số chỉ nhịp với tính chất phách mạnh – nhẹ tương ứng:",
              pairs: [
                { left: "Nhịp 2/4", right: "Mỗi ô nhịp có 2 phách (1 mạnh, 1 nhẹ)" },
                { left: "Nhịp 3/4", right: "Mỗi ô nhịp có 3 phách (1 mạnh, 2 nhẹ)" },
                { left: "Nhịp 4/4", right: "Mỗi ô nhịp có 4 phách (mạnh – nhẹ – mạnh vừa – nhẹ)" }
              ],
              explain: "Nhịp 2/4 thường dùng cho hành khúc vui tươi; nhịp 3/4 mềm mại, uyển chuyển như điệu valse."
            },
            {
              type: "quiz_visual",
              prompt: "Dấu lặng đen trong bản nhạc có ý nghĩa gì?",
              options: [
                "Hát thật to ở chỗ đó",
                "Nghỉ ngắt âm thanh trong khoảng thời gian bằng 1 phách (bằng nốt đen)",
                "Quay lại hát từ đầu bài",
                "Tăng tốc độ nhanh gấp đôi"
              ],
              answer: 1,
              explain: "Dấu lặng đen báo hiệu người hát hoặc chơi nhạc cụ tạm ngừng âm thanh đúng 1 phách."
            }
          ]
        },
        {
          id: "g4_nghe_thuat_s2",
          stageNum: 2,
          title: "Hòa sắc tương phản & Tranh tĩnh vật",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Khi đặt màu Đỏ cạnh màu Xanh lục hoặc Vàng cạnh màu Tím, ta tạo được hiệu ứng gì trong hội họa?",
              visual: { kind: "color_mix", c1: "#EF4444", c2: "#10B981", label1: "Đỏ", label2: "Xanh lục" },
              options: [
                "Cặp màu tương phản (bổ túc) làm hình ảnh nổi bật mạnh mẽ",
                "Màu sắc bị mờ nhạt đi",
                "Cả hai biến thành màu trắng",
                "Không nhìn thấy sự khác biệt"
              ],
              answer: 0,
              explain: "Các cặp màu bổ túc (Đỏ – Xanh lục, Vàng – Tím, Lam – Cam) đặt cạnh nhau tạo độ tương phản thị giác rất nổi bật."
            },
            {
              type: "quiz_visual",
              prompt: "Tranh tĩnh vật thường vẽ những đối tượng nào?",
              visual: { kind: "emoji_scene", emojis: "🏺🍎🍋", caption: "Bố cục tĩnh vật" },
              options: [
                "Cảnh đoàn tàu đang lao nhanh",
                "Lọ hoa, ấm chén, hoa quả được sắp xếp tĩnh tại",
                "Cảnh bóng đá trên sân cỏ",
                "Cảnh máy bay trên bầu trời"
              ],
              answer: 1,
              explain: "Tranh tĩnh vật miêu tả các đồ vật, hoa quả đặt ở trạng thái đứng yên có bố cục ánh sáng hài hòa."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại kỹ thuật tạo hình vào Tranh vẽ 2D hoặc Tạo hình 3D (khối nổi):",
              baskets: [
                { id: "a", label: "Tranh vẽ phẳng 2D", color: "#EC4899", emoji: "🖌️" },
                { id: "b", label: "Tạo hình khối 3D", color: "#8B5CF6", emoji: "🗿" }
              ],
              items: [
                { text: "Vẽ màu nước trên giấy A4", bucket: "a" },
                { text: "Vẽ sáp dầu phong cảnh", bucket: "a" },
                { text: "Nặn tượng con vật bằng đất sét", bucket: "b" },
                { text: "Gấp giấy tạo hình khối đa diện", bucket: "b" }
              ],
              explain: "Tranh vẽ có chiều dài và chiều rộng (2D); nặn đất sét và gấp khối có thêm chiều dày/sâu tạo hình khối 3D."
            }
          ]
        },
        {
          id: "g4_nghe_thuat_s3",
          stageNum: 3,
          title: "Dân ca vùng miền & Trang phục lễ hội",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép làn điệu dân ca nổi tiếng với vùng miền quê hương:",
              pairs: [
                { left: "Dân ca Quan họ Bắc Ninh", right: "Vùng đồng bằng Bắc Bộ" },
                { left: "Dân ca Ví, Giặm Nghệ Tĩnh", right: "Vùng Bắc Trung Bộ" },
                { left: "Đờn ca tài tử & Lý Cái Mơn", right: "Vùng Nam Bộ" }
              ],
              explain: "Dân ca là di sản văn hóa tinh thần quý báu được truyền từ đời này sang đời khác ở mỗi vùng miền."
            },
            {
              type: "quiz_visual",
              prompt: "Khi biểu diễn hát dân ca kết hợp gõ đệm theo phách, mục đích của việc gõ đệm là gì?",
              options: [
                "Gây ồn ào át hết tiếng hát",
                "Giữ vững nhịp điệu đều đặn và tăng sức hấp dẫn cho bài hát",
                "Thay thế hoàn toàn lời ca",
                "Làm bạn bên cạnh quên lời"
              ],
              answer: 1,
              explain: "Gõ đệm theo nhịp, phách hoặc tiết tấu lời ca giúp người hát giữ đúng tốc độ và cảm nhận sâu hơn giai điệu."
            },
            {
              type: "quiz_visual",
              prompt: "Họa tiết thổ cẩm của đồng bào dân tộc miền núi thường có đặc điểm gì nổi bật?",
              options: [
                "Các hình khối kỉ hà (thoi, tam giác, đường zích zắc) đối xứng và màu sắc rực rỡ",
                "Chỉ toàn một màu xám xịt",
                "Không có họa tiết nào",
                "Vẽ các chữ số toán học"
              ],
              answer: 0,
              explain: "Vải thổ cẩm được dệt công phu với các họa tiết hình học đối xứng và gam màu tươi sáng lấy cảm hứng từ thiên nhiên."
            }
          ]
        },
        {
          id: "g4_nghe_thuat_s4",
          stageNum: 4,
          title: "Thử thách Boss: Đạo diễn & Nghệ sĩ sáng tạo",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "story_choice",
              prompt: "Thiết kế mô hình chiếc đèn lồng Trung thu an toàn từ vật liệu thân thiện:",
              sceneEmoji: "🏮",
              character: "Gấu Trúc",
              story: "Gấu Trúc làm đèn lồng cá chép tham gia hội chợ trường lớp 4 và muốn chọn nguồn sáng bên trong cho thật an toàn.",
              choices: [
                {
                  text: "Dùng đèn LED chạy pin nhỏ gắn chắc bên trong khung giấy bìa",
                  correct: true,
                  outcome: "Rất thông minh và an toàn! Đèn LED pin tỏa sáng đẹp mà không gây cháy giấy."
                },
                {
                  text: "Đốt nến to đặt sát thành giấy mỏng dễ bắt lửa",
                  correct: false,
                  outcome: "Nguy hiểm cháy nổ lắm! Giấy gặp ngọn lửa trần rất dễ bùng cháy."
                },
                {
                  text: "Cắm dây điện hở trực tiếp từ ổ cắm tường mang đi rước đèn",
                  correct: false,
                  outcome: "Không thể mang dây điện lưới đi ngoài sân trường và cực kỳ nguy hiểm!"
                }
              ],
              explain: "Sử dụng đèn LED chạy pin trong sản phẩm tạo hình vừa bền đẹp, tiết kiệm vừa phòng tránh nguy cơ hỏa hoạn."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các bước tạo sản phẩm in hình từ lá cây:",
              hint: "Chọn lá → Quét màu → In lên giấy → Hoàn thiện",
              tokens: ["Úp mặt lá có màu ấn đều lên giấy", "Phết màu lên mặt gân lá", "Chọn lá cây có gân nổi rõ", "Nhấc lá ra và trang trí thêm"],
              answerOrder: ["Chọn lá cây có gân nổi rõ", "Phết màu lên mặt gân lá", "Úp mặt lá có màu ấn đều lên giấy", "Nhấc lá ra và trang trí thêm"],
              joinWith: " → ",
              explain: "In gân lá là kĩ thuật tạo hình thú vị giúp khai thác đường nét tự nhiên của thực vật."
            },
            {
              type: "quiz_visual",
              prompt: "Khi pha màu Đỏ với màu Xanh lam, ta tạo được màu thứ cấp nào?",
              visual: { kind: "color_mix", c1: "#EF4444", c2: "#3B82F6", label1: "Đỏ", label2: "Xanh lam" },
              options: ["Màu Xanh lục", "Màu Cam", "Màu Tím", "Màu Vàng"],
              answer: 2,
              explain: "Đỏ + Xanh lam = Màu Tím."
            }
          ]
        }
      ]
    },
    {
      id: "the_chat",
      name: "Giáo dục thể chất",
      icon: "pe",
      color: "#14B8A6",
      mandatory: true,
      description: "Biến đổi đội hình vòng tròn, chạy cự ly ngắn 60m, bật xa, bài tập nhịp điệu với dụng cụ, đá cầu/bóng đá và phòng tránh chấn thương.",
      stages: [
        {
          id: "g4_the_chat_s1",
          stageNum: 1,
          title: "Đội hình vòng tròn & Chạy cự ly ngắn",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Khi thực hiện tư thế 'Xuất phát cao' trong chạy cự ly ngắn, trọng tâm cơ thể dồn vào đâu khi nghe hiệu lệnh 'Sẵn sàng'?",
              visual: { kind: "emoji_scene", emojis: "🏃💨⏱️", caption: "Xuất phát chạy ngắn" },
              options: [
                "Ngồi hẳn xuống đất",
                "Hơi ngả thân người về trước, trọng tâm dồn vào chân trước",
                "Ngửa người hẳn ra phía sau",
                "Đứng hai chân khép kín"
              ],
              answer: 1,
              explain: "Hơi ngả người về trước và dồn trọng tâm lên chân trước giúp tạo lực đạp bật vọt nhanh ngay khi có tiếng còi."
            },
            {
              type: "drag_match",
              prompt: "Ghép giai đoạn của chạy cự ly ngắn 60m với kỹ thuật đúng:",
              pairs: [
                { left: "Xuất phát", right: "Phản xạ nhanh ngay khi nghe hiệu lệnh, đạp mạnh chân sau" },
                { left: "Chạy lao và chạy giữa quãng", right: "Đánh tay nhịp nhàng, bước chạy đều và mắt nhìn thẳng" },
                { left: "Về đích", right: "Duy trì tốc độ vượt qua vạch đích rồi giảm dần từ từ" }
              ],
              explain: "Không dừng đột ngột ngay tại vạch đích mà chạy quá vạch vài bước rồi đi bộ thả lỏng."
            },
            {
              type: "quiz_visual",
              prompt: "Từ đội hình hàng ngang chuyển thành vòng tròn để chơi trò chơi tập thể, các bạn cần nắm tay hay giữ khoảng cách thế nào?",
              options: [
                "Chen chúc xô đẩy nhau vào tâm",
                "Di chuyển theo vòng tròn đều, giãn cách đều nhau vừa đủ sải tay",
                "Chạy tán loạn mỗi bạn một góc",
                "Quay lưng vào nhau"
              ],
              answer: 1,
              explain: "Giãn cách đều và giữ vòng tròn cân đối giúp trò chơi vận động diễn ra an toàn, công bằng."
            }
          ]
        },
        {
          id: "g4_the_chat_s2",
          stageNum: 2,
          title: "Bật xa & Nhịp điệu với dụng cụ",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "word_builder",
              prompt: "Sắp xếp 4 pha kỹ thuật của động tác Bật xa tại chỗ:",
              hint: "Từ chuẩn bị → tạo đà → bay trên không → tiếp đất",
              tokens: ["Bật mạnh hai chân về trước", "Chụm chân khụy gối giảm chấn khi chạm đất", "Hai tay vung ra sau, chùng gối tạo đà", "Đứng hai chân rộng bằng vai sau vạch"],
              answerOrder: ["Đứng hai chân rộng bằng vai sau vạch", "Hai tay vung ra sau, chùng gối tạo đà", "Bật mạnh hai chân về trước", "Chụm chân khụy gối giảm chấn khi chạm đất"],
              joinWith: " → ",
              explain: "Khi tiếp đất bằng nửa trước bàn chân kết hợp chùng gối giúp bảo vệ khớp gối và cột sống không bị chấn động mạnh."
            },
            {
              type: "quiz_visual",
              prompt: "Bài tập thể dục nhịp điệu kết hợp với bóng hoặc gậy nhỏ đòi hỏi yếu tố nào nhất?",
              options: [
                "Làm càng nhanh càng tốt không cần theo nhạc",
                "Thực hiện đúng biên độ động tác, dẻo dai và khớp nhịp đếm/nhạc",
                "Ném bóng đi lung tung",
                "Cúi mặt nhìn xuống đất suốt bài"
              ],
              answer: 1,
              explain: "Thể dục nhịp điệu kết hợp giữa vận động cơ bắp đều đặn và cảm thụ nhịp điệu."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các bài tập theo tố chất thể lực chính mà chúng phát triển:",
              baskets: [
                { id: "a", label: "Phát triển Sức nhanh & Bật", color: "#14B8A6", emoji: "⚡" },
                { id: "b", label: "Phát triển Sự khéo léo & Thăng bằng", color: "#3B82F6", emoji: "🤸" }
              ],
              items: [
                { text: "Chạy tốc độ 30m – 60m", bucket: "a" },
                { text: "Bật cóc, bật nhảy qua vạch", bucket: "a" },
                { text: "Đi trên vạch kẻ thẳng giữ thăng bằng", bucket: "b" },
                { text: "Tung và bắt bóng bằng hai tay xoay người", bucket: "b" }
              ],
              explain: "Phát triển đồng đều sức nhanh, sức bền, sức mạnh và sự khéo léo giúp cơ thể khỏe mạnh toàn diện."
            }
          ]
        },
        {
          id: "g4_the_chat_s3",
          stageNum: 3,
          title: "Thể thao tự chọn: Bóng đá & Đá cầu",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Trong bóng đá, kỹ thuật chuyền bóng ngắn chính xác nhất cho đồng đội ở cự ly gần thường dùng phần nào của bàn chân?",
              visual: { kind: "emoji_scene", emojis: "⚽👟🎯", caption: "Kỹ thuật chuyền bóng" },
              options: [
                "Mũi giày nhọn",
                "Lòng bàn chân (mặt trong bàn chân)",
                "Gót chân",
                "Đầu gối"
              ],
              answer: 1,
              explain: "Lòng bàn chân có diện tích tiếp xúc phẳng và rộng, giúp kiểm soát hướng bóng chuyền chuẩn xác nhất."
            },
            {
              type: "quiz_visual",
              prompt: "Khi thực hiện tâng cầu bằng mu bàn chân, vị trí tiếp xúc cầu chuẩn nằm ở đâu?",
              options: [
                "Phần mu bàn chân (nơi buộc dây giày)",
                "Bắp chân",
                "Đầu ngón chân cái",
                "Lòng bàn tay"
              ],
              answer: 0,
              explain: "Tâng cầu bằng mu bàn chân (mũi bàn chân hơi cong lên vừa phải) giúp cầu nảy thẳng đứng và dễ kiểm soát."
            },
            {
              type: "story_choice",
              prompt: "Thực hành tinh thần thể thao cao thượng:",
              sceneEmoji: "⚽",
              character: "Gấu Trúc",
              story: "Trong trận giao hữu bóng đá giữa hai lớp, Gấu Trúc vô tình đá bóng chạm nhẹ vào chân bạn đội bạn khiến bạn ngã.",
              choices: [
                {
                  text: "Dừng bóng lại, chạy tới hỏi thăm và đưa tay đỡ bạn đứng dậy",
                  correct: true,
                  outcome: "Tuyệt vời! Tinh thần Fair-play luôn được cả hai đội và khán giả vỗ tay khen ngợi."
                },
                {
                  text: "Cười chê bạn yếu quá mới chạm đã ngã",
                  correct: false,
                  outcome: "Không nên chế giễu khi bạn bị ngã trên sân."
                },
                {
                  text: "Cãi trọng tài là mình không hề chạm vào ai",
                  correct: false,
                  outcome: "Trung thực và tôn trọng quyết định của trọng tài là điều cần thiết trong thể thao."
                }
              ],
              explain: "Thể thao không chỉ là thắng thua mà còn là dịp rèn luyện nhân cách trung thực, nhân ái."
            }
          ]
        },
        {
          id: "g4_the_chat_s4",
          stageNum: 4,
          title: "Thử thách Boss: Phòng tránh chấn thương & Rèn thể lực",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "story_choice",
              prompt: "Xử lý khi tập luyện ngoài trời nắng nóng:",
              sceneEmoji: "☀️",
              character: "Gấu Trúc",
              story: "Trưa nắng gay gắt, một bạn trong lớp có dấu hiệu chóng mặt, mặt đỏ bừng và mệt lả khi đang đứng ngoài sân.",
              choices: [
                {
                  text: "Nhanh chóng đưa bạn vào bóng râm thoáng mát, nới lỏng cổ áo, lau mát và báo thầy cô/nhân viên y tế",
                  correct: true,
                  outcome: "Chuẩn xác! Đó là dấu hiệu say nắng, cần hạ nhiệt an toàn và có hỗ trợ y tế kịp thời."
                },
                {
                  text: "Để bạn đứng tiếp dưới nắng cho quen",
                  correct: false,
                  outcome: "Nguy hiểm quá! Say nắng có thể khiến bạn ngất xỉu nếu không đưa vào chỗ mát ngay."
                },
                {
                  text: "Đắp thêm chăn dày lên người bạn",
                  correct: false,
                  outcome: "Khi bị say nắng cơ thể đang quá nóng, cần làm mát chứ không ủ ấm."
                }
              ],
              explain: "Tránh vận động cường độ cao giữa trưa nắng gắt, đội mũ và uống đủ nước khi hoạt động ngoài trời."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại thói quen Dinh dưỡng và Vận động lành mạnh cho học sinh lớp 4:",
              baskets: [
                { id: "a", label: "Giúp cơ thể khỏe mạnh", color: "#14B8A6", emoji: "💪" },
                { id: "b", label: "Gây hại sức khỏe", color: "#EF4444", emoji: "🛋️" }
              ],
              items: [
                { text: "Vận động thể thao ít nhất 60 phút mỗi ngày", bucket: "a" },
                { text: "Ngủ đủ giấc và ăn sáng đầy đủ trước khi đi học", bucket: "a" },
                { text: "Ngồi xem điện thoại 5 tiếng liền không đứng dậy", bucket: "b" },
                { text: "Vừa ăn no xong đã chạy nhảy mạnh ngay lập tức", bucket: "b" }
              ],
              explain: "Sau khi ăn no cần nghỉ ngơi ít nhất 30–60 phút mới vận động mạnh để tránh đau dạ dày."
            },
            {
              type: "quiz_visual",
              prompt: "Mỗi buổi sáng thức dậy, việc dành 10–15 phút tập thể dục buổi sáng mang lại lợi ích gì?",
              options: [
                "Làm cơ thể mệt mỏi cả ngày",
                "Giúp tỉnh táo, lưu thông khí huyết và tăng tinh thần học tập",
                "Làm giảm trí nhớ",
                "Không có tác dụng gì"
              ],
              answer: 1,
              explain: "Tập thể dục buổi sáng đều đặn giúp đánh thức cơ bắp, tăng năng lượng tích cực cho cả ngày học tập."
            }
          ]
        }
      ]
    },
    {
      id: "hdtn",
      name: "Hoạt động trải nghiệm",
      icon: "exp",
      color: "#8B5CF6",
      mandatory: true,
      description: "Kiểm soát cảm xúc, phòng tránh xâm hại, an toàn mạng xã hội, giao thông đường thủy, hoạt động thiện nguyện và quản lý chi tiêu.",
      stages: [
        {
          id: "g4_hdtn_s1",
          stageNum: 1,
          title: "Khám phá bản thân & Kiểm soát cảm xúc",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "story_choice",
              prompt: "Kiểm soát cơn tức giận một cách lành mạnh:",
              sceneEmoji: "😤",
              character: "Gấu Trúc",
              story: "Em trai nhỏ ở nhà vô tình làm đổ cốc nước lên bức tranh Gấu Trúc vừa vẽ suốt một tiếng đồng hồ. Gấu Trúc đang rất bực tức.",
              choices: [
                {
                  text: "Hít thở thật sâu đếm từ 1 đến 10 để hạ hỏa, lau khô bàn rồi nhẹ nhàng nhắc em cẩn thận lần sau",
                  correct: true,
                  outcome: "Tuyệt vời! Làm chủ cảm xúc giúp Gấu Trúc không làm em sợ hãi và giải quyết sự việc êm đẹp."
                },
                {
                  text: "Hét thật to và ném đồ chơi của em xuống đất",
                  correct: false,
                  outcome: "Giận dữ đập phá đồ đạc khiến tình hình tệ hơn và làm em bé bị tổn thương."
                },
                {
                  text: "Đánh em một cái cho bõ tức",
                  correct: false,
                  outcome: "Tuyệt đối không dùng bạo lực với em nhỏ dù đang rất bực mình."
                }
              ],
              explain: "Quy tắc 10 giây: hít thở sâu, uống ngụm nước hoặc tạm rời đi chỗ khác giúp hạ nhiệt cơn giận trước khi hành động."
            },
            {
              type: "quiz_visual",
              prompt: "Việc ghi lại những ưu điểm, sở thích và mục tiêu học tập vào 'Sổ tay phát triển bản thân' giúp em điều gì?",
              options: [
                "Hiểu rõ điểm mạnh của mình để phát huy và lập kế hoạch rèn luyện rõ ràng",
                "Để so sánh chê bai các bạn khác",
                "Chỉ để cho đầy trang giấy",
                "Không có ích lợi gì"
              ],
              answer: 0,
              explain: "Hiểu bản thân giúp em tự tin hơn và biết cách học tập phù hợp với năng lực của mình."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các cách ứng phó với cảm xúc tiêu cực (buồn bã, lo lắng):",
              baskets: [
                { id: "a", label: "Cách tích cực, lành mạnh", color: "#8B5CF6", emoji: "🌈" },
                { id: "b", label: "Cách không tốt nên tránh", color: "#EF4444", emoji: "⛈️" }
              ],
              items: [
                { text: "Tâm sự với bố mẹ, thầy cô hoặc bạn thân", bucket: "a" },
                { text: "Vẽ tranh, nghe nhạc nhẹ hoặc chạy bộ", bucket: "a" },
                { text: "Nhốt mình trong phòng bỏ ăn cả ngày", bucket: "b" },
                { text: "Cáu gắt vô cớ với mọi người xung quanh", bucket: "b" }
              ],
              explain: "Chia sẻ với người đáng tin cậy và vận động nhẹ giúp giải tỏa căng thẳng rất hiệu quả."
            }
          ]
        },
        {
          id: "g4_hdtn_s2",
          stageNum: 2,
          title: "Phòng tránh xâm hại & An toàn giao thông",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Theo quy tắc 'Vùng đồ bơi' bảo vệ cơ thể, ai được phép chạm vào vùng nhạy cảm của trẻ em?",
              visual: { kind: "emoji_scene", emojis: "🛡️✋👧👦", caption: "Quy tắc an toàn cơ thể" },
              options: [
                "Bất kỳ người lớn nào quen biết",
                "Chỉ bố mẹ khi giúp vệ sinh lúc nhỏ, hoặc bác sĩ khi khám bệnh có sự có mặt và đồng ý của bố mẹ",
                "Người hàng xóm tặng kẹo",
                "Người lạ trên xe buýt"
              ],
              answer: 1,
              explain: "Cơ thể em là của em! Nếu bất kỳ ai có hành vi đụng chạm khiến em khó chịu hoặc yêu cầu giữ bí mật xấu, hãy nói 'Không!', bỏ đi và báo ngay người thân tin cậy hoặc tổng đài 111."
            },
            {
              type: "quiz_visual",
              prompt: "Khi đi thuyền, đò qua sông hoặc tham gia giao thông đường thủy, hành khách bắt buộc phải làm gì?",
              options: [
                "Đứng lên mũi thuyền chụp ảnh",
                "Mặc áo phao cứu sinh đúng quy cách và ngồi ổn định theo hướng dẫn",
                "Thò tay xuống nước nghịch khi thuyền đang chạy nhanh",
                "Nhảy qua lại giữa hai thuyền"
              ],
              answer: 1,
              explain: "Mặc áo phao đúng cách và cài chặt khóa là quy tắc sinh tồn bắt buộc khi đi phương tiện đường thủy."
            },
            {
              type: "story_choice",
              prompt: "An toàn trên không gian mạng dành cho học sinh lớp 4:",
              sceneEmoji: "💻",
              character: "Gấu Trúc",
              story: "Một tài khoản mạng xã hội lạ nhắn tin kết bạn, khen Gấu Trúc dễ thương và rủ chiều nay ra công viên vắng gặp mặt một mình.",
              choices: [
                {
                  text: "Tuyệt đối không gặp mặt, chụp lại tin nhắn làm bằng chứng rồi chặn và báo ngay cho bố mẹ",
                  correct: true,
                  outcome: "Rất bản lĩnh và an toàn! Không bao giờ gặp riêng người chỉ quen qua mạng."
                },
                {
                  text: "Đồng ý ra công viên gặp xem người đó là ai",
                  correct: false,
                  outcome: "Quá nguy hiểm! Kẻ xấu thường giả danh trên mạng để dụ dỗ trẻ em."
                },
                {
                  text: "Gửi ảnh thẻ học sinh và giờ tan học của mình cho người ta",
                  correct: false,
                  outcome: "Tuyệt đối không tiết lộ lịch trình sinh hoạt và trường lớp cho người lạ trên mạng."
                }
              ],
              explain: "Nguyên tắc 3 KHÔNG trên mạng: Không chia sẻ thông tin cá nhân – Không tin lời hứa tặng quà từ người lạ – Không tự ý gặp mặt ngoài đời."
            }
          ]
        },
        {
          id: "g4_hdtn_s3",
          stageNum: 3,
          title: "Thiện nguyện cộng đồng & Bảo vệ cảnh quan",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép hoạt động cộng đồng phù hợp với ý nghĩa nhân văn của hoạt động đó:",
              pairs: [
                { left: "Nuôi heo đất 'Vì bạn nghèo'", right: "Góp quỹ hỗ trợ bạn khó khăn có thêm sách vở, áo ấm" },
                { left: "Làm sạch công viên khu phố", right: "Gìn giữ cảnh quan xanh sạch đẹp cho cộng đồng" },
                { left: "Thăm hỏi gia đình thương binh, liệt sĩ", right: "Thể hiện đạo lý 'Uống nước nhớ nguồn'" }
              ],
              explain: "Những hoạt động cộng đồng vừa sức giúp học sinh biết sống sẻ chia và có trách nhiệm với xã hội."
            },
            {
              type: "quiz_visual",
              prompt: "Trong chuyến dã ngoại tham quan thắng cảnh thiên nhiên, hành động nào giúp bảo vệ cảnh quan?",
              options: [
                "Khắc tên lên vách đá và thân cây cổ thụ",
                "Mang theo túi thu gom toàn bộ rác thải của nhóm bỏ đúng nơi quy định",
                "Hái thật nhiều hoa rừng mang về nhà",
                "Ném chai nhựa xuống hồ nước"
              ],
              answer: 1,
              explain: "Nguyên tắc du lịch xanh: 'Không lấy gì ngoài những bức ảnh, không để lại gì ngoài những dấu chân'."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các bước lập kế hoạch một buổi quyên góp sách cũ cho thư viện vùng cao:",
              hint: "Từ lên ý tưởng đến tổng kết gửi quà",
              tokens: ["Phân loại và bọc sách cẩn thận", "Lên kế hoạch và thông báo tới các lớp", "Gửi sách đi và chia sẻ kết quả", "Tiếp nhận sách quyên góp từ các bạn"],
              answerOrder: ["Lên kế hoạch và thông báo tới các lớp", "Tiếp nhận sách quyên góp từ các bạn", "Phân loại và bọc sách cẩn thận", "Gửi sách đi và chia sẻ kết quả"],
              joinWith: " → ",
              explain: "Lập kế hoạch bài bản giúp hoạt động thiện nguyện diễn ra suôn sẻ và minh bạch."
            }
          ]
        },
        {
          id: "g4_hdtn_s4",
          stageNum: 4,
          title: "Thử thách Boss: Chi tiêu thông minh & Gắn kết gia đình",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân biệt giữa 'Thứ cần thiết' (Nhu cầu) và 'Thứ muốn mua thêm' (Mong muốn) khi đi mua sắm:",
              baskets: [
                { id: "a", label: "Cần thiết (Ưu tiên trước)", color: "#10B981", emoji: "🎒" },
                { id: "b", label: "Mong muốn (Cân nhắc sau)", color: "#F59E0B", emoji: "🧸" }
              ],
              items: [
                { text: "Vở viết và bút mực khi sắp hết", bucket: "a" },
                { text: "Áo ấm mùa đông khi trời trở rét", bucket: "a" },
                { text: "Mô hình đồ chơi siêu nhân phiên bản mới", bucket: "b" },
                { text: "Trà sữa và bánh kẹo đắt tiền mỗi ngày", bucket: "b" }
              ],
              explain: "Chi tiêu thông minh là ưu tiên những thứ thật sự cần thiết trước, tránh mua theo cảm hứng."
            },
            {
              type: "story_choice",
              prompt: "Xây dựng sự gắn kết yêu thương trong gia đình:",
              sceneEmoji: "👨‍👩‍👧‍👦",
              character: "Gấu Trúc",
              story: "Cuối tuần này bố mẹ đều đi làm cả tuần mệt mỏi, Gấu Trúc muốn tổ chức một hoạt động nhỏ gắn kết cả nhà mà không tốn kém.",
              choices: [
                {
                  text: "Cùng bố mẹ dọn nhà rồi tổ chức buổi tối đọc sách hoặc chơi cờ cá ngựa, trò chuyện vui vẻ",
                  correct: true,
                  outcome: "Ấm áp quá! Thời gian chất lượng bên nhau là món quà quý giá nhất đối với gia đình."
                },
                {
                  text: "Mỗi người ôm một chiếc điện thoại ngồi ở một góc riêng",
                  correct: false,
                  outcome: "Ôm điện thoại suốt tối sẽ làm các thành viên ít trò chuyện, xa cách nhau hơn."
                },
                {
                  text: "Đòi bố mẹ đưa đi mua sắm đồ chơi thật đắt tiền",
                  correct: false,
                  outcome: "Đòi hỏi mua sắm khiến bố mẹ thêm áp lực chi tiêu và mệt mỏi."
                }
              ],
              explain: "Những buổi sinh hoạt chung giản dị, cùng chia sẻ việc nhà và lắng nghe nhau giúp gia đình thêm hạnh phúc."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp thành thông điệp tổng kết Đảo Khoa Học Lớp 4:",
              hint: "Khẩu hiệu của nhà thám hiểm nhí lớp 4",
              tokens: ["tri thức", "chinh phục", "Tò mò", "khám phá,", "tương lai"],
              answerOrder: ["Tò mò", "khám phá,", "chinh phục", "tri thức", "tương lai"],
              joinWith: " ",
              explain: "Chúc mừng em đã hoàn thành xuất sắc toàn bộ thử thách Lớp 4! Hãy tiếp tục tò mò khám phá và chinh phục những chân trời tri thức mới!"
            }
          ]
        }
      ]
    }
  ]
};
