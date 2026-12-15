window.DAO_DATA = window.DAO_DATA || {};
window.DAO_DATA.grades = window.DAO_DATA.grades || {};

window.DAO_DATA.grades[2] = {
  id: 2,
  name: "Đảo Khám Phá — Lớp 2",
  shortName: "Lớp 2",
  mascot: "./assets/mascots/mascot_soc_lop2.jpg",
  mascotName: "Sóc Nâu",
  themeColor: "#F59E0B",
  bgSoft: "#FFFBEB",
  tagline: "Theo chân Sóc Nâu khám phá phép nhân chia, từ ngữ hay và thế giới muôn màu!",
  subjects: [
    {
      id: "toan",
      name: "Toán học",
      icon: "math",
      color: "#3B82F6",
      mandatory: true,
      stages: [
        {
          id: "g2_toan_s1",
          stageNum: 1,
          title: "Phép cộng trừ có nhớ trong phạm vi 100",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quick_math_play",
              prompt: "Sóc Nâu nhặt được 28 hạt dẻ vào buổi sáng và thêm 17 hạt dẻ vào buổi chiều. Hỏi Sóc Nâu có tất cả bao nhiêu hạt dẻ?",
              expression: "28 + 17 = ?",
              answer: "45",
              unit: "hạt dẻ",
              explain: "8 + 7 = 15 viết 5 nhớ 1; 2 + 1 thêm 1 bằng 4. Vậy 28 + 17 = 45 hạt dẻ!"
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các phép tính sau vào đúng giỏ: Phép cộng có nhớ hay Phép cộng không nhớ?",
              baskets: [
                { id: "a", label: "Cộng có nhớ", color: "#F59E0B", emoji: "⚡" },
                { id: "b", label: "Cộng không nhớ", color: "#10B981", emoji: "🌿" }
              ],
              items: [
                { text: "36 + 27", bucket: "a" },
                { text: "42 + 15", bucket: "b" },
                { text: "58 + 14", bucket: "a" },
                { text: "23 + 34", bucket: "b" }
              ],
              explain: "Khi tổng hai chữ số hàng đơn vị từ 10 trở lên (như 6+7=13, 8+4=12) là phép cộng có nhớ."
            },
            {
              type: "quick_math_play",
              prompt: "Thư viện lớp có 52 quyển truyện, các bạn đã mượn 18 quyển. Hỏi trên giá còn lại bao nhiêu quyển?",
              expression: "52 - 18 = ?",
              answer: "34",
              unit: "quyển",
              explain: "12 trừ 8 bằng 4 viết 4 nhớ 1; 1 thêm 1 bằng 2, 5 trừ 2 bằng 3. Kết quả là 34 quyển!"
            },
            {
              type: "drag_match",
              prompt: "Nối mỗi phép cộng, trừ có nhớ trong phạm vi 100 với kết quả đúng:",
              pairs: [
                {
                  left: "29 + 15",
                  right: "44"
                },
                {
                  left: "64 - 28",
                  right: "36"
                },
                {
                  left: "47 + 35",
                  right: "82"
                },
                {
                  left: "81 - 19",
                  right: "62"
                }
              ],
              explain: "Đặt tính thẳng cột hàng đơn vị và hàng chục, nhớ cộng hoặc trừ phần nhớ sang hàng chục."
            }
          ]
        },
        {
          id: "g2_toan_s2",
          stageNum: 2,
          title: "Đơn vị đo lường: cm, dm, m, kg, lít",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối các đơn vị đo với đại lượng đổi tương ứng thật chính xác:",
              pairs: [
                { left: "1 dm", right: "10 cm" },
                { left: "1 m", right: "100 cm" },
                { left: "1 km", right: "1000 m" },
                { left: "2 m", right: "20 dm" }
              ],
              explain: "Ghi nhớ bảng đổi đơn vị độ dài: 1m = 10dm = 100cm, 2m = 20dm và 1km = 1000m."
            },
            {
              type: "quick_math_play",
              prompt: "Can thứ nhất đựng 15 lít nước, can thứ hai đựng nhiều hơn can thứ nhất 8 lít nước. Hỏi can thứ hai đựng bao nhiêu lít nước?",
              expression: "15 + 8 = ?",
              answer: "23",
              unit: "lít",
              explain: "Nhiều hơn thì ta làm phép cộng: 15 + 8 = 23 lít nước!"
            },
            {
              type: "story_choice",
              prompt: "Mẹ đi chợ mua một quả dưa hấu nặng 3 kg và một túi cam nặng 2 kg. Làm thế nào để biết tổng cân nặng hai món?",
              sceneEmoji: "🍉",
              character: "Sóc Nâu",
              story: "Trên bàn bếp có quả dưa hấu 3 kg và túi cam 2 kg.",
              choices: [
                {
                  text: "Thực hiện phép cộng 3 kg + 2 kg = 5 kg",
                  correct: true,
                  outcome: "Chính xác! Tổng cân nặng là 5 ki-lô-gam (kg)."
                },
                {
                  text: "Thực hiện phép trừ 3 kg - 2 kg = 1 kg",
                  correct: false,
                  outcome: "Phép trừ dùng để tìm phần hơn kém, còn tính tổng cả hai phải dùng phép cộng!"
                },
                {
                  text: "Đổi sang đơn vị lít để cộng",
                  correct: false,
                  outcome: "Lít dùng đo chất lỏng (nước, sữa), còn cân nặng dùng ki-lô-gam (kg)."
                }
              ],
              explain: "Đơn vị đo khối lượng là ki-lô-gam (kg), còn đo sức chứa chất lỏng là lít (l)."
            },
            {
              type: "quick_math_play",
              prompt: "Bao gạo thứ nhất cân nặng 25 kg, bao gạo thứ hai cân nặng 17 kg. Hỏi cả hai bao gạo cân nặng tất cả bao nhiêu ki-lô-gam?",
              expression: "25 + 17 = ?",
              answer: "42",
              unit: "kg",
              explain: "Tổng cân nặng hai bao gạo là: 25 + 17 = 42 kg!"
            }
          ]
        },
        {
          id: "g2_toan_s3",
          stageNum: 3,
          title: "Bảng nhân chia 2 & 5 — Số đến 1000",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quick_math_play",
              prompt: "Mỗi đĩa có 5 chiếc bánh quy. Hỏi 6 đĩa như thế có tất cả bao nhiêu chiếc bánh quy?",
              expression: "5 x 6 = ?",
              answer: "30",
              unit: "chiếc bánh",
              explain: "Theo bảng nhân 5: 5 x 6 = 30 chiếc bánh quy thơm ngon!"
            },
            {
              type: "drag_match",
              prompt: "Nối các phép nhân, phép chia trong bảng 2 và 5 với kết quả đúng:",
              pairs: [
                { left: "2 x 8", right: "16" },
                { left: "14 : 2", right: "7" },
                { left: "5 x 9", right: "45" },
                { left: "40 : 5", right: "8" }
              ],
              explain: "Thuộc lòng bảng nhân chia 2 và 5 giúp em tính toán siêu tốc!"
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các số có ba chữ số sau đây: Số lớn hơn 500 hay Bé hơn 500?",
              baskets: [
                { id: "a", label: "Lớn hơn 500", color: "#3B82F6", emoji: "🚀" },
                { id: "b", label: "Bé hơn 500", color: "#F59E0B", emoji: "🎈" }
              ],
              items: [
                { text: "725", bucket: "a" },
                { text: "399", bucket: "b" },
                { text: "504", bucket: "a" },
                { text: "489", bucket: "b" }
              ],
              explain: "So sánh số có ba chữ số từ hàng trăm trước: 7 trăm > 5 trăm > 4 trăm > 3 trăm."
            },
            {
              type: "quiz_visual",
              prompt: "Số gồm 4 trăm, 0 chục và 7 đơn vị được viết như thế nào?",
              visual: {
                kind: "emoji_scene",
                emojis: "🔢🧮✨",
                caption: "Số có ba chữ số"
              },
              options: [
                "470",
                "407",
                "704",
                "4007"
              ],
              answer: 1,
              explain: "4 trăm viết chữ số 4 ở hàng trăm, 0 chục viết 0 ở hàng chục, 7 đơn vị viết 7 ở hàng đơn vị: số 407."
            }
          ]
        },
        {
          id: "g2_toan_s4",
          stageNum: 4,
          title: "Thử thách Boss: Giờ rưỡi, 15 phút & Tứ giác",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Quan sát đồng hồ: Kim ngắn qua số 9 một chút, kim dài chỉ đúng số 6. Đồng hồ chỉ mấy giờ?",
              visual: { kind: "clock", hour: 9, minute: 30 },
              options: ["9 giờ 15 phút", "9 giờ 30 phút (9 giờ rưỡi)", "6 giờ 45 phút", "10 giờ 30 phút"],
              answer: 1,
              explain: "Kim dài chỉ số 6 là 30 phút (rưỡi). Vậy đồng hồ đang chỉ 9 giờ 30 phút hay 9 giờ rưỡi!"
            },
            {
              type: "quiz_visual",
              prompt: "Kim ngắn chỉ số 4, kim dài chỉ số 3. Đồng hồ đang chỉ mấy giờ?",
              visual: { kind: "clock", hour: 4, minute: 15 },
              options: ["4 giờ 15 phút", "3 giờ 20 phút", "4 giờ 30 phút", "4 giờ đúng"],
              answer: 0,
              explain: "Kim dài chỉ số 3 tương ứng với 15 phút. Vậy lúc này là 4 giờ 15 phút."
            },
            {
              type: "quick_math_play",
              prompt: "Đường gấp khúc ABC gồm đoạn AB dài 14 cm và đoạn BC dài 26 cm. Tính độ dài đường gấp khúc ABC:",
              expression: "14 + 26 = ?",
              answer: "40",
              unit: "cm",
              explain: "Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng: 14 + 26 = 40 cm."
            },
            {
              type: "drag_match",
              prompt: "Nối mỗi hình phẳng với đặc điểm số cạnh tương ứng:",
              pairs: [
                {
                  left: "Hình tam giác",
                  right: "Có 3 cạnh"
                },
                {
                  left: "Hình tứ giác",
                  right: "Có 4 cạnh bất kỳ"
                },
                {
                  left: "Hình chữ nhật",
                  right: "Có 4 góc vuông và 2 cạnh dài bằng nhau"
                },
                {
                  left: "Hình tròn",
                  right: "Đường cong khép kín không có góc"
                }
              ],
              explain: "Nhận biết đúng số cạnh và góc giúp em phân biệt nhanh tam giác, tứ giác, hình chữ nhật và hình tròn."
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
      stages: [
        {
          id: "g2_tv_s1",
          stageNum: 1,
          title: "Từ chỉ sự vật, hoạt động, đặc điểm",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại các từ ngữ sau: Từ chỉ sự vật (cây, con, đồ vật) hay Từ chỉ hoạt động?",
              baskets: [
                { id: "a", label: "Từ chỉ sự vật", color: "#3B82F6", emoji: "🌳" },
                { id: "b", label: "Từ chỉ hoạt động", color: "#EF4444", emoji: "🏃" }
              ],
              items: [
                { text: "quyển sách, chú sóc", bucket: "a" },
                { text: "chạy nhảy, đọc bài", bucket: "b" },
                { text: "bàn học, bông hoa", bucket: "a" },
                { text: "tưới cây, viết chữ", bucket: "b" }
              ],
              explain: "Từ chỉ sự vật gọi tên người, vật, cây cối; từ chỉ hoạt động nêu việc làm của người hoặc vật."
            },
            {
              type: "drag_match",
              prompt: "Nối sự vật với từ chỉ đặc điểm miêu tả phù hợp nhất:",
              pairs: [
                { left: "Bầu trời mùa thu", right: "trong xanh" },
                { left: "Quả chanh tươi", right: "chua loét" },
                { left: "Chú thỏ bông", right: "trắng muốt, mềm mại" },
                { left: "Cây phượng già", right: "cao lớn, tỏa bóng mát" }
              ],
              explain: "Từ chỉ đặc điểm (màu sắc, hình dáng, tính chất) giúp câu văn sinh động hơn rất nhiều."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các từ thành câu kể hoạt động thật hay:",
              hint: "Nói về đàn chim vào buổi sáng.",
              tokens: ["trên", "hót", "Đàn chim", "cành cây.", "líu lo"],
              answerOrder: ["Đàn chim", "hót", "líu lo", "trên", "cành cây."],
              joinWith: " ",
              explain: "\"Đàn chim hót líu lo trên cành cây.\" — Câu văn vừa có từ chỉ sự vật, vừa có từ chỉ hoạt động."
            },
            {
              type: "quiz_visual",
              prompt: "Trong câu: \"Đàn chim én chao liệng trên bầu trời mùa xuân.\", từ nào là từ chỉ hoạt động?",
              visual: {
                kind: "emoji_scene",
                emojis: "🐦🌤️🌸",
                caption: "Từ chỉ hoạt động"
              },
              options: [
                "đàn chim",
                "chao liệng",
                "bầu trời",
                "mùa xuân"
              ],
              answer: 1,
              explain: "\"Chao liệng\" là từ chỉ hoạt động bay lượn của đàn chim én; các từ còn lại là từ chỉ sự vật."
            }
          ]
        },
        {
          id: "g2_tv_s2",
          stageNum: 2,
          title: "Chính tả chuẩn & Mở rộng vốn từ",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Chọn cặp từ viết ĐÚNG chính tả hoàn toàn:",
              visual: { kind: "emoji_scene", emojis: "🎋 🌊 ✍️", caption: "Luyện viết đúng tr/ch và s/x" },
              options: [
                "cây che, dòng xông",
                "cây tre, dòng sông",
                "cây tre, dòng xông",
                "cây che, dòng sông"
              ],
              answer: 1,
              explain: "\"Cây tre\" viết với âm \"tr\" và \"dòng sông\" viết với âm \"s\"."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các từ sau vào đúng nhóm từ ngữ chỉ tình cảm gia đình hay đồ dùng học tập:",
              baskets: [
                { id: "a", label: "Gia đình yêu thương", color: "#FF6B8B", emoji: "❤️" },
                { id: "b", label: "Đồ dùng học tập", color: "#0EA5E9", emoji: "📐" }
              ],
              items: [
                { text: "yêu quý, chăm sóc", bucket: "a" },
                { text: "compa, thước kẻ", bucket: "b" },
                { text: "hiếu thảo, kính trọng", bucket: "a" },
                { text: "bút mực, phấn bảng", bucket: "b" }
              ],
              explain: "Mở rộng vốn từ giúp em diễn đạt tình cảm với ông bà, bố mẹ thật sâu sắc."
            },
            {
              type: "word_builder",
              prompt: "Ghép thành câu thành ngữ quen thuộc nói về tình cảm anh chị em:",
              hint: "Anh em như chân với tay...",
              tokens: ["như", "thể", "tay", "Anh em", "chân."],
              answerOrder: ["Anh em", "như", "thể", "tay", "chân."],
              joinWith: " ",
              explain: "\"Anh em như thể tay chân\" khuyên anh chị em trong nhà phải luôn đoàn kết, gắn bó."
            },
            {
              type: "drag_match",
              prompt: "Nối các cặp từ trái nghĩa với nhau thật chính xác:",
              pairs: [
                {
                  left: "siêng năng",
                  right: "lười biếng"
                },
                {
                  left: "ngăn nắp",
                  right: "bừa bộn"
                },
                {
                  left: "dũng cảm",
                  right: "nhút nhát"
                },
                {
                  left: "thật thà",
                  right: "gian dối"
                }
              ],
              explain: "Từ trái nghĩa là những từ có nghĩa đối lập nhau hoàn toàn."
            }
          ]
        },
        {
          id: "g2_tv_s3",
          stageNum: 3,
          title: "Dấu câu & Các kiểu câu cơ bản",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối từng dấu câu với công dụng chính xác của nó:",
              pairs: [
                { left: "Dấu chấm (.)", right: "Kết thúc câu kể" },
                { left: "Dấu chấm hỏi (?)", right: "Kết thúc câu hỏi" },
                { left: "Dấu phẩy (,)", right: "Ngắt các ý liệt kê trong câu" },
                { left: "Dấu chấm than (!)", right: "Kết thúc câu bộc lộ cảm xúc" }
              ],
              explain: "Dùng đúng dấu chấm, dấu phẩy và dấu chấm hỏi giúp bài văn rõ ràng, mạch lạc."
            },
            {
              type: "quiz_visual",
              prompt: "Câu nào dưới đây dùng đúng dấu phẩy để ngăn cách các từ cùng chỉ đồ vật?",
              visual: { kind: "emoji_scene", emojis: "🎒 📘 ✏️", caption: "Dấu phẩy ngăn cách ý" },
              options: [
                "Trong cặp có sách vở, bút chì, và thước kẻ.",
                "Trong cặp có sách, vở, bút chì, thước kẻ.",
                "Trong cặp, có sách vở bút chì thước kẻ.",
                "Trong cặp có sách vở bút, chì thước kẻ."
              ],
              answer: 1,
              explain: "Dấu phẩy đặt giữa các sự vật được liệt kê: \"sách, vở, bút chì, thước kẻ.\""
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp thành câu theo mẫu \"Ai là gì?\" giới thiệu nghề nghiệp:",
              hint: "Giới thiệu cô giáo của em.",
              tokens: ["giáo", "Cô Hoa", "lớp em.", "chủ nhiệm", "là", "cô"],
              answerOrder: ["Cô Hoa", "là", "cô", "giáo", "chủ nhiệm", "lớp em."],
              joinWith: " ",
              explain: "\"Cô Hoa là cô giáo chủ nhiệm lớp em.\" thuộc mẫu câu Ai là gì? (có từ \"là\")."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các câu văn sau vào đúng nhóm mẫu câu: Ai là gì? hay Ai làm gì?",
              baskets: [
                {
                  id: "a",
                  label: "Mẫu câu Ai là gì?",
                  color: "#8B5CF6",
                  emoji: "🏷️"
                },
                {
                  id: "b",
                  label: "Mẫu câu Ai làm gì?",
                  color: "#10B981",
                  emoji: "🏃"
                }
              ],
              items: [
                {
                  text: "Chú công an là người giữ trật tự phố phường.",
                  bucket: "a"
                },
                {
                  text: "Hoa phượng là loài hoa của tuổi học trò.",
                  bucket: "a"
                },
                {
                  text: "Các bạn nhỏ đang tưới cây ngoài vườn trường.",
                  bucket: "b"
                },
                {
                  text: "Mẹ em nấu bữa tối rất thơm ngon.",
                  bucket: "b"
                }
              ],
              explain: "Câu \"Ai là gì?\" dùng để giới thiệu, nhận xét (có từ \"là\"); câu \"Ai làm gì?\" kể về hoạt động."
            }
          ]
        },
        {
          id: "g2_tv_s4",
          stageNum: 4,
          title: "Thử thách Boss: Đọc hiểu & Giao tiếp hay",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Đọc câu thơ: \"Mặt trời xuống biển như hòn lửa / Sóng đã cài then, đêm sập cửa\". Câu thơ miêu tả cảnh gì?",
              visual: { kind: "emoji_scene", emojis: "🌅 🌊 ✨", caption: "Cảnh đẹp trên biển" },
              options: [
                "Cảnh bình minh buổi sáng",
                "Cảnh hoàng hôn trên biển khi chiều tối",
                "Cảnh cơn bão giữa trưa",
                "Cảnh đồng lúa chín vàng"
              ],
              answer: 1,
              explain: "\"Mặt trời xuống biển\", \"đêm sập cửa\" miêu tả khung cảnh hoàng hôn tuyệt đẹp trên biển!"
            },
            {
              type: "story_choice",
              prompt: "Em muốn gọi điện thoại hỏi thăm bà ngoại ở quê. Em nên mở đầu cuộc gọi thế nào cho lễ phép?",
              sceneEmoji: "📞",
              character: "Sóc Nâu",
              story: "Bà ngoại vừa nhấc máy và nói: \"A lô, ai đấy ạ?\".",
              choices: [
                {
                  text: "\"Dạ, cháu chào bà ạ! Cháu là Sóc Nâu đây, dạo này bà có khỏe không ạ?\"",
                  correct: true,
                  outcome: "Bà ngoại cười rất vui khi nghe giọng nói lễ phép và ấm áp của cháu!"
                },
                {
                  text: "\"Bà ơi, gửi quà cho cháu ngay nhé!\"",
                  correct: false,
                  outcome: "Khi gọi điện cần chào hỏi, xưng tên và hỏi thăm sức khỏe người lớn trước."
                },
                {
                  text: "Im lặng không nói gì rồi cúp máy",
                  correct: false,
                  outcome: "Làm như vậy sẽ khiến bà lo lắng và không biết ai gọi."
                }
              ],
              explain: "Khi nghe hoặc gọi điện thoại, cần nói rõ ràng, từ tốn, chào hỏi và có lời thưa gửi lễ phép."
            },
            {
              type: "word_builder",
              prompt: "Ghép các từ sau thành câu văn giàu hình ảnh tả mùa xuân:",
              hint: "Chủ ngữ là Ngàn hoa.",
              tokens: ["nắng", "rực rỡ", "trong", "nở", "Ngàn hoa", "xuân."],
              answerOrder: ["Ngàn hoa", "nở", "rực rỡ", "trong", "nắng", "xuân."],
              joinWith: " ",
              explain: "\"Ngàn hoa nở rực rỡ trong nắng xuân.\" — Một câu văn thật đẹp khép lại năm học Lớp 2!"
            },
            {
              type: "quiz_visual",
              prompt: "Đọc đoạn ngắn: \"Mùa thu về, bầu trời trong xanh cao vời vợi. Những chiếc lá bàng chuyển sang màu đỏ thắm.\" Lá bàng mùa thu có màu gì?",
              visual: {
                kind: "emoji_scene",
                emojis: "🍂🍁🌤️",
                caption: "Đọc hiểu cảnh sắc mùa thu"
              },
              options: [
                "Màu xanh non",
                "Màu đỏ thắm",
                "Màu tím biếc",
                "Màu trắng tinh"
              ],
              answer: 1,
              explain: "Câu văn thứ hai nêu rõ: \"Những chiếc lá bàng chuyển sang màu đỏ thắm.\""
            }
          ]
        }
      ]
    },
    {
      id: "tnxh",
      name: "Tự nhiên & Xã hội",
      icon: "nature",
      color: "#10B981",
      mandatory: true,
      stages: [
        {
          id: "g2_tnxh_s1",
          stageNum: 1,
          title: "Gia đình nhiều thế hệ & Phòng tránh ngộ độc",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối mô tả cấu trúc gia đình với tên gọi đúng:",
              pairs: [
                { left: "Gia đình 2 thế hệ", right: "Gồm bố mẹ và các con" },
                { left: "Gia đình 3 thế hệ", right: "Gồm ông bà, bố mẹ và các con" },
                { left: "Ngày Tết sum vầy", right: "Con cháu chúc thọ ông bà" },
                { left: "Chia sẻ việc nhà", right: "Mọi người cùng gắn kết" }
              ],
              explain: "Dù gia đình 2 hay 3 thế hệ, sự yêu thương và kính trọng luôn gắn kết mọi người."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại để phòng tránh ngộ độc tại nhà: An toàn sử dụng hay Nguy cơ gây ngộ độc?",
              baskets: [
                { id: "a", label: "Thực phẩm an toàn", color: "#10B981", emoji: "🥛" },
                { id: "b", label: "Nguy cơ ngộ độc", color: "#EF4444", emoji: "☠️" }
              ],
              items: [
                { text: "Sữa tươi còn hạn sử dụng", bucket: "a" },
                { text: "Nước tẩy rửa đựng trong chai nước ngọt", bucket: "b" },
                { text: "Rau quả rửa sạch nấu chín", bucket: "a" },
                { text: "Thuốc tây không rõ nguồn gốc, thức ăn ôi thiu", bucket: "b" }
              ],
              explain: "Không tự ý uống thuốc khi chưa có người lớn cho phép và không uống đồ đựng trong chai không nhãn mác."
            },
            {
              type: "story_choice",
              prompt: "Em mở tủ lạnh thấy một hộp sữa chua đã quá hạn sử dụng 5 ngày và có mùi lạ. Em nên làm gì?",
              sceneEmoji: "🥛",
              character: "Sóc Nâu",
              story: "Trên bao bì hộp sữa chua ghi hạn dùng đã qua mất rồi.",
              choices: [
                {
                  text: "Không ăn và báo với bố mẹ để bỏ vào thùng rác",
                  correct: true,
                  outcome: "Rất thông minh! Sóc Nâu đã tránh được nguy cơ đau bụng do ngộ độc thực phẩm."
                },
                {
                  text: "Cố ăn cho đỡ phí tiền",
                  correct: false,
                  outcome: "Đồ ăn hết hạn chứa nhiều vi khuẩn gây đau bụng, nôn ói rất nguy hiểm!"
                },
                {
                  text: "Đưa cho em nhỏ ăn thử xem sao",
                  correct: false,
                  outcome: "Tuyệt đối không đưa đồ hỏng cho bất kỳ ai ăn nhé!"
                }
              ],
              explain: "Luôn kiểm tra hạn sử dụng trước khi ăn uống để bảo vệ sức khỏe."
            },
            {
              type: "quiz_visual",
              prompt: "Để phòng tránh ngộ độc khi sử dụng thuốc chữa bệnh ở gia đình, việc nào là đúng?",
              visual: {
                kind: "emoji_scene",
                emojis: "💊🩺🏠",
                caption: "An toàn sử dụng thuốc"
              },
              options: [
                "Tự ý lấy thuốc màu đẹp ra uống khi thấy mệt",
                "Chỉ uống thuốc đúng liều lượng khi có người lớn hoặc bác sĩ hướng dẫn",
                "Uống chung đơn thuốc của người khác",
                "Đựng nước rửa chén vào vỏ chai nước ngọt"
              ],
              answer: 1,
              explain: "Trẻ em tuyệt đối không tự ý uống thuốc; phải bảo quản thuốc và hóa chất có nhãn rõ ràng, xa tầm tay trẻ nhỏ."
            }
          ]
        },
        {
          id: "g2_tnxh_s2",
          stageNum: 2,
          title: "Nghề nghiệp quanh em & Giao thông",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối mỗi nghề nghiệp đáng quý với công việc của họ:",
              pairs: [
                { left: "Bác sĩ", right: "Khám chữa bệnh cho mọi người" },
                { left: "Chú công nhân vệ sinh", right: "Giữ phố phường sạch đẹp" },
                { left: "Kỹ sư xây dựng", right: "Thiết kế cầu đường, nhà cửa" },
                { left: "Bác nông dân", right: "Trồng lúa, rau củ nuôi sống mọi người" }
              ],
              explain: "Mọi nghề nghiệp lương thiện đều đáng trân trọng và góp phần xây dựng xã hội."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các phương tiện giao thông sau: Đường bộ hay Đường thủy?",
              baskets: [
                { id: "a", label: "Giao thông đường bộ", color: "#F59E0B", emoji: "🚌" },
                { id: "b", label: "Giao thông đường thủy", color: "#0EA5E9", emoji: "🚢" }
              ],
              items: [
                { text: "Xe buýt, xe đạp", bucket: "a" },
                { text: "Tàu thủy, thuyền buồm", bucket: "b" },
                { text: "Xe máy, ô tô tải", bucket: "a" },
                { text: "Ca nô, phà qua sông", bucket: "b" }
              ],
              explain: "Ngoài đường bộ và đường thủy còn có đường sắt (tàu hỏa) và đường hàng không (máy bay)."
            },
            {
              type: "quiz_visual",
              prompt: "Khi muốn sang đường ở nơi có vạch kẻ dành cho người đi bộ và đèn tín hiệu, em chờ đèn người đi bộ chuyển màu gì?",
              visual: { kind: "emoji_scene", emojis: "🚦 🚶 🦓", caption: "An toàn giao thông" },
              options: ["Màu đỏ", "Màu vàng nhấp nháy", "Màu xanh lá", "Đi bất cứ lúc nào"],
              answer: 2,
              explain: "Chỉ qua đường khi đèn tín hiệu người đi bộ chuyển màu xanh và quan sát kỹ xe hai bên."
            },
            {
              type: "word_builder",
              prompt: "Ghép quy tắc an toàn bắt buộc khi đi thuyền hoặc phà qua sông:",
              hint: "Luôn mặc áo phao và ngồi yên vị trí.",
              tokens: [
                "ngồi ngay ngắn",
                "áo phao",
                "và",
                "Mặc đúng"
              ],
              answerOrder: [
                "Mặc đúng",
                "áo phao",
                "và",
                "ngồi ngay ngắn"
              ],
              joinWith: " ",
              explain: "Khi đi giao thông đường thủy, hành khách phải mặc áo phao đúng cách và không đùa nghịch nghiêng ngả."
            }
          ]
        },
        {
          id: "g2_tnxh_s3",
          stageNum: 3,
          title: "Môi trường sống của sinh vật",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Xếp các loài cây và con vật sau vào đúng môi trường sống chủ yếu của chúng:",
              baskets: [
                { id: "a", label: "Sống trên cạn", color: "#10B981", emoji: "🌲" },
                { id: "b", label: "Sống dưới nước", color: "#0EA5E9", emoji: "🐠" }
              ],
              items: [
                { text: "Cây phượng, con hươu", bucket: "a" },
                { text: "Cá chép, cây hoa súng", bucket: "b" },
                { text: "Cây thông, chim sẻ", bucket: "a" },
                { text: "Bạch tuộc, rùa biển", bucket: "b" }
              ],
              explain: "Mỗi loài thực vật và động vật thích nghi với một môi trường sống riêng trên cạn hoặc dưới nước."
            },
            {
              type: "drag_match",
              prompt: "Nối loài vật với cách di chuyển đặc trưng của chúng:",
              pairs: [
                { left: "Cá vàng", right: "Bơi bằng vây và đuôi" },
                { left: "Chim đại bàng", right: "Bay bằng đôi cánh" },
                { left: "Thỏ rừng", right: "Nhảy bằng đôi chân sau khỏe" },
                { left: "Rắn lục", right: "Trườn trên mặt đất" }
              ],
              explain: "Thế giới động vật vô cùng phong phú với nhiều cách di chuyển khác nhau!"
            },
            {
              type: "story_choice",
              prompt: "Gần hồ nước công viên có nhiều cá bơi lội, nhưng một số người lại vứt túi ni-lông xuống hồ. Việc làm đó gây hậu quả gì?",
              sceneEmoji: "🐟",
              character: "Sóc Nâu",
              story: "Mặt hồ trong xanh đang bị nhiều rác thải nhựa trôi nổi.",
              choices: [
                {
                  text: "Làm ô nhiễm nguồn nước, cá dễ ăn nhầm rác nhựa và bị chết",
                  correct: true,
                  outcome: "Đúng rồi! Chúng ta cần giữ sạch sông hồ để bảo vệ môi trường sống của các loài thủy sinh."
                },
                {
                  text: "Giúp cá có thêm đồ chơi mới",
                  correct: false,
                  outcome: "Túi ni-lông không phải đồ chơi mà là chất thải gây hại cho sinh vật dưới nước."
                },
                {
                  text: "Làm nước hồ sạch hơn",
                  correct: false,
                  outcome: "Rác thải nhựa làm nước bị ô nhiễm nặng nề và mất hàng trăm năm mới phân hủy."
                }
              ],
              explain: "Không xả rác xuống ao, hồ, sông, biển là cách thiết thực để bảo vệ hệ sinh thái nước."
            },
            {
              type: "quiz_visual",
              prompt: "Việc làm nào góp phần bảo vệ môi trường sống của tôm, cá dưới sông hồ?",
              visual: {
                kind: "emoji_scene",
                emojis: "🐟🌿💧",
                caption: "Bảo vệ nguồn nước sạch"
              },
              options: [
                "Vứt rác thải nhựa xuống dòng sông",
                "Không xả rác bừa bãi và tham gia giữ sạch bờ sông, ao hồ",
                "Đổ nước thải chưa xử lý thẳng ra suối",
                "Dùng hóa chất độc hại đánh bắt cá"
              ],
              answer: 1,
              explain: "Giữ nguồn nước sạch sẽ giúp các loài thủy sinh phát triển khỏe mạnh và bảo vệ sức khỏe con người."
            }
          ]
        },
        {
          id: "g2_tnxh_s4",
          stageNum: 4,
          title: "Thử thách Boss: Cơ quan bên trong & Các mùa",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối các cơ quan bên trong cơ thể với chức năng quan trọng của chúng:",
              pairs: [
                { left: "Cơ quan vận động (xương, cơ)", right: "Giúp cơ thể đứng vững, chạy nhảy" },
                { left: "Cơ quan hô hấp (mũi, phổi)", right: "Hít khí ô-xi và thở khí các-bô-níc" },
                { left: "Cơ quan tiêu hóa (dạ dày, ruột)", right: "Biến đổi thức ăn thành chất dinh dưỡng" },
                { left: "Tim", right: "Bơm máu đi nuôi khắp cơ thể" }
              ],
              explain: "Ăn uống lành mạnh, tập thể dục và hít thở không khí sạch giúp các cơ quan hoạt động bền bỉ."
            },
            {
              type: "quiz_visual",
              prompt: "Ở miền Bắc Việt Nam, một năm thường có 4 mùa rõ rệt theo thứ tự nào?",
              visual: { kind: "emoji_scene", emojis: "🌸 ☀️ 🍂 ❄️", caption: "Bốn mùa tươi đẹp" },
              options: [
                "Xuân - Thu - Hạ - Đông",
                "Xuân - Hạ - Thu - Đông",
                "Đông - Hạ - Xuân - Thu",
                "Hạ - Xuân - Đông - Thu"
              ],
              answer: 1,
              explain: "Thứ tự 4 mùa trong năm là: Xuân (ấm áp), Hạ (nắng nóng), Thu (mát mẻ), Đông (lạnh giá)."
            },
            {
              type: "story_choice",
              prompt: "Vào mùa đông trời rét đậm, gió lạnh thổi mạnh. Em cần mặc trang phục và giữ ấm thế nào?",
              sceneEmoji: "🧣",
              character: "Sóc Nâu",
              story: "Nhiệt độ ngoài trời giảm xuống lạnh buốt vào sáng sớm.",
              choices: [
                {
                  text: "Mặc áo ấm, quàng khăn giữ ấm cổ, đi tất và đội mũ len khi ra ngoài",
                  correct: true,
                  outcome: "Ấm áp quá! Sóc Nâu giữ cơ thể khỏe mạnh, không bị cảm lạnh."
                },
                {
                  text: "Mặc áo cộc tay cho giống mùa hè",
                  correct: false,
                  outcome: "Mặc phong phanh trời rét rất dễ bị cảm lạnh và ho."
                },
                {
                  text: "Ngồi sưởi bằng bếp than tổ ong trong phòng đóng kín cửa",
                  correct: false,
                  outcome: "Đốt than trong phòng kín cực kỳ nguy hiểm vì sinh ra khí độc gây ngạt!"
                }
              ],
              explain: "Mặc trang phục phù hợp theo mùa giúp bảo vệ cơ thể trước thay đổi của thời tiết."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các đặc điểm thời tiết và trang phục theo Mùa hạ (nóng) hay Mùa đông (lạnh) ở miền Bắc:",
              baskets: [
                {
                  id: "a",
                  label: "Mùa hạ (nóng bức)",
                  color: "#F59E0B",
                  emoji: "🌻"
                },
                {
                  id: "b",
                  label: "Mùa đông (giá rét)",
                  color: "#0284C7",
                  emoji: "🧣"
                }
              ],
              items: [
                {
                  text: "Ve sầu kêu râm ran, hoa phượng nở đỏ",
                  bucket: "a"
                },
                {
                  text: "Mặc quần áo mỏng nhẹ, uống nhiều nước mát",
                  bucket: "a"
                },
                {
                  text: "Gió mùa đông bắc thổi lạnh buốt",
                  bucket: "b"
                },
                {
                  text: "Đội mũ len, đi tất ấm khi ra ngoài",
                  bucket: "b"
                }
              ],
              explain: "Mỗi mùa có đặc điểm thời tiết riêng, ta cần ăn mặc và sinh hoạt phù hợp để bảo vệ sức khỏe."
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
      stages: [
        {
          id: "g2_dd_s1",
          stageNum: 1,
          title: "Quý trọng thời gian & Biết nhận lỗi",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "story_choice",
              prompt: "Em đang làm bài tập về nhà thì đến giờ chiếu bộ phim hoạt hình yêu thích. Em sẽ sắp xếp thời gian thế nào?",
              sceneEmoji: "⏳",
              character: "Bé An",
              story: "Chỉ còn 10 phút nữa là xong bài tập, nhưng tivi đang chiếu quảng cáo phim sắp bắt đầu.",
              choices: [
                {
                  text: "Tập trung hoàn thành xong 10 phút bài tập rồi mới xin phép bố mẹ xem một lát",
                  correct: true,
                  outcome: "Tuyệt vời! Làm xong việc chính trước giúp em vừa học tốt vừa giải trí thoải mái."
                },
                {
                  text: "Bỏ dở bài tập chạy ra xem tivi đến khuya",
                  correct: false,
                  outcome: "Việc hôm nay chớ để ngày mai; bỏ dở bài sẽ làm em quên kiến thức."
                },
                {
                  text: "Vừa viết chữ vừa ngoái cổ xem tivi",
                  correct: false,
                  outcome: "Vừa học vừa xem tivi làm bài viết cẩu thả và hại mắt lắm đấy."
                }
              ],
              explain: "Sắp xếp thời gian hợp lý giữa học và chơi giúp em làm việc hiệu quả hơn."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu nói thể hiện lòng dũng cảm khi biết nhận lỗi và sửa lỗi:",
              hint: "Nói thật với bố mẹ hoặc thầy cô.",
              tokens: ["con", "Con", "lỗi,", "xin", "lần sau", "sẽ cẩn thận hơn."],
              answerOrder: ["Con", "xin", "lỗi,", "lần sau", "con", "sẽ cẩn thận hơn."],
              joinWith: " ",
              explain: "\"Con xin lỗi, lần sau con sẽ cẩn thận hơn.\" — Dũng cảm nhận lỗi và sửa lỗi là rất đáng khen."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các thói quen sử dụng thời gian: Biết quý trọng thời gian hay Lãng phí thời gian?",
              baskets: [
                { id: "a", label: "Quý trọng thời gian", color: "#10B981", emoji: "⏱️" },
                { id: "b", label: "Lãng phí thời gian", color: "#EF4444", emoji: "🐢" }
              ],
              items: [
                { text: "Lập thời gian biểu mỗi ngày", bucket: "a" },
                { text: "La cà chơi game quên giờ ăn cơm", bucket: "b" },
                { text: "Chuẩn bị sẵn đồ trước khi đi học", bucket: "a" },
                { text: "Ngồi ngẩn ngơ kéo dài việc nhỏ hàng tiếng", bucket: "b" }
              ],
              explain: "Thời gian trôi qua không bao giờ quay lại, hãy sử dụng từng phút thật có ích!"
            }
          ]
        },
        {
          id: "g2_dd_s2",
          stageNum: 2,
          title: "Kính trọng thầy cô & Yêu quý bạn bè",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "story_choice",
              prompt: "Thầy giáo đang giảng bài mới trên bảng, một bạn ngồi phía dưới rủ em nói chuyện thì thầm. Em xử lý ra sao?",
              sceneEmoji: "👨‍🏫",
              character: "Sóc Nâu",
              story: "Thầy giáo đang say sưa giảng bài Toán rất hay.",
              choices: [
                {
                  text: "Ra hiệu nhẹ bảo bạn giữ trật tự và chăm chú nghe thầy giảng, chờ ra chơi mới nói",
                  correct: true,
                  outcome: "Cả hai bạn đều hiểu bài ngay trên lớp và thầy giáo rất hài lòng!"
                },
                {
                  text: "Quay sang buôn chuyện rôm rả với bạn luôn",
                  correct: false,
                  outcome: "Nói chuyện riêng làm ồn lớp học, mất tôn trọng thầy giáo và các bạn xung quanh."
                },
                {
                  text: "Hét to lên tố cáo bạn giữa giờ giảng",
                  correct: false,
                  outcome: "Hét to cũng làm gián đoạn bài giảng; nhắc nhẹ bạn bằng ánh mắt hoặc cử chỉ tay sẽ tinh tế hơn."
                }
              ],
              explain: "Chú ý lắng nghe trong giờ học là cách thiết thực thể hiện lòng kính trọng thầy cô."
            },
            {
              type: "drag_match",
              prompt: "Nối hành động đẹp với giá trị của tình bạn:",
              pairs: [
                { left: "Đỡ bạn khi bạn bị ngã", right: "Quan tâm, giúp đỡ" },
                { left: "Chúc mừng bạn đạt điểm cao", right: "Chia vui chân thành" },
                { left: "Lắng nghe khi bạn tâm sự", right: "Tôn trọng, sẻ chia" },
                { left: "Giảng lại bài cho bạn chưa hiểu", right: "Cùng nhau tiến bộ" }
              ],
              explain: "Tình bạn đẹp được nuôi dưỡng từ sự chân thành, giúp đỡ và không ganh tị."
            },
            {
              type: "quiz_visual",
              prompt: "Nhân ngày Nhà giáo Việt Nam 20/11, món quà nào ý nghĩa nhất học sinh lớp 2 có thể dành tặng thầy cô?",
              visual: { kind: "emoji_scene", emojis: "💐 🎓 📝", caption: "Tri ân thầy cô giáo 20/11" },
              options: [
                "Chăm ngoan học tốt, viết tấm thiệp tay chứa đầy lời chúc chân thành",
                "Đòi bố mẹ mua quà thật đắt tiền",
                "Nghỉ học ở nhà đi chơi",
                "Quên không chào hỏi thầy cô"
              ],
              answer: 0,
              explain: "Sự chăm ngoan, tiến bộ của học trò chính là món quà tuyệt vời nhất đối với thầy cô."
            }
          ]
        },
        {
          id: "g2_dd_s3",
          stageNum: 3,
          title: "Bảo quản đồ dùng & Làm chủ cảm xúc",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại hành động với đồ dùng: Biết bảo quản giữ gìn hay Làm hư hỏng lãng phí?",
              baskets: [
                { id: "a", label: "Giữ gìn, bảo quản tốt", color: "#14B8A6", emoji: "✨" },
                { id: "b", label: "Làm hỏng, lãng phí", color: "#EF4444", emoji: "💔" }
              ],
              items: [
                { text: "Bọc bìa sách giáo khoa cẩn thận", bucket: "a" },
                { text: "Vẽ bậy, xé trang giấy vở làm máy bay", bucket: "b" },
                { text: "Đóng nhẹ cửa tủ, tắt tivi bằng điều khiển", bucket: "a" },
                { text: "Nhảy dẫm lên bàn ghế lớp học", bucket: "b" }
              ],
              explain: "Của bền tại người! Giữ gìn sách vở và đồ dùng giúp chúng luôn mới đẹp và bền lâu."
            },
            {
              type: "story_choice",
              prompt: "Khi em cảm thấy rất tức giận vì bị thua một trò chơi, cách nào giúp em bình tĩnh lại tốt nhất?",
              sceneEmoji: "😤",
              character: "Sóc Nâu",
              story: "Đội của Sóc Nâu vừa thua sát nút trong trò chơi kéo co.",
              choices: [
                {
                  text: "Hít thở sâu 3 lần, uống ngụm nước và vỗ tay chúc mừng đội thắng cuộc",
                  correct: true,
                  outcome: "Tuyệt vời! Sóc Nâu làm chủ cảm xúc rất bản lĩnh và được mọi người nể phục."
                },
                {
                  text: "Ném đồ vật và quát mắng đồng đội",
                  correct: false,
                  outcome: "Nóng giận làm tổn thương bạn bè và khiến mọi người buồn lòng."
                },
                {
                  text: "Khóc lóc ăn vạ không chơi với ai nữa",
                  correct: false,
                  outcome: "Thắng thua trong trò chơi là chuyện bình thường, vui vẻ tham gia mới là điều quý nhất."
                }
              ],
              explain: "Hít thở sâu và đếm chậm từ 1 đến 5 là bí kíp tuyệt vời để làm dịu cơn nóng giận."
            },
            {
              type: "drag_match",
              prompt: "Nối cảm xúc với cách thể hiện tích cực, lành mạnh:",
              pairs: [
                { left: "Khi vui mừng", right: "Cười tươi, chia sẻ niềm vui với người thân" },
                { left: "Khi buồn bã", right: "Tâm sự với bố mẹ hoặc bạn thân" },
                { left: "Khi lo lắng", right: "Hít thở sâu, nhờ người lớn hướng dẫn" },
                { left: "Khi tức giận", right: "Tạm lánh ra góc yên tĩnh bình tâm lại" }
              ],
              explain: "Mọi cảm xúc đều tự nhiên, điều quan trọng là cách chúng ta biểu lộ sao cho văn minh."
            }
          ]
        },
        {
          id: "g2_dd_s4",
          stageNum: 4,
          title: "Thử thách Boss: Tìm hỗ trợ & Sống văn minh",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "story_choice",
              prompt: "Khi đi siêu thị đông người cùng bố mẹ mà em chẳng may bị lạc, em nên tìm ai để nhờ giúp đỡ?",
              sceneEmoji: "🏬",
              character: "Sóc Nâu",
              story: "Em quay lại không thấy bố mẹ đâu giữa dòng người đông đúc.",
              choices: [
                {
                  text: "Đứng yên tại chỗ hoặc tìm chú bảo vệ, nhân viên mặc đồng phục siêu thị nhờ gọi loa báo bố mẹ",
                  correct: true,
                  outcome: "Quá bình tĩnh và thông minh! Chỉ 2 phút sau bố mẹ đã đến đón Sóc Nâu ngay."
                },
                {
                  text: "Đi theo một người lạ bảo sẽ dẫn đi tìm bố mẹ ở bãi đỗ xe",
                  correct: false,
                  outcome: "Nguy hiểm! Tuyệt đối không đi theo người lạ ra khỏi khu vực đông người."
                },
                {
                  text: "Chạy tán loạn ra ngoài đường cái",
                  correct: false,
                  outcome: "Chạy ra đường xe cộ rất nguy hiểm và bố mẹ càng khó tìm thấy em."
                }
              ],
              explain: "Hãy nhớ thuộc số điện thoại của bố mẹ và tìm nhân viên bảo vệ/cảnh sát khi bị lạc."
            },
            {
              type: "word_builder",
              prompt: "Ghép quy tắc ứng xử đẹp khi xếp hàng nơi công cộng:",
              hint: "Không chen lấn xô đẩy.",
              tokens: ["trật tự", "hàng", "Xếp", "không", "chen lấn."],
              answerOrder: ["Xếp", "hàng", "trật tự", "không", "chen lấn."],
              joinWith: " ",
              explain: "\"Xếp hàng trật tự không chen lấn.\" giúp mọi người đều được phục vụ nhanh và an toàn."
            },
            {
              type: "quiz_visual",
              prompt: "Khi vào rạp chiếu phim hoặc bảo tàng, việc làm nào thể hiện sự tôn trọng mọi người xung quanh?",
              visual: { kind: "emoji_scene", emojis: "🏛️ 🤫 📱", caption: "Văn minh nơi công cộng" },
              options: [
                "Nói chuyện thật nhỏ, giữ trật tự và không chạm tay vào hiện vật cấm sờ",
                "Chạy nhảy đuổi bắt quanh hành lang",
                "Bật loa điện thoại xem hoạt hình thật to",
                "Xả vỏ bánh kẹo xuống dưới ghế ngồi"
              ],
              answer: 0,
              explain: "Giữ trật tự và tuân thủ nội quy tại nơi công cộng là nét đẹp của học sinh thanh lịch."
            },
            {
              type: "drag_match",
              prompt: "Nối tình huống khó khăn với người lớn đáng tin cậy em nên tìm để nhờ hỗ trợ:",
              pairs: [
                {
                  left: "Bị đau bụng trong giờ học",
                  right: "Cô giáo và nhân viên y tế trường"
                },
                {
                  left: "Đi lạc ở trung tâm thương mại",
                  right: "Chú bảo vệ hoặc nhân viên quầy thông tin"
                },
                {
                  left: "Gặp sự cố điện tại nhà",
                  right: "Bố mẹ hoặc ông bà ở nhà"
                },
                {
                  left: "Thấy bạn bị bắt nạt ngoài sân",
                  right: "Thầy cô tổng phụ trách hoặc giáo viên trực"
                }
              ],
              explain: "Biết tìm đúng người tin cậy để xin giúp đỡ là kỹ năng tự bảo vệ rất quan trọng của học sinh lớp 2."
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
      stages: [
        {
          id: "g2_nt_s1",
          stageNum: 1,
          title: "Gam màu nóng & Gam màu lạnh",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại các màu sắc sau thành Màu nóng (ấm áp, rực rỡ) và Màu lạnh (mát mẻ, dịu êm):",
              baskets: [
                { id: "a", label: "Gam màu nóng", color: "#EF4444", emoji: "🔥" },
                { id: "b", label: "Gam màu lạnh", color: "#3B82F6", emoji: "❄️" }
              ],
              items: [
                { text: "Màu đỏ, màu cam", bucket: "a" },
                { text: "Màu xanh lam, màu xanh lục", bucket: "b" },
                { text: "Màu vàng rực", bucket: "a" },
                { text: "Màu tím than, xanh ngọc", bucket: "b" }
              ],
              explain: "Màu nóng gợi cảm giác ấm áp như lửa, nắng; màu lạnh gợi cảm giác mát mẻ như nước, bầu trời."
            },
            {
              type: "quiz_visual",
              prompt: "Nếu thêm màu Trắng vào màu Đỏ, ta sẽ được màu sắc dịu dàng nào dưới đây?",
              visual: { kind: "color_mix", c1: "#EF4444", c2: "#FFFFFF", label1: "Đỏ", label2: "Trắng" },
              options: ["Màu đen", "Màu hồng nhạt", "Màu xanh dương", "Màu nâu đậm"],
              answer: 1,
              explain: "Pha màu trắng vào bất kỳ màu nào cũng làm màu đó nhạt và tươi sáng hơn — Đỏ + Trắng ra màu Hồng!"
            },
            {
              type: "drag_match",
              prompt: "Nối cảnh vật thiên nhiên với gam màu chủ đạo phù hợp nhất:",
              pairs: [
                { left: "Lửa trại bập bùng", right: "Gam màu nóng (đỏ, cam, vàng)" },
                { left: "Biển xanh mùa hè", right: "Gam màu lạnh (xanh lam, xanh ngọc)" },
                { left: "Đồi hoa hướng dương", right: "Gam màu vàng ấm áp" },
                { left: "Rừng thông trong sương", right: "Gam màu xanh đậm mát dịu" }
              ],
              explain: "Phối hợp màu nóng và màu lạnh khéo léo sẽ làm bức tranh cực kỳ nổi bật!"
            }
          ]
        },
        {
          id: "g2_nt_s2",
          stageNum: 2,
          title: "Cao độ nốt nhạc & Nhịp điệu vui",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Quan sát dãy nốt nhạc dưới đây, nốt thứ 4 và thứ 5 tiếp theo sau Đô - Rê - Mi là gì?",
              visual: { kind: "music_notes", notes: ["Đô", "Rê", "Mi", "Pha", "Son"] },
              options: ["La - Si", "Pha - Son", "Đô - Rê", "Son - La"],
              answer: 1,
              explain: "Năm nốt nhạc cơ bản đầu tiên theo thứ tự từ thấp lên cao là: Đô - Rê - Mi - Pha - Son!"
            },
            {
              type: "drag_match",
              prompt: "Nối các yếu tố âm nhạc với ý nghĩa của chúng:",
              pairs: [
                { left: "Cao độ", right: "Độ cao hay thấp của âm thanh" },
                { left: "Trường độ", right: "Độ ngân dài hay ngắn của nốt nhạc" },
                { left: "Cường độ", right: "Độ mạnh hay nhẹ của tiếng hát" },
                { left: "Tiết tấu", right: "Nhịp điệu nhanh chậm đều đặn" }
              ],
              explain: "Cao độ, trường độ và cường độ kết hợp tạo nên những giai điệu tuyệt vời."
            },
            {
              type: "story_choice",
              prompt: "Khi hát tập thể theo nhịp 2/4 vui tươi như bài \"Lý cây xanh\", chúng ta kết hợp động tác nào cho thêm sinh động?",
              sceneEmoji: "🎵",
              character: "Đội văn nghệ lớp 2",
              story: "Cả lớp đang tập biểu diễn bài hát dân ca vui nhộn cho hội diễn văn nghệ.",
              choices: [
                {
                  text: "Hát đều giọng, gõ đệm theo phách mạnh - nhẹ và nhún nhịp nhàng",
                  correct: true,
                  outcome: "Tiết mục hòa nhịp tuyệt vời! Khán giả vỗ tay không ngớt."
                },
                {
                  text: "Hát thật nhanh cho xong trước người khác",
                  correct: false,
                  outcome: "Hát đồng ca cần giữ đúng nhịp chung để mọi người hòa quyện."
                },
                {
                  text: "Đứng khoanh tay cúi mặt nhìn xuống đất",
                  correct: false,
                  outcome: "Hãy tươi cười, ngẩng cao đầu tự tin khi biểu diễn nhé!"
                }
              ],
              explain: "Gõ đệm theo nhịp và biểu cảm tươi vui giúp bài hát truyền cảm hơn."
            }
          ]
        },
        {
          id: "g2_nt_s3",
          stageNum: 3,
          title: "Chấm, nét, hình mảng trong tạo hình",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Để trang trí đường diềm thật đẹp cho chiếc khăn hay khung tranh, ta lặp lại đều đặn yếu tố nào?",
              visual: { kind: "shapes", shape: "square", color: "#EC4899", label: "Họa tiết đường diềm" },
              options: [
                "Lặp lại hoặc xen kẽ các họa tiết hoa lá, hình vuông, hình tròn đều nhau",
                "Vẽ thật nhiều nét nguệch ngoạc không theo thứ tự",
                "Chỉ tô đen toàn bộ khung hình",
                "Để trống hoàn toàn không vẽ gì"
              ],
              answer: 0,
              explain: "Trang trí đường diềm sử dụng nguyên tắc nhắc lại hoặc xen kẽ tạo nên vẻ đẹp hài hòa."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp câu mô tả quy trình vẽ một bức tranh phong cảnh hoàn chỉnh:",
              hint: "Từ chọn đề tài -> phác hình -> vẽ chi tiết -> tô màu.",
              tokens: ["rồi", "vẽ chi tiết", "Chọn đề tài,", "tô màu.", "phác hình,"],
              answerOrder: ["Chọn đề tài,", "phác hình,", "vẽ chi tiết", "rồi", "tô màu."],
              joinWith: " ",
              explain: "Bước chuẩn của họa sĩ: Chọn đề tài -> Phác hình lớn -> Vẽ chi tiết -> Tô màu có đậm nhạt."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các sản phẩm thủ công theo chất liệu tạo hình:",
              baskets: [
                { id: "a", label: "Sản phẩm gấp / cắt giấy", color: "#F59E0B", emoji: "🦢" },
                { id: "b", label: "Sản phẩm nặn tạo khối 3D", color: "#8B5CF6", emoji: "🗿" }
              ],
              items: [
                { text: "Thuyền giấy, bông hoa giấy màu", bucket: "a" },
                { text: "Chú voi bằng đất nặn", bucket: "b" },
                { text: "Con hạc giấy, đèn lồng giấy", bucket: "a" },
                { text: "Đĩa hoa quả bằng đất sét màu", bucket: "b" }
              ],
              explain: "Gấp giấy tạo hình phẳng/nổi còn đất nặn tạo khối tròn 3D sờ nắm được các mặt."
            }
          ]
        },
        {
          id: "g2_nt_s4",
          stageNum: 4,
          title: "Thử thách Boss: Nhạc cụ dân tộc & Thưởng thức tranh",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối tên các nhạc cụ truyền thống Việt Nam với mô tả đúng:",
              pairs: [
                { left: "Đàn bầu", right: "Đàn độc đáo chỉ có một dây" },
                { left: "Sáo trúc", right: "Nhạc cụ hơi làm từ ống trúc" },
                { left: "Trống cơm", right: "Trống dài đánh bằng bàn tay" },
                { left: "Đàn T'rưng", right: "Đàn gõ bằng các ống tre nứa Tây Nguyên" }
              ],
              explain: "Âm nhạc dân tộc Việt Nam có kho tàng nhạc cụ tre nứa vô cùng độc đáo và tự hào!"
            },
            {
              type: "quiz_visual",
              prompt: "Khi tham quan triển lãm tranh của các bạn học sinh, hành động nào là đúng mực?",
              visual: { kind: "emoji_scene", emojis: "🖼️ 👀 👏", caption: "Thưởng thức nghệ thuật" },
              options: [
                "Ngắm tranh bằng mắt, khen ngợi nét đẹp và không sờ tay lên mặt tranh",
                "Lấy bút sửa thêm nét vào tranh của bạn",
                "Chê bai bức tranh của bạn trước đám đông",
                "Dùng ngón tay bôi bẩn khung tranh"
              ],
              answer: 0,
              explain: "Biết trân trọng công sức sáng tạo của người khác là phẩm chất đáng quý của người yêu nghệ thuật."
            },
            {
              type: "story_choice",
              prompt: "Bạn Minh lỡ tô màu bị lem ra ngoài nét vẽ của con bướm và định vò nát bức tranh vứt đi. Em sẽ khuyên bạn điều gì?",
              sceneEmoji: "🦋",
              character: "Sóc Nâu và Minh",
              story: "Một giọt màu nước xanh vừa loang nhẹ ra phần cánh bướm.",
              choices: [
                {
                  text: "\"Đừng vứt đi uổng lắm! Mình có thể biến vết màu loang đó thành nền bầu trời hoặc họa tiết hoa xung quanh nhé!\"",
                  correct: true,
                  outcome: "Tuyệt vời! Hai bạn đã biến vết lem thành một bức tranh vườn hoa rực rỡ sáng tạo."
                },
                {
                  text: "Cười chê bạn vẽ xấu quá",
                  correct: false,
                  outcome: "Chê bạn sẽ làm bạn nản lòng và mất tự tin khi vẽ tranh."
                },
                {
                  text: "Bảo bạn xé luôn cả quyển tập vẽ",
                  correct: false,
                  outcome: "Xé vở vừa lãng phí giấy vừa không giải quyết được vấn đề."
                }
              ],
              explain: "Trong nghệ thuật, đôi khi một lỗi nhỏ lại mở ra ý tưởng sáng tạo bất ngờ!"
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
      stages: [
        {
          id: "g2_tc_s1",
          stageNum: 1,
          title: "Đội hình đội ngũ & Gióng hàng",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối đúng khẩu lệnh đội hình lớp 2 với động tác thực hiện:",
              pairs: [
                { left: "Đằng sau quay!", right: "Xoay 180 độ về phía sau theo chiều phải" },
                { left: "Nhìn phải, thẳng!", right: "Đánh mặt sang phải gióng thẳng hàng ngang" },
                { left: "Thôi!", right: "Quay mặt thẳng phía trước, thả tay xuống" },
                { left: "Đi đều, bước!", right: "Chân trái bước lên trước nhịp 1" }
              ],
              explain: "Khi nghe \"Đi đều, bước!\", cả hàng cùng bắt đầu bước bằng chân trái để đều tăm tắp."
            },
            {
              type: "story_choice",
              prompt: "Khi tập hợp hàng ngang và nghe khẩu lệnh \"Cách một sải tay, gióng hàng!\", em cần làm gì?",
              sceneEmoji: "🙆",
              character: "Cả tổ 1",
              story: "Thầy giáo muốn các bạn đứng giãn cách đều nhau để tập bài thể dục tay không bị va chạm.",
              choices: [
                {
                  text: "Đưa hai tay sang ngang, đầu ngón tay chạm nhẹ hoặc cách vừa đủ tay bạn bên cạnh",
                  correct: true,
                  outcome: "Hàng ngang thẳng tắp và có khoảng trống vừa đẹp để vung tay tập thể dục!"
                },
                {
                  text: "Đứng dính sát vai vào bạn bên cạnh",
                  correct: false,
                  outcome: "Đứng quá sát nhau sẽ dễ va tay vào mặt bạn khi tập động tác vung tay."
                },
                {
                  text: "Chạy tản ra khắp sân trường",
                  correct: false,
                  outcome: "Chạy tản ra sẽ phá vỡ hàng ngũ mất trật tự."
                }
              ],
              explain: "Giãn cách đều giúp đảm bảo an toàn và không gian vận động cho mỗi học sinh."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các thói quen rèn luyện thân thể: Tốt cho sức khỏe hay Không tốt?",
              baskets: [
                { id: "a", label: "Thói quen tốt", color: "#14B8A6", emoji: "🏅" },
                { id: "b", label: "Thói quen cần tránh", color: "#EF4444", emoji: "⚠️" }
              ],
              items: [
                { text: "Tập thể dục buổi sáng 15 phút", bucket: "a" },
                { text: "Ngồi lì xem điện thoại suốt 3 tiếng", bucket: "b" },
                { text: "Chơi đá cầu, nhảy dây cùng bạn", bucket: "a" },
                { text: "Bỏ bữa sáng trước giờ thể dục", bucket: "b" }
              ],
              explain: "Ăn sáng đầy đủ và vận động mỗi ngày giúp cơ thể dẻo dai, tràn đầy năng lượng."
            }
          ]
        },
        {
          id: "g2_tc_s2",
          stageNum: 2,
          title: "Phối hợp vận động & Thăng bằng",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "word_builder",
              prompt: "Sắp xếp câu hướng dẫn tư thế đứng thăng bằng trên một chân (tư thế cây):",
              hint: "Đứng thẳng -> dang tay -> co một gối.",
              tokens: ["co một gối", "Đứng thẳng,", "giữ thăng bằng.", "dang hai tay,"],
              answerOrder: ["Đứng thẳng,", "dang hai tay,", "co một gối", "giữ thăng bằng."],
              joinWith: " ",
              explain: "Dang tay sang ngang và mắt nhìn vào một điểm cố định phía trước giúp em giữ thăng bằng cực vững!"
            },
            {
              type: "quiz_visual",
              prompt: "Khi đi trên vạch kẻ thẳng, mắt em nên hướng về đâu để đi không bị chệch hướng?",
              visual: { kind: "emoji_scene", emojis: "👀 📏 🚶", caption: "Đi thăng bằng trên vạch" },
              options: [
                "Nhìn thẳng về phía trước dọc theo vạch kẻ",
                "Ngửa cổ nhìn thẳng lên bầu trời",
                "Nhắm mắt lại cảm nhận",
                "Quay đầu nhìn sang bạn bên cạnh"
              ],
              answer: 0,
              explain: "Mắt hướng thẳng về phía trước giúp cơ thể tự điều chỉnh trọng tâm thẳng hàng."
            },
            {
              type: "story_choice",
              prompt: "Trong lúc tập bài nhảy dây, dây vô tình vướng vào chân khiến em vấp nhẹ. Em nên làm gì?",
              sceneEmoji: "🪢",
              character: "Sóc Nâu",
              story: "Sóc Nâu đang tập nhảy dây nhanh thì bị vấp dây.",
              choices: [
                {
                  text: "Đứng vững lại, gỡ dây ra và kiên trì tập chậm đều từng nhịp một",
                  correct: true,
                  outcome: "Kiên trì mang lại thành công! Sóc Nâu đã nhảy liên tục được 20 cái liền."
                },
                {
                  text: "Quăng sợi dây xuống đất và bỏ cuộc luôn",
                  correct: false,
                  outcome: "Mới vấp một lần mà bỏ cuộc thì sẽ không bao giờ nhảy giỏi được đâu."
                },
                {
                  text: "Cố nhảy càng nhanh hơn nữa khi dây còn đang rối",
                  correct: false,
                  outcome: "Dây đang rối mà nhảy mạnh rất dễ bị ngã dập đầu gối."
                }
              ],
              explain: "Sự kiên trì và tập từ chậm đến nhanh là bí quyết chinh phục mọi môn thể thao."
            }
          ]
        },
        {
          id: "g2_tc_s3",
          stageNum: 3,
          title: "Ném bóng trúng đích & Bật nhảy",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối tên kỹ năng vận động với cách thực hiện đúng:",
              pairs: [
                { left: "Ném bóng bằng một tay", right: "Đứng chân trước chân sau, mắt ngắm đích" },
                { left: "Chuyền bóng hai tay", right: "Đẩy bóng từ trước ngực tới tay bạn" },
                { left: "Bắt bóng", right: "Đưa hai tay đón và thu bóng về người" },
                { left: "Bật xa", right: "Đánh tay lấy đà bật mạnh hai chân" }
              ],
              explain: "Phối hợp mắt, tay và chân nhịp nhàng giúp ném trúng đích và bắt bóng chắc chắn."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các hành động: Đảm bảo an toàn khi ném bóng hay Gây nguy hiểm?",
              baskets: [
                { id: "a", label: "An toàn trên sân", color: "#14B8A6", emoji: "🛡️" },
                { id: "b", label: "Gây nguy hiểm", color: "#EF4444", emoji: "🚫" }
              ],
              items: [
                { text: "Kiểm tra không có ai đứng sau đích trước khi ném", bucket: "a" },
                { text: "Ném bóng thật mạnh vào đầu hoặc lưng bạn", bucket: "b" },
                { text: "Dùng bóng nhựa mềm vừa tay", bucket: "a" },
                { text: "Ném đá sỏi thay cho bóng tập", bucket: "b" }
              ],
              explain: "Tuyệt đối không dùng vật cứng thay bóng và luôn quan sát an toàn xung quanh trước khi ném."
            },
            {
              type: "quiz_visual",
              prompt: "Khi thực hiện động tác chạy nâng cao đùi, đùi của em nâng lên tạo góc thế nào với thân người?",
              visual: { kind: "emoji_scene", emojis: "🏃 💨 💪", caption: "Chạy nâng cao đùi" },
              options: [
                "Nâng đùi lên ngang thắt lưng (vuông góc với thân người)",
                "Kéo lê mũi chân sát mặt đất",
                "Đá chân ra phía sau chạm gót",
                "Đứng yên một chỗ không nhấc chân"
              ],
              answer: 0,
              explain: "Nâng đùi ngang thắt lưng giúp tăng sức mạnh cơ đùi và tốc độ chạy."
            }
          ]
        },
        {
          id: "g2_tc_s4",
          stageNum: 4,
          title: "Thử thách Boss: Đồng đội & Phòng tránh chấn thương",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "story_choice",
              prompt: "Trong trò chơi chạy tiếp sức đồng đội, một bạn trong tổ lỡ chạy hơi chậm làm tổ về sau. Em nên nói gì với bạn?",
              sceneEmoji: "🤝",
              character: "Đội Sóc Nâu",
              story: "Vòng chạy tiếp sức vừa kết thúc, bạn Tí có vẻ rất buồn vì mình chạy chậm.",
              choices: [
                {
                  text: "\"Không sao đâu Tí ơi, cậu đã cố hết sức rồi! Lần sau chúng mình cùng tập thêm nhé!\"",
                  correct: true,
                  outcome: "Tí mỉm cười nhẹ nhõm, cả đội ôm vai động viên nhau cực kỳ đoàn kết!"
                },
                {
                  text: "\"Tại cậu chạy chậm như rùa nên đội mới thua đấy!\"",
                  correct: false,
                  outcome: "Trách móc đồng đội sẽ làm mất tinh thần đoàn kết và khiến bạn buồn."
                },
                {
                  text: "Loại bạn Tí khỏi nhóm không cho chơi cùng nữa",
                  correct: false,
                  outcome: "Tinh thần thể thao cao thượng là cùng động viên nhau tiến bộ, không bỏ rơi bạn."
                }
              ],
              explain: "Tinh thần Fair-play (chơi đẹp) là đoàn kết, tôn trọng đối thủ và động viên đồng đội."
            },
            {
              type: "sort_baskets",
              prompt: "Xử lý khi bạn bị trầy xước đầu gối nhẹ trên sân tập: Việc NÊN làm hay KHÔNG nên làm?",
              baskets: [
                { id: "a", label: "Nên làm ngay", color: "#10B981", emoji: "🩹" },
                { id: "b", label: "Không nên làm", color: "#EF4444", emoji: "❌" }
              ],
              items: [
                { text: "Báo ngay cho thầy cô và vào phòng y tế rửa vết thương", bucket: "a" },
                { text: "Bôi đất cát lên vết xước cho cầm máu", bucket: "b" },
                { text: "Ngồi nghỉ ngơi chỗ râm mát", bucket: "a" },
                { text: "Tiếp tục chạy nhảy mạnh khi chân đang đau", bucket: "b" }
              ],
              explain: "Không tự ý bôi đất hay lá cây lạ lên vết thương; hãy báo ngay cho thầy cô hoặc nhân viên y tế."
            },
            {
              type: "quick_math_play",
              prompt: "Trong một trận đấu đá cầu, đội A ghi được 18 điểm, đội B ghi được 15 điểm. Hỏi tổng số điểm hai đội ghi được là bao nhiêu?",
              expression: "18 + 15 = ?",
              answer: "33",
              unit: "điểm",
              explain: "18 + 15 = 33 điểm! Thể thao vừa rèn sức khỏe vừa giúp chúng ta tính nhẩm thật nhanh."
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
      stages: [
        {
          id: "g2_hdtn_s1",
          stageNum: 1,
          title: "Khám phá bản thân & Tiết kiệm thông minh",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối ưu điểm của em với cách phát huy phù hợp:",
              pairs: [
                { left: "Viết chữ đẹp, sạch sẽ", right: "Tham gia thi Vở sạch chữ đẹp" },
                { left: "Khéo tay cắt dán", right: "Làm báo tường trang trí lớp" },
                { left: "Giọng đọc to, truyền cảm", right: "Làm người dẫn chương trình lớp" },
                { left: "Chăm chỉ tưới cây", right: "Phụ trách góc thiên nhiên của tổ" }
              ],
              explain: "Mỗi bạn nhỏ đều là một bông hoa riêng với tài năng đáng tự hào!"
            },
            {
              type: "story_choice",
              prompt: "Bố cho em 20 nghìn đồng tiền ăn vặt cuối tuần, nhưng trong nhà em vẫn còn bánh quy ngon. Em nên làm gì?",
              sceneEmoji: "🐷",
              character: "Sóc Nâu",
              story: "Sóc Nâu có một chú lợn đất tiết kiệm đặt trên bàn học.",
              choices: [
                {
                  text: "Bỏ vào lợn đất tiết kiệm để cuối năm mua sách truyện hoặc tặng quà sinh nhật mẹ",
                  correct: true,
                  outcome: "Tuyệt vời! Sóc Nâu biết phân biệt giữa \"cần thiết\" và \"muốn nhất thời\"."
                },
                {
                  text: "Chạy ngay ra cổng trường mua thật nhiều đồ chơi nhựa dễ hỏng",
                  correct: false,
                  outcome: "Mua những món đồ nhanh hỏng sẽ làm tiêu hết tiền mà không giữ được gì lâu dài."
                },
                {
                  text: "Vứt tờ tiền lung tung trong túi quần rồi làm rơi mất",
                  correct: false,
                  outcome: "Cần cất giữ tiền gọn gàng, trân trọng công sức lao động của bố mẹ."
                }
              ],
              explain: "Biết tiết kiệm và chi tiêu hợp lý từ nhỏ là kỹ năng sống cực kỳ quan trọng."
            },
            {
              type: "quick_math_play",
              prompt: "Trong lợn đất của em đã có 50 nghìn đồng, hôm nay em bỏ thêm 25 nghìn đồng tiền lì xì. Hỏi trong lợn đất có tất cả bao nhiêu nghìn đồng?",
              expression: "50 + 25 = ?",
              answer: "75",
              unit: "nghìn đồng",
              explain: "50 + 25 = 75 nghìn đồng! Số tiền tiết kiệm đang lớn lên từng ngày rồi."
            },
            {
              type: "sort_baskets",
              prompt: "Tập chi tiêu thông minh: Phân loại thứ Cần thiết phải mua và thứ Chỉ muốn mua thêm:",
              baskets: [
                {
                  id: "a",
                  label: "Cần thiết cho học tập",
                  color: "#10B981",
                  emoji: "📚"
                },
                {
                  id: "b",
                  label: "Mong muốn giải trí thêm",
                  color: "#EC4899",
                  emoji: "🪀"
                }
              ],
              items: [
                {
                  text: "Vở ô li mới khi đã viết hết vở cũ",
                  bucket: "a"
                },
                {
                  text: "Bút chì và cục tẩy bị mất",
                  bucket: "a"
                },
                {
                  text: "Bộ đồ chơi robot mới dù ở nhà đã có",
                  bucket: "b"
                },
                {
                  text: "Thanh kẹo màu sắc sặc sỡ",
                  bucket: "b"
                }
              ],
              explain: "Ưu tiên mua đồ dùng cần thiết trước rồi mới cân nhắc sở thích giúp em biết tiết kiệm thông minh."
            }
          ]
        },
        {
          id: "g2_hdtn_s2",
          stageNum: 2,
          title: "Tình bạn đẹp & Hợp tác nhóm",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "word_builder",
              prompt: "Ghép bí quyết giúp làm việc nhóm 4 bạn đạt kết quả cao nhất:",
              hint: "Biết lắng nghe và cùng chia sẻ công việc.",
              tokens: ["lắng nghe", "công việc.", "Cùng", "và", "chia sẻ"],
              answerOrder: ["Cùng", "lắng nghe", "và", "chia sẻ", "công việc."],
              joinWith: " ",
              explain: "\"Cùng lắng nghe và chia sẻ công việc.\" giúp cả nhóm phối hợp ăn ý như một đội vô địch."
            },
            {
              type: "story_choice",
              prompt: "Nhóm của em đang làm sản phẩm tái chế từ vỏ chai nhựa. Hai bạn bất đồng ý kiến về màu sơn. Em nên làm gì?",
              sceneEmoji: "🎨",
              character: "Nhóm Hoa Hướng Dương",
              story: "Bạn Mai thích sơn màu xanh, bạn Nam thích sơn màu vàng và cả hai đang tranh luận.",
              choices: [
                {
                  text: "Đề xuất kết hợp cả hai màu (vẽ họa tiết vàng trên nền xanh) hoặc biểu quyết công bằng",
                  correct: true,
                  outcome: "Ý kiến quá hay! Chiếc bình hoa phối hai màu xanh - vàng trông đẹp xuất sắc!"
                },
                {
                  text: "Bỏ mặc hai bạn tự cãi nhau rồi đi chỗ khác",
                  correct: false,
                  outcome: "Trong nhóm cần hỗ trợ hòa giải để cùng hoàn thành sản phẩm chung."
                },
                {
                  text: "Tự ý đổ cả hai lọ màu vào làm hỏng sản phẩm",
                  correct: false,
                  outcome: "Tự ý hành động khi chưa thống nhất sẽ gây mất đoàn kết."
                }
              ],
              explain: "Thương lượng hòa nhã và kết hợp ý tưởng giúp nhóm luôn vui vẻ, sáng tạo."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại hành động trong nhóm: Giúp nhóm đoàn kết hay Gây mất đoàn kết?",
              baskets: [
                { id: "a", label: "Giúp nhóm đoàn kết", color: "#8B5CF6", emoji: "🌟" },
                { id: "b", label: "Gây mất đoàn kết", color: "#EF4444", emoji: "💢" }
              ],
              items: [
                { text: "Nhận phần việc vừa sức và hoàn thành đúng hẹn", bucket: "a" },
                { text: "Chỉ ngồi chơi đẩy hết việc cho bạn", bucket: "b" },
                { text: "Khen ngợi ý tưởng hay của bạn", bucket: "a" },
                { text: "Ngắt lời khi bạn đang trình bày", bucket: "b" }
              ],
              explain: "Mỗi thành viên có trách nhiệm với phần việc của mình sẽ tạo nên tập thể vững mạnh."
            }
          ]
        },
        {
          id: "g2_hdtn_s3",
          stageNum: 3,
          title: "Quê hương tươi đẹp quanh em",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối các nét đẹp văn hóa - nghề truyền thống với sản phẩm nổi tiếng của quê hương Việt Nam:",
              pairs: [
                { left: "Làng gốm Bát Tràng", right: "Ấm chén, lọ hoa gốm sứ" },
                { left: "Làng lụa Vạn Phúc", right: "Vải lụa mềm mượt óng ả" },
                { left: "Làng tranh Đông Hồ", right: "Tranh dân gian in trên giấy điệp" },
                { left: "Vùng đồng bằng sông Cửu Long", right: "Vựa lúa và trái cây miệt vườn" }
              ],
              explain: "Mỗi vùng miền trên đất nước Việt Nam đều có nghề truyền thống và đặc sản đáng tự hào."
            },
            {
              type: "quiz_visual",
              prompt: "Khi đi tham quan di tích lịch sử, đền chùa hoặc danh lam thắng cảnh quê hương, em cần lưu ý điều gì?",
              visual: { kind: "emoji_scene", emojis: "🏯 🌳 📸", caption: "Bảo vệ di tích quê hương" },
              options: [
                "Giữ vệ sinh chung, không khắc tên hay vẽ bậy lên tường, cột đá",
                "Bẻ cành cây lưu niệm mang về",
                "Khắc tên mình lên thân cây cổ thụ",
                "Vứt rác vào gốc cây"
              ],
              answer: 0,
              explain: "Không vẽ bậy hay xả rác tại khu di tích là cách thể hiện tình yêu quê hương đất nước."
            },
            {
              type: "story_choice",
              prompt: "Gia đình em tổ chức dọn vệ sinh ngõ xóm vào sáng Chủ nhật cùng hàng xóm. Em có thể tham gia việc gì?",
              sceneEmoji: "🧹",
              character: "Bé và cô bác hàng xóm",
              story: "Mọi người trong khu phố đang hào hứng quét dọn và trồng hoa ven đường.",
              choices: [
                {
                  text: "Nhặt lá khô, thu gom chai nhựa và giúp tưới nước cho bồn hoa mới trồng",
                  correct: true,
                  outcome: "Con đường trở nên xanh sạch đẹp rực rỡ sắc hoa, ai cũng khen em ngoan!"
                },
                {
                  text: "Ở trong nhà đóng cửa xem tivi vì ngõ xóm không phải nhà mình",
                  correct: false,
                  outcome: "Con đường sạch đẹp là nơi em đi học mỗi ngày, góp sức nhỏ sẽ rất vui đấy."
                },
                {
                  text: "Đá đổ túi rác vừa gom xong",
                  correct: false,
                  outcome: "Phá hoại thành quả lao động của mọi người là hành động chưa đẹp."
                }
              ],
              explain: "Chung tay giữ sạch khu phố giúp tình làng nghĩa xóm thêm gắn bó."
            }
          ]
        },
        {
          id: "g2_hdtn_s4",
          stageNum: 4,
          title: "Thử thách Boss: Kế hoạch mùa hè an toàn",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Chuẩn bị cho kỳ nghỉ hè sắp tới: Hoạt động hè bổ ích an toàn hay Hành động nguy hiểm cần tránh?",
              baskets: [
                { id: "a", label: "Hoạt động bổ ích", color: "#10B981", emoji: "🌻" },
                { id: "b", label: "Nguy hiểm, cần tránh", color: "#EF4444", emoji: "🚨" }
              ],
              items: [
                { text: "Học bơi có thầy cô hướng dẫn, đọc sách", bucket: "a" },
                { text: "Tự ý rủ bạn ra sông hồ sâu tắm không có người lớn", bucket: "b" },
                { text: "Tham gia trại hè kỹ năng, về thăm ông bà", bucket: "a" },
                { text: "Chơi thả diều gần đường dây điện cao thế", bucket: "b" }
              ],
              explain: "Nghỉ hè thật vui khi em biết phòng tránh đuối nước, điện giật và tham gia các lớp kỹ năng!"
            },
            {
              type: "word_builder",
              prompt: "Ghép khẩu hiệu mùa hè rực rỡ của học sinh lớp 2:",
              hint: "Vui chơi nhưng vẫn nhớ ôn bài nhẹ nhàng và an toàn.",
              tokens: ["bổ ích.", "vui", "an toàn", "và", "Mùa hè"],
              answerOrder: ["Mùa hè", "vui", "an toàn", "và", "bổ ích."],
              joinWith: " ",
              explain: "\"Mùa hè vui an toàn và bổ ích.\" — Chúc các em có một kỳ nghỉ thật đáng nhớ!"
            },
            {
              type: "story_choice",
              prompt: "Trời sắp đổ cơn giông lớn kèm sấm sét khi em đang chơi ngoài sân. Em cần làm gì ngay lập tức?",
              sceneEmoji: "⛈️",
              character: "Sóc Nâu",
              story: "Bầu trời bỗng tối sầm, gió thổi mạnh và có tiếng sấm ì ầm.",
              choices: [
                {
                  text: "Nhanh chóng chạy vào trong nhà kín, đóng cửa sổ và tránh xa các thiết bị điện",
                  correct: true,
                  outcome: "An toàn tuyệt đối! Sóc Nâu ngồi yên trong nhà chờ cơn giông đi qua."
                },
                {
                  text: "Chạy tới trú dưới gốc cây to nhất ngoài sân",
                  correct: false,
                  outcome: "Trú dưới cây to khi có sấm sét cực kỳ nguy hiểm vì sét rất dễ đánh trúng cây cao!"
                },
                {
                  text: "Đứng giữa sân giơ ô có cán kim loại lên cao",
                  correct: false,
                  outcome: "Kim loại dẫn điện, tuyệt đối không cầm vật kim loại ngoài trời khi có sấm sét."
                }
              ],
              explain: "Khi có sấm sét, nơi an toàn nhất là ở trong nhà, tránh xa cây cao, cột điện và vùng nước trống."
            }
          ]
        }
      ]
    },
    {
      id: "tieng_anh",
      name: "Tiếng Anh (Làm quen)",
      icon: "english",
      color: "#0EA5E9",
      mandatory: false,
      stages: [
        {
          id: "g2_ta_s1",
          stageNum: 1,
          title: "Numbers 11–20 & My Classroom",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Đếm số quả bóng bay và chọn từ tiếng Anh đúng tương ứng với số 12 nhé!",
              speech: "Twelve balloons!",
              lang: "en",
              visual: { kind: "count", emoji: "🎈", count: 12 },
              options: ["Eleven", "Twelve", "Fifteen", "Twenty"],
              answer: 1,
              explain: "12 trong tiếng Anh là \"Twelve\"! (11: Eleven, 12: Twelve, 15: Fifteen, 20: Twenty)."
            },
            {
              type: "drag_match",
              prompt: "Nối các đồ vật trong lớp học tiếng Anh với nghĩa tiếng Việt:",
              speech: "Desk, Chair, Board, Notebook.",
              lang: "en",
              pairs: [
                { left: "Desk", right: "Bàn học sinh" },
                { left: "Chair", right: "Cái ghế ngồi" },
                { left: "Board", right: "Bảng lớp học" },
                { left: "Notebook", right: "Quyển vở ghi chép" }
              ],
              explain: "Desk (bàn), Chair (ghế), Board (bảng), Notebook (vở)."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu đếm bằng tiếng Anh: \"Có mười bốn quyển vở\"!",
              speech: "There are fourteen notebooks.",
              lang: "en",
              hint: "Bắt đầu bằng từ There.",
              tokens: ["fourteen", "There", "notebooks.", "are"],
              answerOrder: ["There", "are", "fourteen", "notebooks."],
              joinWith: " ",
              explain: "\"There are fourteen notebooks.\" nghĩa là \"Có 14 quyển vở\"."
            },
            {
              type: "sort_baskets",
              lang: "en",
              prompt: "Phân loại các số đếm tiếng Anh: Từ 11 đến 15 hay Từ 16 đến 20?",
              baskets: [
                {
                  id: "a",
                  label: "11 – 15",
                  color: "#0EA5E9",
                  emoji: "🔢"
                },
                {
                  id: "b",
                  label: "16 – 20",
                  color: "#8B5CF6",
                  emoji: "🎯"
                }
              ],
              items: [
                {
                  text: "eleven (11)",
                  bucket: "a"
                },
                {
                  text: "fourteen (14)",
                  bucket: "a"
                },
                {
                  text: "seventeen (17)",
                  bucket: "b"
                },
                {
                  text: "twenty (20)",
                  bucket: "b"
                }
              ],
              explain: "11–15 gồm eleven, twelve, thirteen, fourteen, fifteen; 16–20 gồm sixteen, seventeen, eighteen, nineteen, twenty."
            }
          ]
        },
        {
          id: "g2_ta_s2",
          stageNum: 2,
          title: "Yummy Food & Drinks",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại từ vựng tiếng Anh: Đồ ăn (Food) hay Đồ uống (Drinks)?",
              speech: "Bread, Milk, Banana, Water.",
              lang: "en",
              baskets: [
                { id: "a", label: "Food (Đồ ăn)", color: "#F59E0B", emoji: "🍞" },
                { id: "b", label: "Drinks (Đồ uống)", color: "#0EA5E9", emoji: "🥛" }
              ],
              items: [
                { text: "Bread (Bánh mì)", bucket: "a" },
                { text: "Milk (Sữa tươi)", bucket: "b" },
                { text: "Banana (Quả chuối)", bucket: "a" },
                { text: "Water (Nước lọc)", bucket: "b" }
              ],
              explain: "Bread và Banana là đồ ăn (Food); Milk và Water là đồ uống (Drinks)."
            },
            {
              type: "quiz_visual",
              prompt: "Nghe câu và chọn món ăn yêu thích đúng với nghĩa tiếng Anh: \"I'd like an apple, please!\"",
              speech: "I'd like an apple, please!",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "🍎 🍌 🍊", caption: "Trái cây tươi ngon" },
              options: ["Quả cam", "Quả chuối", "Quả táo", "Ly sữa"],
              answer: 2,
              explain: "\"Apple\" là quả táo! Câu \"I'd like an apple, please!\" là cách nói lịch sự khi muốn xin một quả táo."
            },
            {
              type: "story_choice",
              prompt: "Trong bữa ăn, bạn mời em uống nước cam: \"Would you like some orange juice?\". Nếu muốn nhận, em đáp thế nào?",
              speech: "Yes, please! Thank you!",
              lang: "en",
              sceneEmoji: "🧃",
              character: "Sóc Nâu & Anna",
              story: "Anna đang rót một ly nước cam mát lạnh mời Sóc Nâu.",
              choices: [
                {
                  text: "\"Yes, please! Thank you!\" (Vâng, cho mình xin nhé! Cảm ơn bạn!)",
                  correct: true,
                  outcome: "Anna vui vẻ đưa ly nước cam cho Sóc Nâu: \"Here you are!\"."
                },
                {
                  text: "\"Goodbye, see you!\"",
                  correct: false,
                  outcome: "\"Goodbye\" nghĩa là tạm biệt, không phù hợp để trả lời lời mời đâu."
                },
                {
                  text: "\"I am seven years old.\"",
                  correct: false,
                  outcome: "Câu này dùng để trả lời câu hỏi về tuổi tác."
                }
              ],
              explain: "Dùng \"Yes, please!\" khi đồng ý nhận lời mời và \"No, thanks!\" khi từ chối lịch sự."
            },
            {
              type: "word_builder",
              lang: "en",
              prompt: "Sắp xếp các từ tiếng Anh thành câu: \"Tôi thích sữa và bánh mì.\"",
              hint: "Bắt đầu bằng chủ ngữ \"I\".",
              tokens: [
                "bread.",
                "and",
                "like",
                "I",
                "milk"
              ],
              answerOrder: [
                "I",
                "like",
                "milk",
                "and",
                "bread."
              ],
              joinWith: " ",
              explain: "Câu hoàn chỉnh là: \"I like milk and bread.\" (Tôi thích sữa và bánh mì.)"
            }
          ]
        },
        {
          id: "g2_ta_s3",
          stageNum: 3,
          title: "Weather & Clothes",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối thời tiết tiếng Anh với trang phục phù hợp nhất:",
              speech: "It is sunny. It is rainy. It is cold.",
              lang: "en",
              pairs: [
                { left: "Sunny (Trời nắng)", right: "Hat & Sunglasses (Mũ & Kính râm)" },
                { left: "Rainy (Trời mưa)", right: "Raincoat (Áo mưa)" },
                { left: "Cold (Trời lạnh)", right: "Coat & Scarf (Áo khoác & Khăn)" },
                { left: "Windy (Trời nhiều gió)", right: "Kite (Thả diều)" }
              ],
              explain: "Sunny (nắng), Rainy (mưa), Cold (lạnh), Windy (gió) là 4 từ vựng thời tiết phổ biến."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu nói về thời tiết hôm nay bằng tiếng Anh:",
              speech: "It is sunny today!",
              lang: "en",
              hint: "Hôm nay trời có nắng!",
              tokens: ["today!", "It", "sunny", "is"],
              answerOrder: ["It", "is", "sunny", "today!"],
              joinWith: " ",
              explain: "\"It is sunny today!\" nghĩa là \"Hôm nay trời nắng đẹp!\""
            },
            {
              type: "quiz_visual",
              prompt: "Đôi giày trong tiếng Anh gọi là gì?",
              speech: "Put on your shoes!",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "👟 🧦 🎒", caption: "Chuẩn bị đi học" },
              options: ["Shirt", "Shoes", "Hat", "Dress"],
              answer: 1,
              explain: "\"Shoes\" nghĩa là đôi giày! (Shirt: áo sơ mi, Hat: mũ, Dress: váy)."
            },
            {
              type: "story_choice",
              lang: "en",
              prompt: "Hôm nay trời mưa to: \"It is rainy today!\". Sóc Nâu nên mang theo món đồ nào khi ra ngoài?",
              sceneEmoji: "🌧️",
              character: "Sóc Nâu",
              story: "Looking out of the window, Sóc Nâu sees heavy rain falling down.",
              choices: [
                {
                  text: "Wear a raincoat and carry an umbrella.",
                  correct: true,
                  outcome: "Great choice! A raincoat (áo mưa) and an umbrella (cái ô) keep you dry."
                },
                {
                  text: "Wear sunglasses and shorts only.",
                  correct: false,
                  outcome: "Sunglasses are for sunny days, not heavy rain!"
                },
                {
                  text: "Run outside without shoes or coat.",
                  correct: false,
                  outcome: "You will get wet and catch a cold!"
                }
              ],
              explain: "Khi trời mưa (rainy), ta cần mặc áo mưa (raincoat) hoặc che ô (umbrella)."
            }
          ]
        },
        {
          id: "g2_ta_s4",
          stageNum: 4,
          title: "Thử thách Boss: Activities & Feelings",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối các động từ chỉ hoạt động vui chơi bằng tiếng Anh với nghĩa tiếng Việt:",
              speech: "Run, Jump, Sing, Read.",
              lang: "en",
              pairs: [
                { left: "Run", right: "Chạy bộ" },
                { left: "Jump", right: "Nhảy lên" },
                { left: "Sing", right: "Ca hát" },
                { left: "Read", right: "Đọc sách" }
              ],
              explain: "Run (chạy), Jump (nhảy), Sing (hát), Read (đọc) là các động từ rất hay gặp."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu nói \"Tôi có thể nhảy cao!\" bằng tiếng Anh:",
              speech: "I can jump high!",
              lang: "en",
              hint: "Dùng từ chỉ khả năng 'can'.",
              tokens: ["jump", "I", "high!", "can"],
              answerOrder: ["I", "can", "jump", "high!"],
              joinWith: " ",
              explain: "\"I can jump high!\" nghĩa là \"Tôi có thể nhảy cao!\" — Dùng \"can\" để nói về khả năng của mình."
            },
            {
              type: "story_choice",
              prompt: "Em vừa đạt 10 điểm môn Toán và rất vui sướng. Khi bạn hỏi \"How are you today?\", em sẽ trả lời thế nào?",
              speech: "I am very happy!",
              lang: "en",
              sceneEmoji: "😄",
              character: "Sóc Nâu",
              story: "Sóc Nâu đang tung tăng với bảng điểm 10 rực rỡ.",
              choices: [
                {
                  text: "\"I am very happy!\" (Tớ rất vui!)",
                  correct: true,
                  outcome: "\"That's great!\" — Bạn bè cùng vỗ tay chúc mừng Sóc Nâu!"
                },
                {
                  text: "\"I am sad!\" (Tớ buồn lắm!)",
                  correct: false,
                  outcome: "\"Sad\" nghĩa là buồn bã, không đúng với tâm trạng vui mừng lúc này."
                },
                {
                  text: "\"I am sleepy!\" (Tớ buồn ngủ!)",
                  correct: false,
                  outcome: "\"Sleepy\" nghĩa là buồn ngủ đấy!"
                }
              ],
              explain: "Happy (vui), Sad (buồn), Sleepy (buồn ngủ), Hungry (đói bụng) là những từ chỉ cảm xúc quen thuộc."
            },
            {
              type: "quiz_visual",
              lang: "en",
              prompt: "Sau khi chạy chơi rất khát nước, em nói cảm giác của mình bằng từ tiếng Anh nào?",
              speech: "I am thirsty!",
              visual: {
                kind: "emoji_scene",
                emojis: "💧🥤🏃",
                caption: "Feelings"
              },
              options: [
                "happy",
                "thirsty",
                "sleepy",
                "cold"
              ],
              answer: 1,
              explain: "\"Thirsty\" nghĩa là khát nước; \"happy\" là vui vẻ; \"sleepy\" là buồn ngủ; \"cold\" là lạnh."
            }
          ]
        }
      ]
    }
  ]
};
