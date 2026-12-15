window.DAO_DATA = window.DAO_DATA || {};
window.DAO_DATA.grades = window.DAO_DATA.grades || {};

window.DAO_DATA.grades[1] = {
  id: 1,
  name: "Đảo Khởi Đầu — Lớp 1",
  shortName: "Lớp 1",
  mascot: "./assets/mascots/mascot_tho_lop1.jpg",
  mascotName: "Thỏ Bông",
  themeColor: "#FF6B8B",
  bgSoft: "#FFF0F4",
  tagline: "Cùng Thỏ Bông làm quen chữ cái, con số đầu đời và thế giới quanh em!",
  subjects: [
    {
      id: "toan",
      name: "Toán học",
      icon: "math",
      color: "#3B82F6",
      mandatory: true,
      stages: [
        {
          id: "g1_toan_s1",
          stageNum: 1,
          title: "Khu vườn số đếm 0 – 10",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Thỏ Bông hái được mấy quả táo đỏ trên cây thế nhỉ?",
              speech: "Thỏ Bông hái được mấy quả táo đỏ trên cây thế nhỉ?",
              visual: { kind: "count", emoji: "🍎", count: 7 },
              options: ["5 quả táo", "6 quả táo", "7 quả táo", "8 quả táo"],
              answer: 2,
              explain: "Đếm lần lượt từ 1 đến 7: có tất cả 7 quả táo đỏ thật ngon!"
            },
            {
              type: "sort_baskets",
              prompt: "Em hãy phân loại các số sau vào đúng giỏ: Bé hơn 5 và Từ 5 trở lên.",
              baskets: [
                { id: "a", label: "Bé hơn 5", color: "#3B82F6", emoji: "🧺" },
                { id: "b", label: "Từ 5 trở lên", color: "#10B981", emoji: "🌟" }
              ],
              items: [
                { text: "Số 2", bucket: "a" },
                { text: "Số 8", bucket: "b" },
                { text: "Số 4", bucket: "a" },
                { text: "Số 6", bucket: "b" }
              ],
              explain: "Các số 0, 1, 2, 3, 4 bé hơn 5; còn 5, 6, 7, 8, 9, 10 từ 5 trở lên."
            },
            {
              type: "quick_math_play",
              prompt: "Trong giỏ có 4 củ cà rốt, Thỏ Bông thêm 3 củ nữa. Hỏi có tất cả mấy củ?",
              expression: "4 + 3 = ?",
              visual: { kind: "count", emoji: "🥕", count: 4, groupB: { emoji: "🥕", count: 3, op: "+" } },
              answer: "7",
              unit: "củ",
              explain: "4 thêm 3 bằng 7. Vậy 4 + 3 = 7 củ cà rốt!"
            },
            {
              type: "quiz_visual",
              prompt: "Đếm số ngôi sao lấp lánh dưới đây. Có tất cả bao nhiêu ngôi sao?",
              visual: {
                kind: "count",
                emoji: "⭐",
                count: 8
              },
              options: [
                "6 ngôi sao",
                "7 ngôi sao",
                "8 ngôi sao",
                "9 ngôi sao"
              ],
              answer: 2,
              explain: "Đếm lần lượt từ 1 đến 8: có tất cả 8 ngôi sao vàng lấp lánh!"
            }
          ]
        },
        {
          id: "g1_toan_s2",
          stageNum: 2,
          title: "Phép trừ & Thế giới hình khối",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quick_math_play",
              prompt: "Trên cành có 9 chú chim, 4 chú bay đi. Còn lại mấy chú chim?",
              expression: "9 - 4 = ?",
              visual: { kind: "count", emoji: "🐦", count: 9, groupB: { emoji: "🐦", count: 4, op: "-" } },
              answer: "5",
              unit: "chú chim",
              explain: "9 bớt 4 còn 5. Vậy trên cành còn lại 5 chú chim."
            },
            {
              type: "quiz_visual",
              prompt: "Hình nào dưới đây có 3 cạnh và 3 góc nhọn?",
              visual: { kind: "shapes", shape: "triangle", color: "#F59E0B", label: "Hình gì đây?" },
              options: ["Hình tròn", "Hình tam giác", "Hình vuông", "Hình chữ nhật"],
              answer: 1,
              explain: "Hình tam giác luôn có đúng 3 cạnh thẳng và 3 đỉnh nhọn."
            },
            {
              type: "drag_match",
              prompt: "Em hãy nối mỗi đồ vật quen thuộc với đúng dạng hình học của nó nhé!",
              pairs: [
                { left: "Khối rubik", right: "Khối lập phương" },
                { left: "Mặt đồng hồ tròn", right: "Hình tròn" },
                { left: "Quyển vở viết", right: "Hình chữ nhật" },
                { left: "Biển báo nguy hiểm", right: "Hình tam giác" }
              ],
              explain: "Các đồ vật quanh ta đều mang dáng dấp của hình vuông, tròn, tam giác, chữ nhật hoặc khối lập phương."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các đồ vật quen thuộc theo dạng hình khối của chúng nhé:",
              baskets: [
                {
                  id: "a",
                  label: "Khối lập phương",
                  color: "#3B82F6",
                  emoji: "🧊"
                },
                {
                  id: "b",
                  label: "Khối hộp chữ nhật",
                  color: "#10B981",
                  emoji: "📦"
                }
              ],
              items: [
                {
                  text: "Con xúc xắc",
                  bucket: "a"
                },
                {
                  text: "Hộp phấn vuông 6 mặt đều nhau",
                  bucket: "a"
                },
                {
                  text: "Quyển sách giáo khoa",
                  bucket: "b"
                },
                {
                  text: "Hộp bút hình chữ nhật",
                  bucket: "b"
                }
              ],
              explain: "Khối lập phương có 6 mặt đều là hình vuông bằng nhau (như xúc xắc), còn hộp bút, quyển sách thường có dạng khối hộp chữ nhật."
            }
          ]
        },
        {
          id: "g1_toan_s3",
          stageNum: 3,
          title: "Chinh phục số đến 100",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quick_math_play",
              prompt: "Tính nhẩm nhanh phép cộng không nhớ sau đây:",
              expression: "34 + 12 = ?",
              answer: "46",
              unit: "",
              explain: "Cộng hàng đơn vị: 4 + 2 = 6; cộng hàng chục: 3 + 1 = 4. Kết quả là 46!"
            },
            {
              type: "sort_baskets",
              prompt: "Em hãy phân loại các số dưới đây thành Số tròn chục và Số có hàng đơn vị khác 0.",
              baskets: [
                { id: "a", label: "Số tròn chục", color: "#8B5CF6", emoji: "🔟" },
                { id: "b", label: "Không tròn chục", color: "#EC4899", emoji: "🔢" }
              ],
              items: [
                { text: "30", bucket: "a" },
                { text: "45", bucket: "b" },
                { text: "80", bucket: "a" },
                { text: "62", bucket: "b" }
              ],
              explain: "Số tròn chục có chữ số tận cùng bên phải là 0 như 10, 20, 30, 80."
            },
            {
              type: "quick_math_play",
              prompt: "Tính nhẩm nhanh phép trừ không nhớ:",
              expression: "68 - 25 = ?",
              answer: "43",
              unit: "",
              explain: "8 trừ 5 bằng 3; 6 trừ 2 bằng 4. Vậy 68 - 25 = 43!"
            },
            {
              type: "drag_match",
              prompt: "Nối mỗi số có hai chữ số với cấu tạo chục và đơn vị đúng:",
              pairs: [
                {
                  left: "25",
                  right: "2 chục và 5 đơn vị"
                },
                {
                  left: "40",
                  right: "4 chục và 0 đơn vị"
                },
                {
                  left: "73",
                  right: "7 chục và 3 đơn vị"
                },
                {
                  left: "91",
                  right: "9 chục và 1 đơn vị"
                }
              ],
              explain: "Trong số có hai chữ số, chữ số đứng trước chỉ số chục, chữ số đứng sau chỉ số đơn vị."
            }
          ]
        },
        {
          id: "g1_toan_s4",
          stageNum: 4,
          title: "Thử thách Boss: Đồng hồ & Đo lường",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Quan sát mặt đồng hồ, bây giờ là mấy giờ đúng?",
              visual: { kind: "clock", hour: 8, minute: 0 },
              options: ["7 giờ", "8 giờ", "9 giờ", "12 giờ"],
              answer: 1,
              explain: "Kim ngắn chỉ số 8, kim dài chỉ đúng số 12 nghĩa là 8 giờ đúng!"
            },
            {
              type: "story_choice",
              prompt: "Thỏ Bông muốn đo chiều dài chiếc bút chì của mình. Nên dùng đơn vị và dụng cụ nào chính xác nhất?",
              sceneEmoji: "📏",
              character: "Thỏ Bông",
              story: "Thỏ Bông có một cây bút chì mới và muốn biết nó dài bao nhiêu để viết vào vở.",
              choices: [
                {
                  text: "Dùng thước kẻ có vạch chia xăng-ti-mét (cm)",
                  correct: true,
                  outcome: "Tuyệt vời! Đặt vạch số 0 trùng với đầu bút chì, Thỏ Bông đo được chính xác 15 cm."
                },
                {
                  text: "Dùng đồng hồ để đo chiều dài bút chì",
                  correct: false,
                  outcome: "Ồ, đồng hồ dùng để xem giờ chứ không đo độ dài đâu nhé!"
                },
                {
                  text: "Ước chừng bằng bước chân của mình",
                  correct: false,
                  outcome: "Bút chì nhỏ hơn bước chân rất nhiều, đo bằng bước chân sẽ không chính xác."
                }
              ],
              explain: "Đo độ dài các vật nhỏ như bút chì, quyển vở ta dùng thước kẻ với đơn vị xăng-ti-mét (cm)."
            },
            {
              type: "quick_math_play",
              prompt: "Lan có 24 nhãn vở, Lan tặng bạn 10 nhãn vở. Hỏi Lan còn lại bao nhiêu nhãn vở?",
              expression: "24 - 10 = ?",
              answer: "14",
              unit: "nhãn vở",
              explain: "Lấy 24 trừ đi 10 còn 14 nhãn vở. Rất giỏi!"
            },
            {
              type: "quiz_visual",
              prompt: "Quan sát đồng hồ lúc Thỏ Bông bắt đầu giờ đọc truyện buổi chiều. Đồng hồ chỉ mấy giờ đúng?",
              visual: {
                kind: "clock",
                hour: 3,
                minute: 0
              },
              options: [
                "2 giờ",
                "3 giờ",
                "6 giờ",
                "12 giờ"
              ],
              answer: 1,
              explain: "Kim ngắn chỉ số 3, kim dài chỉ đúng số 12 là 3 giờ đúng!"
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
          id: "g1_tv_s1",
          stageNum: 1,
          title: "Âm chữ & Thanh điệu đầu đời",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "drag_match",
              prompt: "Em hãy ghép đúng chữ cái với tiếng bắt đầu bằng âm đó nhé!",
              pairs: [
                { left: "Âm b", right: "bà" },
                { left: "Âm m", right: "mẹ" },
                { left: "Âm c", right: "cá" },
                { left: "Âm đ", right: "đỏ" }
              ],
              explain: "Âm b trong bà, âm m trong mẹ, âm c trong cá, âm đ trong đỏ."
            },
            {
              type: "word_builder",
              prompt: "Ghép các tiếng sau thành một từ chỉ người thân trong gia đình:",
              hint: "Người sinh ra bố hoặc mẹ của em.",
              tokens: ["bà", "ông"],
              answerOrder: ["ông", "bà"],
              joinWith: " ",
              explain: "Ghép đúng là \"ông bà\" — những người thân yêu luôn chăm sóc gia đình."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các tiếng sau theo dấu thanh: Dấu sắc hay Dấu huyền?",
              baskets: [
                { id: "a", label: "Có dấu sắc (´)", color: "#EF4444", emoji: "🔺" },
                { id: "b", label: "Có dấu huyền (`)", color: "#3B82F6", emoji: "🔹" }
              ],
              items: [
                { text: "lá", bucket: "a" },
                { text: "cò", bucket: "b" },
                { text: "cá", bucket: "a" },
                { text: "bà", bucket: "b" }
              ],
              explain: "Tiếng \"lá\", \"cá\" mang dấu sắc; tiếng \"cò\", \"bà\" mang dấu huyền."
            },
            {
              type: "quiz_visual",
              prompt: "Tiếng nào dưới đây mang thanh ngã (~)?",
              visual: {
                kind: "emoji_scene",
                emojis: "🪵🌲🌊",
                caption: "Nhận biết dấu thanh"
              },
              options: [
                "cái bàn",
                "ngôi nhà",
                "gỗ quý",
                "quyển vở"
              ],
              answer: 2,
              explain: "Tiếng \"gỗ\" có thanh ngã (~); \"cái\", \"quyển\" có thanh sắc/hỏi; \"nhà\" có thanh huyền."
            }
          ]
        },
        {
          id: "g1_tv_s2",
          stageNum: 2,
          title: "Bí kíp chính tả c/k, g/gh, ng/ngh",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Nhớ quy tắc vàng: Đứng trước e, ê, i thì dùng k, gh, ngh! Hãy xếp đúng giỏ nhé.",
              baskets: [
                { id: "a", label: "Dùng k / gh / ngh", color: "#10B981", emoji: "✨" },
                { id: "b", label: "Dùng c / g / ng", color: "#F59E0B", emoji: "✏️" }
              ],
              items: [
                { text: "...ẻ vở (kẻ / kẻ)", bucket: "a" },
                { text: "...à trống (gà / ghà)", bucket: "b" },
                { text: "...ế gỗ (ghế / gế)", bucket: "a" },
                { text: "...ô đồng (ngô / nghô)", bucket: "b" }
              ],
              explain: "Trước e, ê, i ta viết k, gh, ngh (kẻ, ghế, nghệ). Trước a, o, ô, ơ, u, ư ta viết c, g, ng (cá, gà, ngô)."
            },
            {
              type: "quiz_visual",
              prompt: "Từ nào dưới đây viết ĐÚNG chính tả?",
              visual: { kind: "emoji_scene", emojis: "🎨 🖍️", caption: "Bé tập viết đúng chính tả" },
              options: ["củ nghê", "củ nghệ", "kủ nghệ", "củ ngệ"],
              answer: 1,
              explain: "Âm đứng trước \"ê\" phải dùng \"ngh\", nên \"củ nghệ\" là cách viết đúng."
            },
            {
              type: "word_builder",
              prompt: "Ghép thành tên một loài cá có âm \"gh\" hoặc \"ng\" thật đúng:",
              hint: "Con vật sống dưới nước, kêu ó o là gà, còn ăn cỏ trên đồng là nghé.",
              tokens: ["con", "nghé", "non"],
              answerOrder: ["con", "nghé", "non"],
              joinWith: " ",
              explain: "Tiếng \"nghé\" có âm \"ngh\" đứng trước \"e\": \"con nghé non\"!"
            },
            {
              type: "drag_match",
              prompt: "Nối chữ cái đứng đầu đúng với phần vần để tạo thành từ viết chuẩn chính tả:",
              pairs: [
                {
                  left: "ngh",
                  right: "ỉ hè"
                },
                {
                  left: "gh",
                  right: "ế gỗ"
                },
                {
                  left: "k",
                  right: "ẹo ngọt"
                },
                {
                  left: "g",
                  right: "à trống"
                }
              ],
              explain: "Quy tắc chính tả: k, gh, ngh đứng trước e, ê, i; còn c, g, ng đứng trước các âm còn lại."
            }
          ]
        },
        {
          id: "g1_tv_s3",
          stageNum: 3,
          title: "Vần hay & Vốn từ quanh em",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "word_builder",
              prompt: "Sắp xếp các tiếng sau thành cụm từ nói về ngôi trường thân yêu:",
              hint: "Nơi có cô giáo và bạn bè.",
              tokens: ["yêu", "em", "trường", "mái"],
              answerOrder: ["mái", "trường", "em", "yêu"],
              joinWith: " ",
              explain: "Cụm từ đúng là \"mái trường em yêu\"!"
            },
            {
              type: "drag_match",
              prompt: "Nối các tiếng có chứa vần giống nhau thành cặp vần ăn ý:",
              pairs: [
                { left: "bàn", right: "đàn (vần an)" },
                { left: "hoa", right: "loa (vần oa)" },
                { left: "vườn", right: "lượn (vần ươn)" },
                { left: "chăm", right: "tăm (vần ăm)" }
              ],
              explain: "Nhận diện đúng vần giúp em đọc trơn và viết chính tả thật nhanh."
            },
            {
              type: "quiz_visual",
              prompt: "Chọn từ viết đúng tên của loài hoa nở rộ vào mùa hè trên sân trường:",
              visual: { kind: "emoji_scene", emojis: "🌺 ☀️ 🏫", caption: "Sân trường mùa hè rực sắc đỏ" },
              options: ["hoa phượng", "hoa pượng", "hoa phượn", "hoa phương"],
              answer: 0,
              explain: "\"Hoa phượng\" mang vần \"ương\" và dấu nặng — loài hoa báo hiệu mùa hè tới."
            },
            {
              type: "sort_baskets",
              prompt: "Xếp các tiếng sau vào đúng giỏ chứa vần \"an\" hoặc vần \"ang\":",
              baskets: [
                {
                  id: "a",
                  label: "Chứa vần an",
                  color: "#F59E0B",
                  emoji: "🌼"
                },
                {
                  id: "b",
                  label: "Chứa vần ang",
                  color: "#0EA5E9",
                  emoji: "🌤️"
                }
              ],
              items: [
                {
                  text: "bạn bè",
                  bucket: "a"
                },
                {
                  text: "cái bàn",
                  bucket: "a"
                },
                {
                  text: "ánh nắng vàng",
                  bucket: "b"
                },
                {
                  text: "bảng đen",
                  bucket: "b"
                }
              ],
              explain: "Các tiếng \"bạn\", \"bàn\" có vần an; các tiếng \"vàng\", \"bảng\" có vần ang."
            }
          ]
        },
        {
          id: "g1_tv_s4",
          stageNum: 4,
          title: "Thử thách Boss: Câu văn hay & Đọc hiểu",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "word_builder",
              prompt: "Sắp xếp các từ sau thành một câu hoàn chỉnh và có nghĩa:",
              hint: "Câu kể về bạn nhỏ rất chăm chỉ.",
              tokens: ["chỉ.", "Bé", "rất", "học", "chăm"],
              answerOrder: ["Bé", "học", "rất", "chăm", "chỉ."],
              joinWith: " ",
              explain: "Câu đúng là: \"Bé học rất chăm chỉ.\" Chữ cái đầu câu viết hoa và cuối câu có dấu chấm!"
            },
            {
              type: "story_choice",
              prompt: "Em lỡ tay làm rơi quyển sách của bạn cùng bàn xuống đất. Em nên nói câu gì?",
              sceneEmoji: "📘",
              character: "Bạn Minh",
              story: "Trong giờ ra chơi, tay em vô tình quẹt làm rơi quyển truyện của bạn Minh xuống sàn.",
              choices: [
                {
                  text: "\"Mình xin lỗi Minh nhé, để mình nhặt lên giúp cậu!\"",
                  correct: true,
                  outcome: "Bạn Minh mỉm cười vui vẻ và hai bạn cùng đọc truyện thật vui."
                },
                {
                  text: "Quay mặt đi chỗ khác như không biết gì",
                  correct: false,
                  outcome: "Làm rơi đồ của bạn mà không nhặt giúp sẽ khiến bạn buồn đấy."
                },
                {
                  text: "\"Tại cậu để sách ở mép bàn đấy!\"",
                  correct: false,
                  outcome: "Đổ lỗi cho bạn không phải là lời nói lịch sự đâu."
                }
              ],
              explain: "Khi vô tình làm phiền người khác, lời xin lỗi chân thành và hành động giúp đỡ luôn là đẹp nhất."
            },
            {
              type: "quiz_visual",
              prompt: "Cuối câu hỏi ta thường đặt dấu câu nào?",
              visual: { kind: "emoji_scene", emojis: "❓ 📝", caption: "Bạn tên là gì..." },
              options: ["Dấu chấm (.)", "Dấu phẩy (,)", "Dấu chấm hỏi (?)", "Dấu gạch ngang (-)"],
              answer: 2,
              explain: "Khi viết câu hỏi, ta luôn đặt dấu chấm hỏi (?) ở cuối câu."
            },
            {
              type: "story_choice",
              prompt: "Đọc đoạn ngắn: \"Sáng chủ nhật, nắng vàng trải khắp sân. Bé Na phụ mẹ tưới khóm hoa hồng trước hiên.\" Bé Na là người thế nào?",
              sceneEmoji: "🌺",
              character: "Bé Na",
              story: "Bé Na tranh thủ sáng chủ nhật không phải đi học để phụ giúp mẹ chăm sóc vườn hoa nhỏ.",
              choices: [
                {
                  text: "Bé Na rất chăm chỉ và biết giúp đỡ mẹ việc nhà.",
                  correct: true,
                  outcome: "Chính xác! Em đã hiểu đúng nội dung câu chuyện về sự chăm chỉ của Bé Na."
                },
                {
                  text: "Bé Na mải ngủ nướng đến tận trưa.",
                  correct: false,
                  outcome: "Trong đoạn văn, Bé Na dậy từ sáng chủ nhật để phụ mẹ tưới hoa đấy nhé!"
                },
                {
                  text: "Bé Na làm gãy hết cành hoa hồng.",
                  correct: false,
                  outcome: "Bé Na tưới nước chăm sóc hoa chứ không làm hỏng hoa đâu."
                }
              ],
              explain: "Đọc kỹ từng câu trong đoạn ngắn giúp em nắm đúng nhân vật và hành động chính."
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
          id: "g1_tnxh_s1",
          stageNum: 1,
          title: "Gia đình yêu thương & An toàn ở nhà",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Hãy phân loại những đồ vật trong nhà: An toàn cho bé tự dùng và Nguy hiểm cần tránh xa!",
              baskets: [
                { id: "a", label: "An toàn cho bé", color: "#10B981", emoji: "🧸" },
                { id: "b", label: "Nguy hiểm, tránh xa", color: "#EF4444", emoji: "⚠️" }
              ],
              items: [
                { text: "Gấu bông, sách truyện", bucket: "a" },
                { text: "Dao sắc, kéo nhọn", bucket: "b" },
                { text: "Bàn chải đánh răng", bucket: "a" },
                { text: "Ổ cắm điện, bật lửa", bucket: "b" }
              ],
              explain: "Các em tuyệt đối không nghịch dao nhọn, bật lửa hay chạm tay vào ổ cắm điện nhé!"
            },
            {
              type: "drag_match",
              prompt: "Nối việc làm phù hợp giúp đỡ gia đình với thành viên trong nhà:",
              pairs: [
                { left: "Quét nhà sạch sẽ", right: "Giúp đỡ bố mẹ" },
                { left: "Xếp gọn đồ chơi", right: "Tự giác giữ ngăn nắp" },
                { left: "Lấy nước mời ông bà", right: "Kính trọng người lớn" },
                { left: "Chơi ngoan với em nhỏ", right: "Yêu thương anh chị em" }
              ],
              explain: "Mỗi việc nhỏ em làm đều mang lại niềm vui ấm áp cho cả gia đình."
            },
            {
              type: "story_choice",
              prompt: "Thấy sàn nhà tắm bị đổ nước trơn trượt, Thỏ Bông nên làm gì?",
              sceneEmoji: "🚿",
              character: "Thỏ Bông",
              story: "Thỏ Bông bước vào nhà tắm và thấy có vũng nước xà phòng trên nền gạch.",
              choices: [
                {
                  text: "Báo người lớn lau khô hoặc lấy khăn lau sạch rồi mới đi vào",
                  correct: true,
                  outcome: "Thật an toàn! Không ai bị trượt ngã nhờ sự cẩn thận của Thỏ Bông."
                },
                {
                  text: "Chạy thật nhanh qua vũng nước để thử độ trơn",
                  correct: false,
                  outcome: "Ui da! Chạy trên sàn ướt rất dễ trượt ngã và bị đau đấy."
                },
                {
                  text: "Đổ thêm nước ra cho mát",
                  correct: false,
                  outcome: "Đổ thêm nước sẽ làm sàn càng trơn và nguy hiểm hơn."
                }
              ],
              explain: "Giữ sàn nhà tắm khô ráo giúp cả gia đình phòng tránh té ngã."
            },
            {
              type: "quiz_visual",
              prompt: "Khi nhìn thấy dây điện bị sờn rách vỏ nhựa trong nhà, bé Lớp 1 cần làm gì?",
              visual: {
                kind: "emoji_scene",
                emojis: "⚡🔌🚫",
                caption: "An toàn điện trong gia đình"
              },
              options: [
                "Tự lấy băng dính quấn lại ngay",
                "Đứng tránh xa và báo ngay cho bố mẹ biết",
                "Chạm tay vào xem có giật không",
                "Lấy nước lau sạch đoạn dây bị hở"
              ],
              answer: 1,
              explain: "Tuyệt đối không tự chạm vào dây điện hở hoặc dùng nước gần thiết bị điện; phải báo ngay cho người lớn xử lý."
            }
          ]
        },
        {
          id: "g1_tnxh_s2",
          stageNum: 2,
          title: "Trường học thân thiện",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Khi nghe tiếng trống báo giờ vào lớp, học sinh cần làm gì?",
              visual: { kind: "emoji_scene", emojis: "🏫 🔔 🎒", caption: "Tùng! Tùng! Tùng! Giờ vào lớp" },
              options: [
                "Chạy tiếp ngoài sân trường",
                "Nhanh chóng xếp hàng vào lớp ổn định chỗ ngồi",
                "Ngồi lại căng-tin ăn vặt",
                "Trèo lên cây hái lá"
              ],
              answer: 1,
              explain: "Vào lớp đúng giờ giúp em không bỏ lỡ bài học hay của thầy cô."
            },
            {
              type: "drag_match",
              prompt: "Nối đúng tên khu vực trong trường học với hoạt động diễn ra ở đó:",
              pairs: [
                { left: "Thư viện", right: "Đọc sách yên lặng" },
                { left: "Phòng y tế", right: "Chăm sóc khi bị mệt" },
                { left: "Sân trường", right: "Tập thể dục, vui chơi" },
                { left: "Lớp học", right: "Nghe giảng, viết bài" }
              ],
              explain: "Biết rõ các phòng chức năng giúp em dễ dàng tìm kiếm hỗ trợ khi ở trường."
            },
            {
              type: "story_choice",
              prompt: "Giờ ra chơi, em nhìn thấy một vỏ hộp sữa nằm giữa hành lang lớp học. Em sẽ làm gì?",
              sceneEmoji: "🧃",
              character: "Em và bạn",
              story: "Trên hành lang sạch đẹp bỗng có một vỏ hộp sữa ai đó đánh rơi.",
              choices: [
                {
                  text: "Nhặt lên bỏ vào thùng rác rồi rửa tay sạch sẽ",
                  correct: true,
                  outcome: "Hoan hô! Hành lang trường em lại sạch tinh tươm rồi."
                },
                {
                  text: "Đá vỏ hộp sữa ra góc khuất cho đỡ thấy",
                  correct: false,
                  outcome: "Đá rác sang chỗ khác vẫn làm trường bị bẩn đó em."
                },
                {
                  text: "Bước qua và mặc kệ",
                  correct: false,
                  outcome: "Nếu ai cũng mặc kệ thì sân trường sẽ đầy rác mất."
                }
              ],
              explain: "Bỏ rác đúng nơi quy định giúp lớp học xanh - sạch - đẹp."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu nhắc nhở giữ gìn lớp học sạch sẽ mỗi ngày:",
              hint: "Không vứt rác bừa bãi trong lớp.",
              tokens: [
                "bỏ rác",
                "Chúng em",
                "quy định",
                "đúng nơi"
              ],
              answerOrder: [
                "Chúng em",
                "bỏ rác",
                "đúng nơi",
                "quy định"
              ],
              joinWith: " ",
              explain: "Mỗi bạn nhỏ đều bỏ rác vào thùng sẽ giúp lớp học luôn thoáng mát, sạch đẹp!"
            }
          ]
        },
        {
          id: "g1_tnxh_s3",
          stageNum: 3,
          title: "Cây xanh & Thế giới động vật",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối các bộ phận chính của cây xanh với vai trò của chúng:",
              pairs: [
                { left: "Rễ cây", right: "Hút nước và giữ cây đứng vững" },
                { left: "Thân cây", right: "Nâng đỡ cành lá" },
                { left: "Lá cây", right: "Tạo thức ăn cho cây nhờ ánh nắng" },
                { left: "Hoa và quả", right: "Tạo hạt cho cây mới mọc lên" }
              ],
              explain: "Một cây xanh đầy đủ thường có rễ, thân, lá, hoa và quả."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các con vật sau: Vật nuôi thân quen ở nhà hay Động vật sống trong rừng?",
              baskets: [
                { id: "a", label: "Vật nuôi ở nhà", color: "#F59E0B", emoji: "🐶" },
                { id: "b", label: "Sống trong rừng", color: "#10B981", emoji: "🦁" }
              ],
              items: [
                { text: "Chó, mèo", bucket: "a" },
                { text: "Hổ, voi", bucket: "b" },
                { text: "Gà, vịt", bucket: "a" },
                { text: "Khỉ, hươu cao cổ", bucket: "b" }
              ],
              explain: "Chó, mèo, gà, vịt là vật nuôi gần gũi; còn hổ, voi, khỉ thường sống nơi rừng tự nhiên."
            },
            {
              type: "quiz_visual",
              prompt: "Để cây hoa trong chậu luôn tươi tốt, chúng ta KHÔNG nên làm việc nào sau đây?",
              visual: { kind: "emoji_scene", emojis: "🪴 💧 ☀️", caption: "Chăm sóc cây hoa nhỏ" },
              options: [
                "Tưới lượng nước vừa đủ mỗi ngày",
                "Đặt cây ở nơi có ánh nắng nhẹ",
                "Bẻ gãy cành và ngắt hết lá non",
                "Nhổ cỏ dại quanh gốc cây"
              ],
              answer: 2,
              explain: "Cây xanh cũng cần được nâng niu; bẻ cành ngắt lá sẽ làm cây bị héo và chết."
            },
            {
              type: "story_choice",
              prompt: "Thỏ Bông cho chú mèo con ở nhà ăn xong và muốn vuốt ve mèo. Việc nào giúp bảo vệ sức khỏe cho bé?",
              sceneEmoji: "🐱",
              character: "Thỏ Bông",
              story: "Chú mèo con rất đáng yêu nhưng vừa chạy chơi ngoài sân có nhiều bụi đất.",
              choices: [
                {
                  text: "Chơi nhẹ nhàng với mèo rồi rửa tay sạch bằng xà phòng trước khi ăn uống.",
                  correct: true,
                  outcome: "Tuyệt vời! Rửa tay bằng xà phòng sau khi chơi với vật nuôi giúp phòng tránh vi khuẩn và giun sán."
                },
                {
                  text: "Ôm mèo lên giường ngủ chung và không cần rửa tay.",
                  correct: false,
                  outcome: "Lông và chân mèo có thể dính bụi bẩn từ sân đất đấy nhé!"
                },
                {
                  text: "Kéo đuôi mèo thật mạnh để trêu đùa.",
                  correct: false,
                  outcome: "Làm đau vật nuôi có thể khiến mèo hoảng sợ và cào trúng tay em."
                }
              ],
              explain: "Yêu thương vật nuôi đúng cách là chăm sóc nhẹ nhàng và luôn giữ vệ sinh sạch sẽ."
            }
          ]
        },
        {
          id: "g1_tnxh_s4",
          stageNum: 4,
          title: "Thử thách Boss: Cơ thể & Thời tiết",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối 5 giác quan kỳ diệu của cơ thể em với đúng công dụng nhé:",
              pairs: [
                { left: "Mắt (Thị giác)", right: "Nhìn ngắm màu sắc, chữ viết" },
                { left: "Tai (Thính giác)", right: "Nghe tiếng chim hót, lời cô giảng" },
                { left: "Mũi (Khứu giác)", right: "Ngửi mùi hương hoa thơm" },
                { left: "Lưỡi (Vị giác)", right: "Nếm vị ngọt, chua của quả" }
              ],
              explain: "Các giác quan giúp chúng ta cảm nhận thế giới xung quanh. Hãy luôn giữ vệ sinh sạch sẽ nhé!"
            },
            {
              type: "story_choice",
              prompt: "Trời đang nắng chang chang, em chuẩn bị đi bộ ra sân trường. Em cần mang gì để bảo vệ sức khỏe?",
              sceneEmoji: "☀️",
              character: "Thỏ Bông",
              story: "Buổi trưa trời nắng gắt, tia nắng chiếu thẳng xuống sân.",
              choices: [
                {
                  text: "Đội mũ rộng vành và uống đủ nước",
                  correct: true,
                  outcome: "Chuẩn luôn! Đội mũ giúp em không bị say nắng hay đau đầu."
                },
                {
                  text: "Mặc áo khoác bông thật dày mùa đông",
                  correct: false,
                  outcome: "Trời nóng mà mặc áo bông sẽ bị ra nhiều mồ hôi và mệt mỏi."
                },
                {
                  text: "Đứng giữa nắng nhìn thẳng lên mặt trời",
                  correct: false,
                  outcome: "Tuyệt đối không nhìn thẳng vào mặt trời vì sẽ làm hại đôi mắt!"
                }
              ],
              explain: "Khi trời nắng gắt cần đội mũ, nón; khi trời mưa cần mặc áo mưa hoặc che ô."
            },
            {
              type: "quiz_visual",
              prompt: "Để phòng ngừa sâu răng, em nên đánh răng vào lúc nào mỗi ngày?",
              visual: { kind: "emoji_scene", emojis: "🪥 😁 ✨", caption: "Hàm răng trắng khỏe" },
              options: [
                "Chỉ đánh răng khi nhớ ra",
                "Sáng sau khi thức dậy và tối trước khi đi ngủ",
                "Chỉ đánh răng vào cuối tuần",
                "Ăn kẹo xong rồi đi ngủ luôn không cần đánh răng"
              ],
              answer: 1,
              explain: "Đánh răng đều đặn ít nhất 2 lần sáng và tối giúp răng luôn chắc khỏe, thơm tho."
            },
            {
              type: "sort_baskets",
              prompt: "Chọn trang phục phù hợp theo thời tiết Trời nắng nóng hay Trời rét lạnh:",
              baskets: [
                {
                  id: "a",
                  label: "Trời nắng nóng",
                  color: "#F97316",
                  emoji: "☀️"
                },
                {
                  id: "b",
                  label: "Trời rét lạnh",
                  color: "#0EA5E9",
                  emoji: "❄️"
                }
              ],
              items: [
                {
                  text: "Áo cộc tay cotton thoáng mát",
                  bucket: "a"
                },
                {
                  text: "Mũ rộng vành che nắng",
                  bucket: "a"
                },
                {
                  text: "Áo khoác phao ấm áp",
                  bucket: "b"
                },
                {
                  text: "Khăn len quàng cổ và găng tay",
                  bucket: "b"
                }
              ],
              explain: "Mặc quần áo phù hợp thời tiết giúp cơ thể không bị cảm nắng hay nhiễm lạnh."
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
          id: "g1_dd_s1",
          stageNum: 1,
          title: "Tự giác & Gọn gàng",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại các việc làm: Học sinh lớp 1 tự làm được hay Cần người lớn làm giúp?",
              baskets: [
                { id: "a", label: "Em tự làm được", color: "#10B981", emoji: "💪" },
                { id: "b", label: "Nhờ người lớn hỗ trợ", color: "#3B82F6", emoji: "🤝" }
              ],
              items: [
                { text: "Tự mặc quần áo, buộc dây giày", bucket: "a" },
                { text: "Nấu ăn bằng bếp ga đang bật", bucket: "b" },
                { text: "Gấp chăn gối sau khi ngủ dậy", bucket: "a" },
                { text: "Cắm phích điện quạt máy", bucket: "b" }
              ],
              explain: "Những việc cá nhân như mặc áo, gấp chăn, xếp sách vở em hãy tự giác làm mỗi ngày nhé!"
            },
            {
              type: "story_choice",
              prompt: "Chuông đồng hồ báo thức vang lên lúc 6 giờ 30 sáng để chuẩn bị đi học. Em sẽ làm gì?",
              sceneEmoji: "⏰",
              character: "Bé Na",
              story: "Trời mùa thu mát mẻ, chiếc chăn ấm rất êm ái nhưng đã đến giờ thức dậy đi học rồi.",
              choices: [
                {
                  text: "Bật dậy ngay, gấp chăn gọn gàng rồi đi đánh răng rửa mặt",
                  correct: true,
                  outcome: "Tuyệt vời! Bé Na đến trường sớm, tinh thần sảng khoái và được cô khen."
                },
                {
                  text: "Tắt chuông rồi ngủ tiếp thêm 30 phút",
                  correct: false,
                  outcome: "Ôi không, ngủ quên sẽ làm em bị muộn giờ vào lớp đấy."
                },
                {
                  text: "Khóc nhè đòi mẹ bế dậy và mặc áo hộ",
                  correct: false,
                  outcome: "Em đã lên Lớp 1 rồi, hãy tự lập để bố mẹ vui lòng nhé."
                }
              ],
              explain: "Thức dậy đúng giờ là thói quen tốt của học sinh chăm ngoan."
            },
            {
              type: "quiz_visual",
              prompt: "Trước khi ăn cơm và sau khi đi vệ sinh, thói quen nào giúp bảo vệ sức khỏe?",
              visual: { kind: "emoji_scene", emojis: "🧼 👐 💦", caption: "Bàn tay sạch vi khuẩn" },
              options: [
                "Lau tay vào quần áo cho nhanh",
                "Rửa tay sạch bằng xà phòng và nước sạch",
                "Thổi nhẹ vào tay là sạch",
                "Không cần rửa tay nếu nhìn thấy tay không dính bẩn"
              ],
              answer: 1,
              explain: "Rửa tay bằng xà phòng đúng cách đánh bay các vi khuẩn vô hình."
            },
            {
              type: "drag_match",
              prompt: "Nối thói quen tự giác buổi sáng với đồ dùng phù hợp của em:",
              pairs: [
                {
                  left: "Đánh răng sạch sẽ",
                  right: "Bàn chải và kem đánh răng"
                },
                {
                  left: "Gấp gọn chỗ ngủ",
                  right: "Chăn gối ngay ngắn"
                },
                {
                  left: "Chải tóc gọn gàng",
                  right: "Chiếc lược nhỏ"
                },
                {
                  left: "Kiểm tra đồ học tập",
                  right: "Cặp sách và hộp bút"
                }
              ],
              explain: "Tự làm các việc cá nhân hằng ngày giúp em rèn luyện tính tự lập từ lớp 1!"
            }
          ]
        },
        {
          id: "g1_dd_s2",
          stageNum: 2,
          title: "Lễ phép & Kính trọng",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "story_choice",
              prompt: "Sáng nay đến cổng trường, em nhìn thấy cô giáo đang đi tới. Em nên làm gì?",
              sceneEmoji: "👩‍🏫",
              character: "Em",
              story: "Tại cổng trường rợp bóng cây, em gặp cô giáo chủ nhiệm.",
              choices: [
                {
                  text: "Đứng lại khoanh tay, mỉm cười chào: \"Em chào cô ạ!\"",
                  correct: true,
                  outcome: "Cô giáo mỉm cười hiền hậu khen em thật ngoan và lễ phép!"
                },
                {
                  text: "Cúi đầu chạy thẳng vào lớp vì ngại",
                  correct: false,
                  outcome: "Mạnh dạn chào hỏi thầy cô là nét đẹp của học sinh ngoan đấy."
                },
                {
                  text: "Gọi to tên cô từ đằng xa rồi vẫy tay đùa nghịch",
                  correct: false,
                  outcome: "Nói chuyện với thầy cô cần nhẹ nhàng, lễ phép và có thưa gửi."
                }
              ],
              explain: "Chào hỏi lễ phép với ông bà, cha mẹ, thầy cô thể hiện sự kính trọng và văn minh."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu nói lễ phép khi nhận quà từ ông bà hoặc người lớn:",
              hint: "Nói bằng hai tay đón lấy thật trân trọng.",
              tokens: ["bà", "Cháu", "ạ!", "cảm", "ơn"],
              answerOrder: ["Cháu", "cảm", "ơn", "bà", "ạ!"],
              joinWith: " ",
              explain: "\"Cháu cảm ơn bà ạ!\" — lời cảm ơn luôn khiến người trao quà hạnh phúc."
            },
            {
              type: "drag_match",
              prompt: "Nối tình huống giao tiếp với câu nói lịch sự tương ứng:",
              pairs: [
                { left: "Khi nhận đồ giúp đỡ", right: "Cảm ơn bạn nhiều nhé!" },
                { left: "Khi lỡ làm đau bạn", right: "Tớ xin lỗi cậu!" },
                { left: "Khi muốn mượn bút", right: "Cho tớ mượn bút một lát nhé?" },
                { left: "Khi gặp người lớn", right: "Cháu chào bác ạ!" }
              ],
              explain: "Biết nói lời chào, cảm ơn, xin lỗi và xin phép giúp mọi người thêm yêu quý em."
            }
          ]
        },
        {
          id: "g1_dd_s3",
          stageNum: 3,
          title: "Thật thà & Giữ lời hứa",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "story_choice",
              prompt: "Trên đường đi học về, em nhặt được một chiếc bút màu rất đẹp không rõ của ai. Em sẽ làm gì?",
              sceneEmoji: "🖍️",
              character: "Bạn Tí",
              story: "Dưới gốc cây sân trường có một chiếc hộp bút mới tinh bị bỏ quên.",
              choices: [
                {
                  text: "Mang nộp cho cô giáo hoặc phòng bảo vệ để trả lại người đánh mất",
                  correct: true,
                  outcome: "Bạn học sinh đánh rơi đã tìm lại được chiếc bút và vô cùng biết ơn Tí!"
                },
                {
                  text: "Cất vào cặp mang về dùng vì không ai nhìn thấy",
                  correct: false,
                  outcome: "Nhặt được của rơi mà giữ làm của riêng là không trung thực đâu."
                },
                {
                  text: "Đá chiếc hộp bút vào bụi cỏ",
                  correct: false,
                  outcome: "Như vậy bạn bị mất sẽ không bao giờ tìm lại được đồ của mình."
                }
              ],
              explain: "Nhặt được của rơi, trả lại người mất là đức tính thật thà đáng quý."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các hành động: Trung thực hay Chưa trung thực?",
              baskets: [
                { id: "a", label: "Trung thực, thật thà", color: "#10B981", emoji: "💎" },
                { id: "b", label: "Chưa trung thực", color: "#EF4444", emoji: "🚫" }
              ],
              items: [
                { text: "Nhận lỗi khi lỡ làm vỡ chậu cây", bucket: "a" },
                { text: "Nói dối mẹ để được xem tivi lâu hơn", bucket: "b" },
                { text: "Tự làm bài tập không nhìn bài bạn", bucket: "a" },
                { text: "Giấu điểm kém đi không báo bố mẹ", bucket: "b" }
              ],
              explain: "Người dũng cảm là người dám nói thật và nhận lỗi để sửa sai."
            },
            {
              type: "quiz_visual",
              prompt: "Khi đã hứa với mẹ sẽ học bài xong trước 8 giờ tối, em cần làm gì?",
              visual: { kind: "emoji_scene", emojis: "🤝 📖 🕗", caption: "Giữ trọn lời hứa" },
              options: [
                "Cố gắng hoàn thành bài tập đúng giờ như đã hứa",
                "Mải chơi đồ chơi rồi quên luôn lời hứa",
                "Năn nỉ mẹ cho lùi sang ngày mai",
                "Làm qua loa cho xong thật nhanh dù sai hết"
              ],
              answer: 0,
              explain: "Giữ lời hứa giúp em xây dựng niềm tin với gia đình và bạn bè."
            }
          ]
        },
        {
          id: "g1_dd_s4",
          stageNum: 4,
          title: "Thử thách Boss: Yêu thương & An toàn",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "story_choice",
              prompt: "Một bạn mới chuyển vào lớp còn rụt rè, ngồi một mình giờ ra chơi. Em nên làm gì?",
              sceneEmoji: "🫂",
              character: "Cả nhóm bạn",
              story: "Bạn An mới chuyển trường đến, chưa quen ai nên ngồi lặng lẽ ở ghế đá.",
              choices: [
                {
                  text: "Đến làm quen, mời bạn An cùng chơi nhảy dây với cả nhóm",
                  correct: true,
                  outcome: "Bạn An nở nụ cười rạng rỡ và nhanh chóng hòa nhập cùng lớp mới!"
                },
                {
                  text: "Chỉ trỏ, cười đùa vì bạn ấy nhút nhát",
                  correct: false,
                  outcome: "Trêu chọc bạn mới sẽ khiến bạn ấy càng buồn và cô đơn hơn."
                },
                {
                  text: "Kệ bạn ấy, chỉ chơi với bạn thân cũ",
                  correct: false,
                  outcome: "Mở lòng kết bạn mới sẽ giúp lớp mình thêm đoàn kết vui vẻ."
                }
              ],
              explain: "Quan tâm, chia sẻ và thân thiện với bạn bè giúp trường học luôn đầy ắp tiếng cười."
            },
            {
              type: "drag_match",
              prompt: "Nối quy tắc an toàn khi đi đường hoặc ở nơi công cộng:",
              pairs: [
                { left: "Đèn đỏ bật sáng", right: "Dừng lại trước vạch" },
                { left: "Ngồi trên xe máy", right: "Đội mũ bảo hiểm cài quai" },
                { left: "Người lạ cho kẹo rủ đi", right: "Từ chối, chạy tới chỗ người lớn tin cậy" },
                { left: "Chơi gần ao hồ sâu", right: "Tránh xa, không tự ý xuống nước" }
              ],
              explain: "Nắm vững các quy tắc an toàn giúp em tự bảo vệ bản thân mọi lúc mọi nơi."
            },
            {
              type: "word_builder",
              prompt: "Ghép khẩu hiệu nhắc nhở mọi người giữ gìn môi trường xanh sạch:",
              hint: "Hành động nhỏ với thùng rác.",
              tokens: ["đúng", "rác", "quy", "nơi", "Bỏ", "định."],
              answerOrder: ["Bỏ", "rác", "đúng", "nơi", "quy", "định."],
              joinWith: " ",
              explain: "\"Bỏ rác đúng nơi quy định.\" — Mỗi em nhỏ là một chiến sĩ bảo vệ Trái Đất xanh!"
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
          id: "g1_nt_s1",
          stageNum: 1,
          title: "Ba màu cơ bản & Nét vẽ xinh",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Em hãy chọn ra 3 màu cơ bản trong hội họa nhé!",
              baskets: [
                { id: "a", label: "Màu cơ bản", color: "#EC4899", emoji: "🎨" },
                { id: "b", label: "Màu pha trộn", color: "#6B7280", emoji: "🖌️" }
              ],
              items: [
                { text: "Màu đỏ", bucket: "a" },
                { text: "Màu cam", bucket: "b" },
                { text: "Màu vàng & xanh lam", bucket: "a" },
                { text: "Màu tím", bucket: "b" }
              ],
              explain: "Đỏ, vàng, xanh lam là 3 màu cơ bản không thể pha từ màu khác tạo thành."
            },
            {
              type: "drag_match",
              prompt: "Nối các nét vẽ với hình ảnh gần gũi ngoài thiên nhiên:",
              pairs: [
                { left: "Nét cong tròn", right: "Ông mặt trời, quả bóng" },
                { left: "Nét thẳng đứng", right: "Thân cây cau thẳng tắp" },
                { left: "Nét uốn lượn", right: "Sóng biển nhấp nhô" },
                { left: "Nét gấp khúc", right: "Dãy núi nhọn" }
              ],
              explain: "Từ những nét vẽ đơn giản, em có thể sáng tạo nên muôn vàn bức tranh đẹp!"
            },
            {
              type: "quiz_visual",
              prompt: "Khi pha màu Đỏ với màu Vàng theo tỉ lệ bằng nhau, ta thu được màu gì?",
              visual: { kind: "color_mix", c1: "#EF4444", c2: "#FACC15", label1: "Đỏ", label2: "Vàng" },
              options: ["Màu xanh lá", "Màu cam", "Màu tím", "Màu nâu"],
              answer: 1,
              explain: "Đỏ hòa quyện cùng Vàng sẽ tạo ra màu Cam rực rỡ như quả cam chín!"
            }
          ]
        },
        {
          id: "g1_nt_s2",
          stageNum: 2,
          title: "Nốt nhạc vui & Nhịp gõ đệm",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Nhìn trên khuông nhạc, ba nốt nhạc đầu tiên theo thứ tự từ thấp lên cao là gì?",
              visual: { kind: "music_notes", notes: ["Đô", "Rê", "Mi"] },
              options: [
                "Son - La - Si",
                "Đô - Rê - Mi",
                "Pha - Son - Đô",
                "Mi - Rê - Đô"
              ],
              answer: 1,
              explain: "Thứ tự 7 nốt nhạc quen thuộc là: Đô - Rê - Mi - Pha - Son - La - Si."
            },
            {
              type: "drag_match",
              prompt: "Nối tên nhạc cụ gõ quen thuộc với âm thanh đặc trưng của chúng:",
              pairs: [
                { left: "Trống con", right: "Tùng! Tùng! Tùng!" },
                { left: "Thanh phách gỗ", right: "Cắc! Cắc! Cắc!" },
                { left: "Chuông lắc (Tambourine)", right: "Xèng! Xèng! Leng keng!" },
                { left: "Vỗ tay theo nhịp", right: "Bộp! Bộp! Vui tai" }
              ],
              explain: "Dùng thanh phách hoặc vỗ tay giúp em hát đúng nhịp và thêm phần hào hứng."
            },
            {
              type: "story_choice",
              prompt: "Khi cả lớp cùng đứng lên hát bài Quốc ca trong lễ chào cờ đầu tuần, em cần giữ thái độ thế nào?",
              sceneEmoji: "🇻🇳",
              character: "Cả lớp 1A",
              story: "Sáng thứ Hai, tiếng nhạc Quốc ca trang nghiêm vang lên trên sân trường.",
              choices: [
                {
                  text: "Đứng nghiêm trang, mắt hướng về lá cờ Tổ quốc và hát to, rõ ràng",
                  correct: true,
                  outcome: "Thật trang nghiêm và tự hào! Cả lớp hát vang đều đặn."
                },
                {
                  text: "Nói chuyện riêng và cười đùa với bạn bên cạnh",
                  correct: false,
                  outcome: "Trong nghi lễ chào cờ cần giữ trật tự và sự tôn nghiêm em nhé."
                },
                {
                  text: "Ngồi thụp xuống buộc lại dây giày giữa sân",
                  correct: false,
                  outcome: "Hãy chỉnh trang giày dép trước khi vào hàng chào cờ nhé."
                }
              ],
              explain: "Đứng nghiêm trang khi hát Quốc ca thể hiện lòng yêu nước và niềm tự hào dân tộc."
            }
          ]
        },
        {
          id: "g1_nt_s3",
          stageNum: 3,
          title: "Pha màu diệu kỳ & Cắt dán tạo hình",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Nếu pha màu Vàng với màu Xanh lam, em sẽ tạo ra màu gì cho tán lá cây?",
              visual: { kind: "color_mix", c1: "#FACC15", c2: "#3B82F6", label1: "Vàng", label2: "Xanh lam" },
              options: ["Màu tím", "Màu cam", "Màu xanh lục (xanh lá)", "Màu hồng"],
              answer: 2,
              explain: "Vàng + Xanh lam tạo nên màu Xanh lục (xanh lá cây) tươi mát!"
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các vật liệu sau theo nhóm: Vật liệu tự nhiên hay Đồ dùng thủ công?",
              baskets: [
                { id: "a", label: "Vật liệu tự nhiên", color: "#10B981", emoji: "🍂" },
                { id: "b", label: "Đồ dùng thủ công", color: "#EC4899", emoji: "✂️" }
              ],
              items: [
                { text: "Lá cây khô, vỏ sò", bucket: "a" },
                { text: "Giấy màu, hồ dán", bucket: "b" },
                { text: "Cánh hoa rụng, sỏi nhỏ", bucket: "a" },
                { text: "Kéo học sinh, đất nặn", bucket: "b" }
              ],
              explain: "Lá khô, sỏi nhỏ hay giấy màu, đất nặn đều có thể làm nên những bức tranh sáng tạo."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu mô tả hoạt động nặn đất thành hình chú sâu đáng yêu:",
              hint: "Bắt đầu bằng chữ Bé nặn.",
              tokens: ["thành", "đất màu", "Bé nặn", "xinh.", "chú sâu"],
              answerOrder: ["Bé nặn", "đất màu", "thành", "chú sâu", "xinh."],
              joinWith: " ",
              explain: "Khi nặn đất, em chọn màu, lăn thành từng viên tròn nối vào nhau rồi gắn mắt tạo thành chú sâu xinh."
            }
          ]
        },
        {
          id: "g1_nt_s4",
          stageNum: 4,
          title: "Thử thách Boss: Ca sĩ & Họa sĩ nhí",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Pha hai màu cơ bản Đỏ và Xanh lam sẽ tạo ra màu nào dưới đây?",
              visual: { kind: "color_mix", c1: "#EF4444", c2: "#3B82F6", label1: "Đỏ", label2: "Xanh lam" },
              options: ["Màu tím", "Màu vàng", "Màu xám", "Màu xanh lá"],
              answer: 0,
              explain: "Đỏ + Xanh lam cho ra màu Tím mộng mơ giống quả cà tím hoặc hoa bằng lăng!"
            },
            {
              type: "quiz_visual",
              prompt: "Để vẽ ngôi nhà mái ngói xinh xắn, phần mái nhà thường được tạo bằng hình nào?",
              visual: { kind: "shapes", shape: "triangle", color: "#EF4444", label: "Mái nhà" },
              options: ["Hình tròn", "Hình tam giác hoặc hình thang", "Hình ngôi sao", "Hình trụ tròn"],
              answer: 1,
              explain: "Mái nhà thường dùng hình tam giác hoặc hình thang, còn thân nhà dùng hình vuông hoặc chữ nhật."
            },
            {
              type: "story_choice",
              prompt: "Sau khi nặn đất sét và cắt dán giấy màu xong, bàn học có nhiều vụn giấy. Họa sĩ nhí nên làm gì?",
              sceneEmoji: "🧹",
              character: "Họa sĩ Thỏ Bông",
              story: "Tác phẩm bức tranh cắt dán đã hoàn thành rất đẹp trên bàn.",
              choices: [
                {
                  text: "Thu dọn giấy vụn bỏ vào thùng rác, cất hộp màu và rửa tay sạch sẽ",
                  correct: true,
                  outcome: "Họa sĩ nhí thật gọn gàng! Góc học tập sạch bóng luôn sẵn sàng cho giờ học sau."
                },
                {
                  text: "Thổi bay hết giấy vụn xuống gầm bàn",
                  correct: false,
                  outcome: "Thổi xuống gầm bàn sẽ làm sàn lớp học bị bẩn mất."
                },
                {
                  text: "Mở nguyên hộp màu nước không đậy nắp để chạy đi chơi",
                  correct: false,
                  outcome: "Không đậy nắp sẽ làm màu bị khô hoặc đổ lem ra vở đấy!"
                }
              ],
              explain: "Giữ gọn gàng dụng cụ vẽ và vệ sinh bàn học là thói quen của họa sĩ chuyên nghiệp."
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
          id: "g1_tc_s1",
          stageNum: 1,
          title: "Đội hình & Tư thế chuẩn",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối đúng khẩu lệnh trong giờ Thể dục với động tác thực hiện:",
              pairs: [
                { left: "Nghiêm!", right: "Đứng thẳng, hai tay ép sát đùi" },
                { left: "Nghỉ!", right: "Chùng một đầu gối thả lỏng" },
                { left: "Bên phải quay!", right: "Xoay người 90 độ sang phải" },
                { left: "Xếp hàng dọc!", right: "Đứng nối đuôi nhau thẳng hàng" }
              ],
              explain: "Thực hiện đúng khẩu lệnh giúp cả lớp tập trung và đồng đều thật đẹp mắt."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các tư thế: Tư thế ĐÚNG giúp cột sống khỏe hay Tư thế SAI dễ gù lưng?",
              baskets: [
                { id: "a", label: "Tư thế Đúng", color: "#14B8A6", emoji: "✅" },
                { id: "b", label: "Tư thế Sai", color: "#EF4444", emoji: "❌" }
              ],
              items: [
                { text: "Ngồi học lưng thẳng, mắt cách vở 25-30 cm", bucket: "a" },
                { text: "Nằm bò dài ra mặt bàn để viết", bucket: "b" },
                { text: "Đeo cặp sách đều bằng hai quai trên vai", bucket: "a" },
                { text: "Cúi gằm mặt sát vào trang sách", bucket: "b" }
              ],
              explain: "Ngồi thẳng lưng và đeo cặp hai quai giúp bảo vệ đôi mắt sáng và cột sống thẳng đẹp."
            },
            {
              type: "story_choice",
              prompt: "Trước khi chạy nhảy hoặc chơi trò chơi vận động, điều đầu tiên cả lớp cần làm là gì?",
              sceneEmoji: "🤸",
              character: "Thầy giáo Thể dục",
              story: "Cả lớp chuẩn bị tham gia trò chơi chạy tiếp sức đầy hào hứng.",
              choices: [
                {
                  text: "Khởi động kỹ các khớp cổ, vai, tay, hông, gối và cổ chân",
                  correct: true,
                  outcome: "Tuyệt vời! Cơ thể đã ấm lên, dẻo dai và tránh được chấn thương."
                },
                {
                  text: "Chạy hết tốc lực ngay lập tức không cần khởi động",
                  correct: false,
                  outcome: "Chưa khởi động mà chạy mạnh rất dễ bị chuột rút hoặc đau cổ chân!"
                },
                {
                  text: "Uống thật nhiều nước ngọt có ga rồi chạy ngay",
                  correct: false,
                  outcome: "Uống quá nhiều nước ngay trước khi chạy sẽ làm bị xóc bụng khó chịu."
                }
              ],
              explain: "Khởi động trước khi tập là nguyên tắc vàng để bảo vệ cơ và khớp."
            }
          ]
        },
        {
          id: "g1_tc_s2",
          stageNum: 2,
          title: "Bài thể dục buổi sáng",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "word_builder",
              prompt: "Sắp xếp trình tự khởi động các khớp từ trên xuống dưới cơ thể:",
              hint: "Từ cổ -> vai -> hông -> cổ chân.",
              tokens: ["rồi", "xoay vai,", "Xoay cổ,", "xoay hông", "xoay cổ chân."],
              answerOrder: ["Xoay cổ,", "xoay vai,", "xoay hông", "rồi", "xoay cổ chân."],
              joinWith: " ",
              explain: "Thứ tự chuẩn từ trên xuống dưới: Xoay khớp cổ -> Xoay khớp vai -> Xoay khớp hông -> Xoay cổ chân."
            },
            {
              type: "quiz_visual",
              prompt: "Khi thực hiện động tác vươn thở trong bài thể dục buổi sáng, em hít vào bằng bộ phận nào?",
              visual: { kind: "emoji_scene", emojis: "🌬️ 👃 🌞", caption: "Hít thở không khí trong lành" },
              options: [
                "Hít sâu bằng mũi và thở ra nhẹ nhàng bằng miệng",
                "Nín thở hoàn toàn",
                "Há to miệng hít thật mạnh bụi vào",
                "Thở bằng tai"
              ],
              answer: 0,
              explain: "Hít vào bằng mũi giúp lọc bụi và làm ấm không khí đi vào phổi."
            },
            {
              type: "drag_match",
              prompt: "Nối các động tác thể dục với lợi ích cho cơ thể:",
              pairs: [
                { left: "Động tác vươn thở", right: "Tăng dung tích phổi" },
                { left: "Động tác tay", right: "Tay khỏe, dẻo dai" },
                { left: "Động tác chân", right: "Đôi chân vững chắc" },
                { left: "Động tác điều hòa", right: "Giúp cơ thể thư giãn" }
              ],
              explain: "Tập thể dục mỗi sáng giúp em cao lớn, khỏe mạnh và học tập minh mẫn hơn."
            }
          ]
        },
        {
          id: "g1_tc_s3",
          stageNum: 3,
          title: "Đi, chạy & Bật nhảy",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Chọn trang phục phù hợp cho giờ học Thể dục ngoài sân trường:",
              baskets: [
                { id: "a", label: "Nên mặc khi tập", color: "#14B8A6", emoji: "👟" },
                { id: "b", label: "Không phù hợp để tập", color: "#EF4444", emoji: "👠" }
              ],
              items: [
                { text: "Giày thể thao buộc dây gọn", bucket: "a" },
                { text: "Dép lê trơn hoặc guốc cao", bucket: "b" },
                { text: "Quần áo thể thao thấm mồ hôi", bucket: "a" },
                { text: "Váy dài vướng víu hoặc áo quá chật", bucket: "b" }
              ],
              explain: "Đi giày thể thao vừa chân và mặc đồ thoáng mát giúp em chạy nhảy an toàn."
            },
            {
              type: "story_choice",
              prompt: "Khi thực hiện động tác bật nhảy bằng hai chân tiếp đất, em cần tiếp đất như thế nào để không bị đau gối?",
              sceneEmoji: "🐇",
              character: "Thỏ Bông",
              story: "Thỏ Bông đang tập bài nhảy qua vạch kẻ cùng các bạn.",
              choices: [
                {
                  text: "Tiếp đất bằng hai nửa bàn chân trước rồi khuỵu nhẹ đầu gối giảm xóc",
                  correct: true,
                  outcome: "Rất chuẩn kỹ thuật! Bước nhảy nhẹ nhàng như một chú thỏ con."
                },
                {
                  text: "Duỗi thẳng cứng hai đầu gối dậm mạnh gót chân xuống đất",
                  correct: false,
                  outcome: "Tiếp đất cứng chân sẽ làm gót chân và khớp gối bị chấn động mạnh."
                },
                {
                  text: "Nhắm tịt hai mắt khi bật nhảy",
                  correct: false,
                  outcome: "Cần mở mắt nhìn thẳng phía trước để giữ thăng bằng tốt nhất."
                }
              ],
              explain: "Khuỵu nhẹ đầu gối khi tiếp đất giúp giảm lực tác động lên cột sống và khớp chân."
            },
            {
              type: "quiz_visual",
              prompt: "Khi đi đều theo hàng, hai cánh tay của em nên đánh như thế nào?",
              visual: { kind: "emoji_scene", emojis: "🚶 🏃 💪", caption: "Đi đều nhịp nhàng" },
              options: [
                "Đánh tay so le nhịp nhàng theo bước chân",
                "Khoanh chặt hai tay trước ngực",
                "Giơ thẳng cả hai tay lên trời",
                "Đút tay vào túi quần"
              ],
              answer: 0,
              explain: "Đánh tay tự nhiên so le (chân trái bước thì tay phải đưa ra trước) giúp giữ thăng bằng rất tốt."
            }
          ]
        },
        {
          id: "g1_tc_s4",
          stageNum: 4,
          title: "Thử thách Boss: Vận động an toàn & Dinh dưỡng",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "story_choice",
              prompt: "Vừa chạy chơi trò chơi \"Mèo đuổi chuột\" xong, người em đẫm mồ hôi và rất khát nước. Em nên làm gì?",
              sceneEmoji: "💦",
              character: "Bé Hùng",
              story: "Trò chơi vừa kết thúc, tim em đang đập nhanh và người nóng bừng.",
              choices: [
                {
                  text: "Đi bộ thả lỏng cho nhịp thở đều lại, lau mồ hôi rồi uống từng ngụm nước lọc nhỏ",
                  correct: true,
                  outcome: "Tuyệt vời! Cơ thể hồi phục nhanh chóng và luôn khỏe mạnh."
                },
                {
                  text: "Chạy ngay vào ngồi trước quạt số lớn nhất và uống cốc nước đá lạnh buốt",
                  correct: false,
                  outcome: "Dễ bị cảm lạnh hoặc viêm họng lắm đấy em!"
                },
                {
                  text: "Ngồi bệt ngay xuống nền đất ẩm ướt",
                  correct: false,
                  outcome: "Sau khi chạy nên đi bộ chậm vài bước thả lỏng trước khi ngồi nghỉ ở nơi khô ráo."
                }
              ],
              explain: "Thả lỏng sau khi tập và uống nước ấm/nguội từng ngụm nhỏ rất tốt cho tim mạch."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại thực phẩm: Giúp cơ thể khỏe mạnh hay Nên hạn chế ăn nhiều?",
              baskets: [
                { id: "a", label: "Thực phẩm lành mạnh", color: "#10B981", emoji: "🥦" },
                { id: "b", label: "Nên hạn chế ăn", color: "#F59E0B", emoji: "🍭" }
              ],
              items: [
                { text: "Rau xanh, hoa quả tươi, sữa", bucket: "a" },
                { text: "Nước ngọt có ga, kẹo dẻo", bucket: "b" },
                { text: "Cá, trứng, thịt nạc", bucket: "a" },
                { text: "Đồ chiên rán nhiều dầu mỡ", bucket: "b" }
              ],
              explain: "Ăn đủ chất kết hợp vận động hằng ngày giúp em phát triển chiều cao tối đa."
            },
            {
              type: "quick_math_play",
              prompt: "Mỗi buổi sáng em tập thể dục 15 phút, buổi chiều chạy bộ nhẹ nhàng thêm 15 phút. Tổng thời gian vận động trong ngày là bao nhiêu phút?",
              expression: "15 + 15 = ?",
              answer: "30",
              unit: "phút",
              explain: "15 + 15 = 30 phút vận động mỗi ngày giúp trái tim luôn khỏe mạnh!"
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
          id: "g1_hdtn_s1",
          stageNum: 1,
          title: "Em làm quen bạn mới",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "word_builder",
              prompt: "Ghép thành câu tự giới thiệu bản thân thật tự tin ngày đầu đến lớp:",
              hint: "Nêu tên và lớp của em.",
              tokens: ["học", "1A.", "lớp", "Mình", "tên là Bi,"],
              answerOrder: ["Mình", "tên là Bi,", "học", "lớp", "1A."],
              joinWith: " ",
              explain: "Giới thiệu rõ tên, lớp kèm nụ cười tươi giúp em dễ dàng có thêm nhiều bạn mới."
            },
            {
              type: "drag_match",
              prompt: "Nối sở thích với hoạt động trải nghiệm phù hợp ở câu lạc bộ trường em:",
              pairs: [
                { left: "Thích vẽ tranh", right: "Câu lạc bộ Họa sĩ nhí" },
                { left: "Thích hát múa", right: "Câu lạc bộ Nghệ thuật" },
                { left: "Thích đá bóng", right: "Câu lạc bộ Thể thao" },
                { left: "Thích trồng cây", right: "Câu lạc bộ Em yêu thiên nhiên" }
              ],
              explain: "Mỗi bạn đều có điểm mạnh riêng; tham gia câu lạc bộ giúp em phát huy tài năng của mình."
            },
            {
              type: "story_choice",
              prompt: "Bạn cùng bàn quên mang hộp bút chì màu trong giờ vẽ. Em có một hộp 12 màu, em sẽ làm gì?",
              sceneEmoji: "🖍️",
              character: "Em và bạn Lan",
              story: "Lan đang loay hoay tìm màu trong cặp vì quên ở nhà.",
              choices: [
                {
                  text: "Đặt hộp màu ở giữa bàn để hai bạn cùng dùng chung vui vẻ",
                  correct: true,
                  outcome: "Hai bạn cùng tô được những bức tranh rực rỡ và trở thành đôi bạn thân!"
                },
                {
                  text: "Ôm khư khư hộp màu vào lòng không cho bạn mượn",
                  correct: false,
                  outcome: "Chia sẻ với bạn lúc khó khăn sẽ mang lại niềm vui cho cả hai."
                },
                {
                  text: "Cười trêu vì bạn ấy hay quên",
                  correct: false,
                  outcome: "Ai cũng có lúc lỡ quên, hãy cảm thông và giúp đỡ bạn nhé."
                }
              ],
              explain: "Biết chia sẻ đồ dùng học tập là hành động đẹp của tình bạn."
            }
          ]
        },
        {
          id: "g1_hdtn_s2",
          stageNum: 2,
          title: "Góc học tập ngăn nắp",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Sắp xếp đồ đạc chuẩn bị cặp sách đi học ngày mai: Đồ cần mang đi học hay Để ở nhà?",
              baskets: [
                { id: "a", label: "Cho vào cặp đi học", color: "#8B5CF6", emoji: "🎒" },
                { id: "b", label: "Để lại ở nhà", color: "#64748B", emoji: "🏠" }
              ],
              items: [
                { text: "Sách giáo khoa, vở ô li theo thời khóa biểu", bucket: "a" },
                { text: "Xe ô tô đồ chơi, robot lắp ghép", bucket: "b" },
                { text: "Hộp bút chì, tẩy, thước kẻ", bucket: "a" },
                { text: "Gối ôm, truyện tranh giải trí", bucket: "b" }
              ],
              explain: "Soạn sách vở theo thời khóa biểu vào buổi tối giúp cặp nhẹ nhàng và không bao giờ quên đồ."
            },
            {
              type: "quiz_visual",
              prompt: "Ánh sáng bàn học tốt nhất vào buổi tối nên đặt đèn học ở phía nào (với bạn thuận tay phải)?",
              visual: { kind: "emoji_scene", emojis: "💡 📚 ✍️", caption: "Góc học tập đủ ánh sáng" },
              options: [
                "Phía bên trái để tay phải viết không bị che bóng",
                "Phía sau lưng",
                "Tắt hết đèn chỉ nhìn màn hình",
                "Chiếu thẳng trực tiếp vào mắt"
              ],
              answer: 0,
              explain: "Đặt đèn bên trái (với người thuận tay phải) giúp ánh sáng đều và bảo vệ đôi mắt."
            },
            {
              type: "story_choice",
              prompt: "Mỗi tối trước khi đi ngủ, em nên làm việc gì để sáng mai đi học thật thảnh thơi?",
              sceneEmoji: "🌙",
              character: "Thỏ Bông",
              story: "Đồng hồ đã điểm 9 giờ tối, sắp đến giờ đi ngủ rồi.",
              choices: [
                {
                  text: "Kiểm tra lại cặp sách, chuẩn bị sẵn đồng phục ngày mai rồi mới lên giường ngủ",
                  correct: true,
                  outcome: "Sáng hôm sau Thỏ Bông dậy sớm gọn gàng, không hề cuống quýt!"
                },
                {
                  text: "Cứ để sách vở bừa bộn trên bàn, sáng mai vội vàng nhét vào cặp",
                  correct: false,
                  outcome: "Sáng mai vội vàng rất dễ bỏ quên vở bài tập hoặc thước kẻ ở nhà."
                },
                {
                  text: "Xem phim hoạt hình đến tận 11 giờ khuya",
                  correct: false,
                  outcome: "Thức khuya làm mắt mỏi và sáng hôm sau sẽ buồn ngủ trên lớp."
                }
              ],
              explain: "Lập kế hoạch gọn gàng vào buổi tối giúp em có giấc ngủ ngon và buổi sáng đầy năng lượng."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu nói về thói quen gọn gàng sau khi học bài xong:",
              hint: "Cất sách vở và tắt đèn khi rời bàn học.",
              tokens: [
                "vào đúng chỗ",
                "Em xếp",
                "sách vở",
                "sau khi học"
              ],
              answerOrder: [
                "Em xếp",
                "sách vở",
                "vào đúng chỗ",
                "sau khi học"
              ],
              joinWith: " ",
              explain: "Xếp sách vở đúng chỗ ngay sau khi học giúp bàn học luôn ngăn nắp và không bị thất lạc đồ dùng."
            }
          ]
        },
        {
          id: "g1_hdtn_s3",
          stageNum: 3,
          title: "Em yêu thiên nhiên xanh",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Cùng phân loại rác bảo vệ môi trường: Rác tái chế được hay Rác hữu cơ dễ phân hủy?",
              baskets: [
                { id: "a", label: "Rác tái chế (nhựa, giấy)", color: "#3B82F6", emoji: "♻️" },
                { id: "b", label: "Rác hữu cơ (vỏ quả, lá)", color: "#10B981", emoji: "🍌" }
              ],
              items: [
                { text: "Chai nhựa, vỏ lon sạch", bucket: "a" },
                { text: "Vỏ chuối, lá cây rụng", bucket: "b" },
                { text: "Giấy báo cũ, bìa các-tông", bucket: "a" },
                { text: "Cơm thừa, vỏ cam", bucket: "b" }
              ],
              explain: "Phân loại rác từ nguồn giúp tái chế giấy nhựa và ủ phân bón cho cây xanh!"
            },
            {
              type: "drag_match",
              prompt: "Nối hành động tiết kiệm tài nguyên với ý nghĩa thiết thực:",
              pairs: [
                { left: "Tắt đèn khi ra khỏi phòng", right: "Tiết kiệm điện năng" },
                { left: "Vặn chặt vòi nước sau khi rửa", right: "Tiết kiệm nguồn nước sạch" },
                { left: "Viết hết mặt giấy không xé bừa", right: "Bảo vệ cây rừng" },
                { left: "Dùng bình nước cá nhân", right: "Giảm rác thải nhựa" }
              ],
              explain: "Mỗi thói quen tiết kiệm nhỏ bé góp phần giữ Trái Đất luôn xanh tươi."
            },
            {
              type: "story_choice",
              prompt: "Trong công viên có biển ghi: \"Không giẫm lên cỏ\". Một bạn nhỏ định chạy vào bãi cỏ hái hoa. Em sẽ khuyên bạn thế nào?",
              sceneEmoji: "🌷",
              character: "Em và bạn nhỏ",
              story: "Thảm cỏ xanh mướt điểm đầy hoa cúc nhỏ rất xinh đẹp trong công viên.",
              choices: [
                {
                  text: "\"Bạn ơi, mình đứng ngoài lối đi ngắm hoa thôi để thảm cỏ luôn xanh đẹp cho mọi người cùng xem nhé!\"",
                  correct: true,
                  outcome: "Bạn nhỏ gật đầu đồng ý ngay. Cả hai cùng đi dạo trên lối đi thật văn minh!"
                },
                {
                  text: "Hái phụ bạn một bó thật to mang về",
                  correct: false,
                  outcome: "Hoa hái khỏi cành sẽ nhanh héo và làm mất vẻ đẹp chung của công viên."
                },
                {
                  text: "Quát mắng ầm ĩ giữa công viên",
                  correct: false,
                  outcome: "Nhắc nhở nhẹ nhàng, lịch sự sẽ dễ được bạn lắng nghe hơn."
                }
              ],
              explain: "Giữ gìn cảnh quan nơi công cộng là biểu hiện của công dân văn minh."
            }
          ]
        },
        {
          id: "g1_hdtn_s4",
          stageNum: 4,
          title: "Thử thách Boss: Gia đình & Cuối tuần vui",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "word_builder",
              prompt: "Ghép tấm thiệp nhỏ chúc mừng ngày lễ gửi tặng mẹ yêu:",
              hint: "Lời chúc giản dị mà ấm áp.",
              tokens: ["khỏe", "mẹ", "vui!", "Chúc", "luôn", "và"],
              answerOrder: ["Chúc", "mẹ", "luôn", "khỏe", "và", "vui!"],
              joinWith: " ",
              explain: "\"Chúc mẹ luôn khỏe và vui!\" — Món quà tinh thần vô giá khiến mẹ mỉm cười hạnh phúc."
            },
            {
              type: "story_choice",
              prompt: "Chủ nhật này gia đình em tổ chức tổng vệ sinh nhà cửa. Em chọn làm nhiệm vụ nào vừa sức nhất?",
              sceneEmoji: "🏡",
              character: "Cả nhà",
              story: "Sáng Chủ nhật nắng đẹp, bố mẹ đang dọn dẹp phòng khách và sân vườn.",
              choices: [
                {
                  text: "Lau bụi kệ sách, sắp xếp giày dép lên giá và tưới chậu hoa ngoài ban công",
                  correct: true,
                  outcome: "Bố mẹ vô cùng tự hào vì em rất chăm chỉ và khéo léo!"
                },
                {
                  text: "Ngồi yên xem tivi vì đó là việc của người lớn",
                  correct: false,
                  outcome: "Em là thành viên trong gia đình, góp sức nhỏ sẽ giúp nhà cửa sạch nhanh hơn và vui hơn."
                },
                {
                  text: "Leo lên nóc tủ cao để lau trần nhà",
                  correct: false,
                  outcome: "Leo trèo lên cao rất nguy hiểm, việc đó hãy để bố làm nhé!"
                }
              ],
              explain: "Tham gia việc nhà vừa sức giúp em rèn luyện tính trách nhiệm và yêu lao động."
            },
            {
              type: "quick_math_play",
              prompt: "Em bỏ ống heo tiết kiệm tuần đầu được 10 nghìn đồng, tuần thứ hai bỏ thêm 10 nghìn đồng. Em đã tiết kiệm được bao nhiêu nghìn đồng?",
              expression: "10 + 10 = ?",
              answer: "20",
              unit: "nghìn đồng",
              explain: "10 + 10 = 20 nghìn đồng! Học cách tiết kiệm giúp em mua được sách truyện hoặc quà tặng người thân."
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
          id: "g1_ta_s1",
          stageNum: 1,
          title: "Hello Friends & ABC!",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Khi gặp cô giáo vào buổi sáng, em nói lời chào tiếng Anh nào?",
              speech: "Good morning!",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "🌅 👋 😊", caption: "Chào buổi sáng!" },
              options: ["Good night!", "Good morning!", "Goodbye!", "Thank you!"],
              answer: 1,
              explain: "\"Good morning!\" nghĩa là \"Chào buổi sáng!\". Còn \"Good night!\" dùng khi chúc ngủ ngon."
            },
            {
              type: "drag_match",
              prompt: "Nối chữ cái tiếng Anh với từ vựng bắt đầu bằng chữ cái đó:",
              speech: "A is for apple, B is for ball, C is for cat, D is for dog.",
              lang: "en",
              pairs: [
                { left: "A - Apple", right: "Quả táo 🍎" },
                { left: "B - Ball", right: "Quả bóng ⚽" },
                { left: "C - Cat", right: "Con mèo 🐱" },
                { left: "D - Dog", right: "Con chó 🐶" }
              ],
              explain: "Apple (táo), Ball (bóng), Cat (mèo), Dog (chó) là 4 từ vựng cực kỳ quen thuộc của bảng chữ cái A-B-C-D."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu chào hỏi thân thiện bằng tiếng Anh:",
              speech: "Hello, how are you?",
              lang: "en",
              hint: "Xin chào, bạn có khỏe không?",
              tokens: ["are", "Hello,", "you?", "how"],
              answerOrder: ["Hello,", "how", "are", "you?"],
              joinWith: " ",
              explain: "\"Hello, how are you?\" — Câu hỏi thăm sức khỏe cực kỳ dễ thương!"
            },
            {
              type: "quiz_visual",
              lang: "en",
              prompt: "Khi tan học chào tạm biệt cô giáo và bạn bè, em nói câu tiếng Anh nào?",
              speech: "Goodbye!",
              visual: {
                kind: "emoji_scene",
                emojis: "👋🏫😊",
                caption: "Saying farewell after school"
              },
              options: [
                "Good morning!",
                "Goodbye!",
                "Thank you!",
                "I am fine."
              ],
              answer: 1,
              explain: "\"Goodbye!\" nghĩa là \"Tạm biệt!\" dùng khi chia tay nhau ra về."
            }
          ]
        },
        {
          id: "g1_ta_s2",
          stageNum: 2,
          title: "Numbers 1–10 & Bright Colors",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Hãy đếm số ngôi sao và chọn đúng từ tiếng Anh chỉ số lượng đó!",
              speech: "One, two, three, four, five stars!",
              lang: "en",
              visual: { kind: "count", emoji: "⭐", count: 5 },
              options: ["Three", "Four", "Five", "Six"],
              answer: 2,
              explain: "Có 5 ngôi sao, tiếng Anh đọc là \"Five\" (1: One, 2: Two, 3: Three, 4: Four, 5: Five)."
            },
            {
              type: "drag_match",
              prompt: "Nối tên màu sắc tiếng Anh với màu tương ứng:",
              speech: "Red, Blue, Yellow, Green.",
              lang: "en",
              pairs: [
                { left: "Red", right: "Màu đỏ 🔴" },
                { left: "Blue", right: "Màu xanh dương 🔵" },
                { left: "Yellow", right: "Màu vàng 🟡" },
                { left: "Green", right: "Màu xanh lá 🟢" }
              ],
              explain: "Red (đỏ), Blue (xanh dương), Yellow (vàng), Green (xanh lá)."
            },
            {
              type: "quiz_visual",
              prompt: "Ông mặt trời tỏa nắng rực rỡ có màu gì bằng tiếng Anh?",
              speech: "The sun is yellow!",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "☀️ 🌻 🍋", caption: "Màu vàng tươi sáng" },
              options: ["Black", "Yellow", "Purple", "White"],
              answer: 1,
              explain: "\"Yellow\" nghĩa là màu vàng!"
            },
            {
              type: "sort_baskets",
              lang: "en",
              prompt: "Phân loại các số đếm tiếng Anh vào hai nhóm: Từ 1 đến 5 và Từ 6 đến 10.",
              baskets: [
                {
                  id: "a",
                  label: "Numbers 1 – 5",
                  color: "#3B82F6",
                  emoji: "1️⃣"
                },
                {
                  id: "b",
                  label: "Numbers 6 – 10",
                  color: "#10B981",
                  emoji: "🔟"
                }
              ],
              items: [
                {
                  text: "three",
                  bucket: "a"
                },
                {
                  text: "five",
                  bucket: "a"
                },
                {
                  text: "seven",
                  bucket: "b"
                },
                {
                  text: "nine",
                  bucket: "b"
                }
              ],
              explain: "One (1), two (2), three (3), four (4), five (5) ở nhóm đầu; six (6), seven (7), eight (8), nine (9), ten (10) ở nhóm sau."
            }
          ]
        },
        {
          id: "g1_ta_s3",
          stageNum: 3,
          title: "My Family & School Things",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Nối các đồ dùng học tập bằng tiếng Anh với nghĩa tiếng Việt:",
              speech: "Book, Pen, Bag, Ruler.",
              lang: "en",
              pairs: [
                { left: "Book", right: "Quyển sách 📘" },
                { left: "Pen", right: "Cây bút 🖊️" },
                { left: "Bag", right: "Chiếc cặp 🎒" },
                { left: "Ruler", right: "Thước kẻ 📏" }
              ],
              explain: "Book (sách), Pen (bút), Bag (cặp sách), Ruler (thước kẻ)."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu nói \"Đây là quyển sách của tôi\" bằng tiếng Anh:",
              speech: "This is my book.",
              lang: "en",
              hint: "Bắt đầu bằng từ This.",
              tokens: ["my", "This", "book.", "is"],
              answerOrder: ["This", "is", "my", "book."],
              joinWith: " ",
              explain: "\"This is my book.\" nghĩa là \"Đây là quyển sách của tôi.\""
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các từ vựng tiếng Anh: Thành viên gia đình hay Đồ dùng học tập?",
              speech: "Mom, Dad, Pencil, Eraser.",
              lang: "en",
              baskets: [
                { id: "a", label: "Family (Gia đình)", color: "#FF6B8B", emoji: "👨‍👩‍👧" },
                { id: "b", label: "School (Học tập)", color: "#0EA5E9", emoji: "✏️" }
              ],
              items: [
                { text: "Mom (Mẹ)", bucket: "a" },
                { text: "Pencil (Bút chì)", bucket: "b" },
                { text: "Dad (Bố)", bucket: "a" },
                { text: "Eraser (Cục tẩy)", bucket: "b" }
              ],
              explain: "Mom và Dad là thành viên gia đình; Pencil và Eraser là đồ dùng học tập."
            },
            {
              type: "quiz_visual",
              lang: "en",
              prompt: "Đồ dùng nào giúp em kẻ đường thẳng ngay ngắn: \"ruler\" nghĩa là gì?",
              speech: "What is a ruler?",
              visual: {
                kind: "emoji_scene",
                emojis: "📏✏️📘",
                caption: "School things"
              },
              options: [
                "Cục tẩy",
                "Thước kẻ",
                "Cặp sách",
                "Bảng viết"
              ],
              answer: 1,
              explain: "\"Ruler\" là cái thước kẻ, \"eraser\" là cục tẩy, \"bag\" là cặp sách."
            }
          ]
        },
        {
          id: "g1_ta_s4",
          stageNum: 4,
          title: "Thử thách Boss: Cute Animals & Toys",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Nhìn hình và chọn tên tiếng Anh của bạn thú cưng đáng yêu này nhé!",
              speech: "Look! It is a bird!",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "🐦 🎶 🌳", caption: "Bạn chim nhỏ đang hót" },
              options: ["Fish", "Bird", "Duck", "Frog"],
              answer: 1,
              explain: "\"Bird\" nghĩa là con chim! (Fish: cá, Duck: vịt, Frog: ếch)."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu nói \"Tôi thích chú mèo\" bằng tiếng Anh:",
              speech: "I like cats!",
              lang: "en",
              hint: "Bắt đầu bằng chữ I.",
              tokens: ["cats!", "I", "like"],
              answerOrder: ["I", "like", "cats!"],
              joinWith: " ",
              explain: "\"I like cats!\" nghĩa là \"Tôi thích những chú mèo!\""
            },
            {
              type: "story_choice",
              prompt: "Khi bạn nước ngoài giúp em nhặt đồ chơi rơi, em nói câu cảm ơn tiếng Anh nào?",
              speech: "Thank you very much!",
              lang: "en",
              sceneEmoji: "🧸",
              character: "Tom & Thỏ Bông",
              story: "Tom nhặt giúp Thỏ Bông chú gấu bông bị rơi xuống đất.",
              choices: [
                {
                  text: "\"Thank you!\" (Cảm ơn bạn!)",
                  correct: true,
                  outcome: "Tom mỉm cười đáp lại: \"You're welcome!\" (Không có gì đâu!)."
                },
                {
                  text: "\"I'm sorry!\" (Xin lỗi bạn!)",
                  correct: false,
                  outcome: "\"I'm sorry\" dùng để xin lỗi, còn cảm ơn ta nói \"Thank you!\"."
                },
                {
                  text: "\"Goodbye!\" (Tạm biệt!)",
                  correct: false,
                  outcome: "\"Goodbye\" là chào tạm biệt khi ra về."
                }
              ],
              explain: "Luôn nói \"Thank you!\" khi nhận sự giúp đỡ bằng tiếng Anh nhé!"
            },
            {
              type: "drag_match",
              lang: "en",
              prompt: "Nối tên các con vật tiếng Anh với đặc điểm quen thuộc của chúng:",
              pairs: [
                {
                  left: "dog",
                  right: "chú chó sủa gâu gâu"
                },
                {
                  left: "cat",
                  right: "chú mèo kêu meo meo"
                },
                {
                  left: "bird",
                  right: "chú chim bay trên trời"
                },
                {
                  left: "fish",
                  right: "chú cá bơi dưới nước"
                }
              ],
              explain: "Ghi nhớ: dog (chó), cat (mèo), bird (chim), fish (cá)."
            }
          ]
        }
      ]
    }
  ]
};
