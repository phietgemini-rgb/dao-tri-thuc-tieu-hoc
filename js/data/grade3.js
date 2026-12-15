window.DAO_DATA = window.DAO_DATA || {};
window.DAO_DATA.grades = window.DAO_DATA.grades || {};

window.DAO_DATA.grades[3] = {
  id: 3,
  name: "Đảo Sáng Tạo — Lớp 3",
  shortName: "Lớp 3",
  mascot: "./assets/mascots/mascot_cao_lop3.jpg",
  mascotName: "Cáo Cam",
  themeColor: "#10B981",
  bgSoft: "#ECFDF5",
  tagline: "Tư duy logic, sáng tạo công nghệ và làm chủ kiến thức nền tảng Lớp 3!",
  subjects: [
    {
      id: "toan",
      name: "Toán học",
      icon: "math",
      color: "#3B82F6",
      mandatory: true,
      description: "Số đến 100.000, nhân chia ngoài bảng, hình tròn – góc vuông, đo lường gam/ml/mm và chu vi, diện tích hình vuông, hình chữ nhật.",
      stages: [
        {
          id: "g3_toan_s1",
          stageNum: 1,
          title: "Số đến 10.000 & Bảng nhân chia",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quick_math_play",
              prompt: "Một hộp có 8 chiếc bút chì màu. Hỏi 7 hộp như thế có tất cả bao nhiêu chiếc bút chì màu?",
              expression: "8 × 7 = ?",
              visual: { kind: "count", emoji: "🖍️", count: 8 },
              answer: "56",
              unit: "chiếc",
              explain: "Theo bảng nhân 8, ta có 8 × 7 = 56 chiếc bút chì màu."
            },
            {
              type: "drag_match",
              prompt: "Ghép mỗi phép tính với kết quả đúng tương ứng:",
              pairs: [
                { left: "6 × 9", right: "54" },
                { left: "63 : 7", right: "9" },
                { left: "4 200 + 800", right: "5 000" },
                { left: "9 500 - 3 000", right: "6 500" }
              ],
              explain: "6 × 9 = 54; 63 : 7 = 9; 4 200 + 800 = 5 000; 9 500 - 3 000 = 6 500."
            },
            {
              type: "quiz_visual",
              prompt: "Trong các số sau, số nào là số lớn nhất có bốn chữ số khác nhau?",
              options: ["9 999", "9 876", "9 870", "8 976"],
              answer: 1,
              explain: "Số lớn nhất có bốn chữ số khác nhau chọn các chữ số lớn nhất từ trái sang phải không lặp lại: 9, 8, 7, 6 → 9 876."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các số sau vào đúng giỏ Số chẵn và Số lẻ:",
              baskets: [
                {
                  id: "a",
                  label: "Số chẵn",
                  color: "#3B82F6",
                  emoji: "2️⃣"
                },
                {
                  id: "b",
                  label: "Số lẻ",
                  color: "#F59E0B",
                  emoji: "1️⃣"
                }
              ],
              items: [
                {
                  text: "2 468",
                  bucket: "a"
                },
                {
                  text: "5 130",
                  bucket: "a"
                },
                {
                  text: "1 725",
                  bucket: "b"
                },
                {
                  text: "8 049",
                  bucket: "b"
                }
              ],
              explain: "Số có chữ số tận cùng là 0, 2, 4, 6, 8 là số chẵn; tận cùng là 1, 3, 5, 7, 9 là số lẻ."
            }
          ]
        },
        {
          id: "g3_toan_s2",
          stageNum: 2,
          title: "Hình tròn, góc vuông & Đơn vị đo",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Quan sát hình bên. Nếu bán kính của hình tròn là 6 cm thì đường kính dài bao nhiêu?",
              visual: { kind: "shapes", shape: "circle", color: "#3B82F6", label: "Bán kính = 6 cm" },
              options: ["3 cm", "6 cm", "12 cm", "18 cm"],
              answer: 2,
              explain: "Trong một hình tròn, độ dài đường kính gấp 2 lần bán kính: 6 × 2 = 12 cm."
            },
            {
              type: "quiz_visual",
              prompt: "Đồng hồ đang chỉ mấy giờ?",
              visual: { kind: "clock", hour: 9, minute: 20 },
              options: ["9 giờ 4 phút", "9 giờ 20 phút", "4 giờ 45 phút", "9 giờ 15 phút"],
              answer: 1,
              explain: "Kim ngắn qua số 9 một chút, kim dài chỉ số 4 (4 × 5 = 20 phút) nên đồng hồ chỉ 9 giờ 20 phút."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các đơn vị đo vào hai giỏ phù hợp:",
              baskets: [
                { id: "a", label: "Đo khối lượng & dung tích", color: "#3B82F6", emoji: "⚖️" },
                { id: "b", label: "Đo độ dài", color: "#10B981", emoji: "📏" }
              ],
              items: [
                { text: "Gam (g)", bucket: "a" },
                { text: "Mi-li-lít (ml)", bucket: "a" },
                { text: "Mi-li-mét (mm)", bucket: "b" },
                { text: "Ki-lô-mét (km)", bucket: "b" }
              ],
              explain: "Gam đo khối lượng, mi-li-lít đo dung tích; mi-li-mét và ki-lô-mét là đơn vị đo độ dài."
            },
            {
              type: "drag_match",
              prompt: "Nối các đơn vị đo độ dài, khối lượng, dung tích và thời gian với giá trị quy đổi tương ứng:",
              pairs: [
                {
                  left: "1 m",
                  right: "1 000 mm"
                },
                {
                  left: "1 kg",
                  right: "1 000 g"
                },
                {
                  left: "1 lít",
                  right: "1 000 ml"
                },
                {
                  left: "1 giờ",
                  right: "60 phút"
                }
              ],
              explain: "1 m = 100 cm = 1 000 mm; 1 kg = 1 000 g; 1 lít = 1 000 ml; 1 giờ = 60 phút."
            }
          ]
        },
        {
          id: "g3_toan_s3",
          stageNum: 3,
          title: "Số đến 100.000 & Nhân chia số lớn",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quick_math_play",
              prompt: "Tính nhẩm kết quả phép nhân sau:",
              expression: "12 000 × 4 = ?",
              answer: "48000",
              unit: "",
              explain: "12 nghìn × 4 = 48 nghìn, viết là 48 000 (nhập 48000)."
            },
            {
              type: "drag_match",
              prompt: "Ghép chữ số La Mã với giá trị số tự nhiên tương ứng:",
              pairs: [
                { left: "IV", right: "4" },
                { left: "IX", right: "9" },
                { left: "XIV", right: "14" },
                { left: "XIX", right: "19" }
              ],
              explain: "I=1, V=5, X=10. Đặt I trước V là 4, trước X là 9; nên XIV = 14 và XIX = 19."
            },
            {
              type: "quick_math_play",
              prompt: "Có 3 618 quyển vở xếp đều vào 6 thùng. Hỏi mỗi thùng có bao nhiêu quyển vở?",
              expression: "3 618 : 6 = ?",
              answer: "603",
              unit: "quyển",
              explain: "36 chia 6 được 6; 1 chia 6 được 0; hạ 8 được 18 chia 6 được 3. Kết quả là 603 quyển."
            },
            {
              type: "story_choice",
              prompt: "Giúp Cáo Cam tính nhanh 1/4 số quả cam trong rổ!",
              sceneEmoji: "🍊",
              character: "Cáo Cam",
              story: "Trong rổ có tất cả 36 quả cam chín mọng. Cáo Cam muốn chia đều lấy 1/4 số cam trong rổ để biếu bà ngoại.",
              choices: [
                {
                  text: "Thực hiện phép chia 36 : 4 = 9 quả cam.",
                  correct: true,
                  outcome: "Chính xác! Muốn tìm 1/4 của 36, ta lấy 36 chia cho 4 được 9 quả cam."
                },
                {
                  text: "Thực hiện phép trừ 36 - 4 = 32 quả cam.",
                  correct: false,
                  outcome: "Tìm một phần mấy của một số phải dùng phép chia chứ không phải phép trừ."
                },
                {
                  text: "Thực hiện phép nhân 36 × 4 = 144 quả cam.",
                  correct: false,
                  outcome: "Số cam biếu bà không thể nhiều hơn tổng số cam trong rổ được đâu!"
                }
              ],
              explain: "Muốn tìm một phần mấy (1/n) của một số, ta lấy số đó chia cho n."
            }
          ]
        },
        {
          id: "g3_toan_s4",
          stageNum: 4,
          title: "Thử thách Boss: Chu vi & Diện tích",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quick_math_play",
              prompt: "Một mảnh vườn hình chữ nhật có chiều dài 14 m, chiều rộng 8 m. Tính chu vi mảnh vườn đó.",
              expression: "(14 + 8) × 2 = ?",
              visual: { kind: "shapes", shape: "rectangle", color: "#3B82F6", label: "14 m × 8 m" },
              answer: "44",
              unit: "m",
              explain: "Chu vi hình chữ nhật = (chiều dài + chiều rộng) × 2 = (14 + 8) × 2 = 44 m."
            },
            {
              type: "quick_math_play",
              prompt: "Một viên gạch men hình vuông có cạnh 9 cm. Tính diện tích viên gạch đó.",
              expression: "9 × 9 = ?",
              visual: { kind: "shapes", shape: "square", color: "#10B981", label: "Cạnh = 9 cm" },
              answer: "81",
              unit: "cm²",
              explain: "Diện tích hình vuông = cạnh × cạnh = 9 × 9 = 81 cm²."
            },
            {
              type: "story_choice",
              prompt: "Giúp Cáo Cam giải bài toán rút về đơn vị để mở kho báu!",
              sceneEmoji: "🦊",
              character: "Cáo Cam",
              story: "Để chuẩn bị phần thưởng, Cáo Cam mua 4 hộp bánh hết 64 000 đồng. Nếu mua 7 hộp bánh cùng loại thì hết bao nhiêu tiền?",
              choices: [
                {
                  text: "112 000 đồng (vì 1 hộp giá 16 000 đồng, nhân 7 được 112 000 đồng)",
                  correct: true,
                  outcome: "Chính xác! Cáo Cam đã tính đúng từng đồng để mua đủ 7 hộp bánh."
                },
                {
                  text: "96 000 đồng (vì 64 000 + 32 000)",
                  correct: false,
                  outcome: "Chưa đúng rồi! 96 000 đồng chỉ mua được 6 hộp thôi."
                },
                {
                  text: "128 000 đồng (vì nhân đôi số tiền)",
                  correct: false,
                  outcome: "128 000 đồng là tiền mua 8 hộp bánh mất rồi!"
                }
              ],
              explain: "Giá 1 hộp: 64 000 : 4 = 16 000 đồng. Giá 7 hộp: 16 000 × 7 = 112 000 đồng."
            },
            {
              type: "drag_match",
              prompt: "Nối quy tắc tính chu vi và diện tích với hình học tương ứng:",
              pairs: [
                {
                  left: "Chu vi hình chữ nhật",
                  right: "(Chiều dài + chiều rộng) × 2"
                },
                {
                  left: "Diện tích hình chữ nhật",
                  right: "Chiều dài × chiều rộng"
                },
                {
                  left: "Chu vi hình vuông",
                  right: "Độ dài 1 cạnh × 4"
                },
                {
                  left: "Diện tích hình vuông",
                  right: "Độ dài 1 cạnh × chính nó"
                }
              ],
              explain: "Nhớ cùng một đơn vị đo trước khi áp dụng công thức tính chu vi và diện tích nhé!"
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
      description: "Từ chỉ sự vật – hoạt động – đặc điểm, biện pháp so sánh, 4 kiểu câu (kể, hỏi, cảm, khiến), chính tả và viết đoạn văn.",
      stages: [
        {
          id: "g3_tieng_viet_s1",
          stageNum: 1,
          title: "Từ loại & Chính tả chuẩn xác",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại các từ dưới đây vào đúng giỏ từ chỉ hoạt động hoặc từ chỉ đặc điểm:",
              baskets: [
                { id: "a", label: "Từ chỉ hoạt động", color: "#EF4444", emoji: "🏃" },
                { id: "b", label: "Từ chỉ đặc điểm", color: "#F59E0B", emoji: "✨" }
              ],
              items: [
                { text: "tưới cây", bucket: "a" },
                { text: "đọc sách", bucket: "a" },
                { text: "rực rỡ", bucket: "b" },
                { text: "dịu dàng", bucket: "b" }
              ],
              explain: "'Tưới cây', 'đọc sách' chỉ việc làm (hoạt động); 'rực rỡ', 'dịu dàng' miêu tả tính chất, vẻ ngoài (đặc điểm)."
            },
            {
              type: "quiz_visual",
              prompt: "Chọn dòng viết ĐÚNG chính tả hoàn toàn:",
              visual: { kind: "emoji_scene", emojis: "🌾☀️🕊️", caption: "Cánh đồng buổi sáng" },
              options: [
                "núa chín, xao xuyến, trang sách",
                "lúa chín, sao xuyến, chang sách",
                "lúa chín, xao xuyến, trang sách",
                "lúa chín, xao suyến, trang sách"
              ],
              answer: 2,
              explain: "Các từ viết đúng chuẩn chính tả là: 'lúa chín', 'xao xuyến', 'trang sách'."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các mảnh từ thành câu thành ngữ hoàn chỉnh về tình cảm thầy trò:",
              hint: "Câu nói ca ngợi công ơn dạy dỗ của thầy cô",
              tokens: ["áo", "chữ", "cơm", "mẹ", "cha", "thầy"],
              answerOrder: ["cơm", "cha", "áo", "mẹ", "chữ", "thầy"],
              joinWith: " ",
              explain: "Thành ngữ đúng là: 'Cơm cha, áo mẹ, chữ thầy' nhắc nhở lòng biết ơn cha mẹ và thầy cô."
            },
            {
              type: "drag_match",
              prompt: "Nối phần đầu với phần sau để tạo thành từ viết ĐÚNG chính tả tr/ch và s/x:",
              pairs: [
                {
                  left: "tr",
                  right: "ong sáng"
                },
                {
                  left: "ch",
                  right: "ong chóng"
                },
                {
                  left: "s",
                  right: "ẻ chia"
                },
                {
                  left: "x",
                  right: "anh biếc"
                }
              ],
              explain: "Phân biệt đúng: trong sáng, chong chóng, sẻ chia, xanh biếc."
            }
          ]
        },
        {
          id: "g3_tieng_viet_s2",
          stageNum: 2,
          title: "Biện pháp so sánh sinh động",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Trong câu: 'Mặt trăng tròn như chiếc đĩa bạc lơ lửng trên bầu trời', hai sự vật nào được so sánh với nhau?",
              visual: { kind: "emoji_scene", emojis: "🌕✨🍽️", caption: "Đêm trăng rằm" },
              options: [
                "Mặt trăng và bầu trời",
                "Mặt trăng và chiếc đĩa bạc",
                "Chiếc đĩa bạc và bầu trời",
                "Lơ lửng và tròn"
              ],
              answer: 1,
              explain: "Từ so sánh 'như' nối hai sự vật có nét giống nhau về hình dáng và màu sắc: 'mặt trăng' với 'chiếc đĩa bạc'."
            },
            {
              type: "drag_match",
              prompt: "Ghép vế A với vế B để tạo thành câu có hình ảnh so sánh hay:",
              pairs: [
                { left: "Tiếng suối chảy", right: "như tiếng đàn cầm" },
                { left: "Những giọt sương mai", right: "long lanh tựa hạt ngọc" },
                { left: "Thân cây bàng cổ thụ", right: "vững chãi như người lính gác" }
              ],
              explain: "Các từ so sánh 'như', 'tựa' giúp sự vật trở nên giàu hình ảnh và gợi cảm hơn."
            },
            {
              type: "word_builder",
              prompt: "Ghép các cụm từ thành câu văn có hình ảnh so sánh:",
              hint: "Miêu tả cánh đồng lúa chín",
              tokens: ["rực", "tựa", "tấm thảm vàng", "Cánh đồng", "lúa chín"],
              answerOrder: ["Cánh đồng", "lúa chín", "rực", "tựa", "tấm thảm vàng"],
              joinWith: " ",
              explain: "Câu hoàn chỉnh: 'Cánh đồng lúa chín rực tựa tấm thảm vàng'."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các câu dưới đây vào giỏ Câu có hình ảnh so sánh hay Câu kể thông thường:",
              baskets: [
                {
                  id: "a",
                  label: "Có hình ảnh so sánh",
                  color: "#EC4899",
                  emoji: "✨"
                },
                {
                  id: "b",
                  label: "Câu kể thông thường",
                  color: "#0EA5E9",
                  emoji: "📝"
                }
              ],
              items: [
                {
                  text: "Dòng sông uốn lượn như dải lụa mềm.",
                  bucket: "a"
                },
                {
                  text: "Tiếng suối reo vui tựa tiếng đàn.",
                  bucket: "a"
                },
                {
                  text: "Sáng nay lớp em tập thể dục ngoài sân.",
                  bucket: "b"
                },
                {
                  text: "Bố em đọc báo vào mỗi buổi tối.",
                  bucket: "b"
                }
              ],
              explain: "Hình ảnh so sánh thường dùng các từ như \"như\", \"tựa\", \"là\" để đối chiếu sự vật này với sự vật khác có nét tương đồng."
            }
          ]
        },
        {
          id: "g3_tieng_viet_s3",
          stageNum: 3,
          title: "Câu kể, câu hỏi, câu cảm & câu khiến",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép mỗi câu văn với đúng kiểu câu tương ứng:",
              pairs: [
                { left: "Hôm nay lớp em đi tham quan bảo tàng.", right: "Câu kể" },
                { left: "Cậu đã làm xong bài tập chưa?", right: "Câu hỏi" },
                { left: "Ôi, bông hoa hướng dương đẹp quá!", right: "Câu cảm" },
                { left: "Hãy giữ trật tự trong thư viện nhé!", right: "Câu khiến" }
              ],
              explain: "Câu kể kết thúc bằng dấu chấm; câu hỏi dùng dấu hỏi chấm; câu cảm bộc lộ cảm xúc; câu khiến nêu lời yêu cầu, đề nghị."
            },
            {
              type: "quiz_visual",
              prompt: "Dấu câu nào thích hợp đặt ở cuối câu: 'Bạn có thích đọc truyện cổ tích không(...)'",
              options: ["Dấu chấm (.)", "Dấu phẩy (,)", "Dấu chấm hỏi (?)", "Dấu chấm than (!)"],
              answer: 2,
              explain: "Đây là câu hỏi dùng để hỏi ý kiến bạn bè (có từ nghi vấn 'có... không'), nên cuối câu đặt dấu chấm hỏi (?)."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các câu sau vào đúng giỏ Câu cảm hoặc Câu khiến:",
              baskets: [
                { id: "a", label: "Câu cảm", color: "#EC4899", emoji: "💖" },
                { id: "b", label: "Câu khiến", color: "#3B82F6", emoji: "👉" }
              ],
              items: [
                { text: "Chà, cầu vồng sau mưa rực rỡ thật!", bucket: "a" },
                { text: "Trời ơi, chú mèo con đáng yêu quá!", bucket: "a" },
                { text: "Em nhớ tắt đèn khi ra khỏi phòng nhé!", bucket: "b" },
                { text: "Các bạn hãy xếp hàng ngay ngắn!", bucket: "b" }
              ],
              explain: "Câu cảm thể hiện cảm xúc ngạc nhiên, yêu thích; câu khiến dùng để nhờ, khuyên bảo, yêu cầu người khác làm việc gì đó."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các từ sau thành một câu khiến lịch sự khuyên bạn giữ gìn sách thư viện:",
              hint: "Có từ \"nhé\" ở cuối câu để câu nhẹ nhàng, thân thiện.",
              tokens: [
                "giữ gìn",
                "nhé!",
                "sách thư viện",
                "thật sạch đẹp",
                "Các bạn hãy"
              ],
              answerOrder: [
                "Các bạn hãy",
                "giữ gìn",
                "sách thư viện",
                "thật sạch đẹp",
                "nhé!"
              ],
              joinWith: " ",
              explain: "Câu khiến dùng để nêu yêu cầu, đề nghị hoặc khuyên bảo, thường có từ \"hãy\", \"đừng\", \"nhé\"."
            }
          ]
        },
        {
          id: "g3_tieng_viet_s4",
          stageNum: 4,
          title: "Thử thách Boss: Đọc hiểu & Viết câu hay",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "word_builder",
              prompt: "Sắp xếp các cụm từ để tạo câu mở đoạn tả cảnh sân trường giờ ra chơi:",
              hint: "Bắt đầu bằng trạng ngữ chỉ thời gian",
              tokens: ["rộn rã", "trở nên", "sân trường", "tiếng cười nói", "Giờ ra chơi,"],
              answerOrder: ["Giờ ra chơi,", "sân trường", "trở nên", "rộn rã", "tiếng cười nói"],
              joinWith: " ",
              explain: "Câu văn mạch lạc: 'Giờ ra chơi, sân trường trở nên rộn rã tiếng cười nói'."
            },
            {
              type: "story_choice",
              prompt: "Giúp Cáo Cam chọn cách viết thư gửi bạn ở xa sao cho lịch sự và đúng bố cục:",
              sceneEmoji: "✉️",
              character: "Cáo Cam",
              story: "Cáo Cam muốn viết một lá thư ngắn hỏi thăm sức khỏe người bạn thân chuyển trường sang tỉnh khác.",
              choices: [
                {
                  text: "Ghi địa điểm, ngày tháng; lời chào thân mật; hỏi thăm, kể chuyện lớp mình và chúc bạn học tốt",
                  correct: true,
                  outcome: "Tuyệt vời! Bức thư vừa đủ bố cục chuẩn vừa ấm áp tình bạn."
                },
                {
                  text: "Chỉ viết đúng hai chữ 'Chào bạn' rồi gửi đi ngay",
                  correct: false,
                  outcome: "Ngắn quá, bạn sẽ chưa biết Cáo Cam muốn kể hay hỏi thăm điều gì!"
                },
                {
                  text: "Không cần chào hỏi, vào thẳng việc đòi bạn gửi quà",
                  correct: false,
                  outcome: "Như vậy thiếu lịch sự và không đúng tinh thần viết thư thăm hỏi."
                }
              ],
              explain: "Một bức thư thân mật gồm 3 phần: Phần đầu (địa điểm, ngày tháng, lời xưng hô), phần chính (thăm hỏi, chia sẻ tin tức) và phần cuối (lời chúc, ký tên)."
            },
            {
              type: "quiz_visual",
              prompt: "Từ nào trái nghĩa với từ 'chăm chỉ'?",
              options: ["Cần cù", "Siêng năng", "Lười biếng", "Nhanh nhẹn"],
              answer: 2,
              explain: "'Cần cù' và 'siêng năng' là từ cùng nghĩa với 'chăm chỉ'; từ trái nghĩa là 'lười biếng'."
            },
            {
              type: "drag_match",
              prompt: "Nối các cặp từ đồng nghĩa (có nghĩa giống nhau hoặc gần giống nhau):",
              pairs: [
                {
                  left: "siêng năng",
                  right: "chăm chỉ"
                },
                {
                  left: "quê hương",
                  right: "nơi chôn rau cắt rốn"
                },
                {
                  left: "dũng cảm",
                  right: "gan dạ"
                },
                {
                  left: "thân thiện",
                  right: "hòa đồng"
                }
              ],
              explain: "Vốn từ đồng nghĩa phong phú giúp em diễn đạt câu văn sinh động và tránh lặp từ."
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
      description: "Giao tiếp tiếng Anh chuẩn theo chủ điểm Trường học, Gia đình, Thú cưng, Đồ chơi và Hoạt động hằng ngày.",
      stages: [
        {
          id: "g3_tieng_anh_s1",
          stageNum: 1,
          title: "School & Greetings",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Choose the correct answer to the question: 'How are you?'",
              speech: "How are you?",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "👋😊🏫", caption: "Greeting at school" },
              options: [
                "My name is Minh.",
                "I'm fine, thank you.",
                "I am eight years old.",
                "Nice to meet you too."
              ],
              answer: 1,
              explain: "Khi được hỏi 'How are you?' (Bạn có khỏe không?), ta đáp lịch sự: 'I'm fine, thank you.'"
            },
            {
              type: "drag_match",
              prompt: "Match each English classroom item with its Vietnamese meaning:",
              speech: "Match the school things",
              lang: "en",
              pairs: [
                { left: "pencil case", right: "hộp bút" },
                { left: "notebook", right: "quyển vở" },
                { left: "ruler", right: "thước kẻ" },
                { left: "school bag", right: "cặp sách" }
              ],
              explain: "pencil case = hộp bút, notebook = quyển vở, ruler = thước kẻ, school bag = cặp sách."
            },
            {
              type: "word_builder",
              prompt: "Arrange the words to make a polite classroom request:",
              speech: "May I come in?",
              lang: "en",
              hint: "Xin phép thầy cô vào lớp",
              tokens: ["in?", "come", "May", "I"],
              answerOrder: ["May", "I", "come", "in?"],
              joinWith: " ",
              explain: "Mẫu câu xin phép vào lớp chuẩn: 'May I come in?'."
            },
            {
              type: "story_choice",
              lang: "en",
              prompt: "Help Fox ask politely for the way to the school library!",
              sceneEmoji: "📚",
              character: "Fox",
              story: "Fox wants to borrow a storybook at the new school, so he asks a teacher for directions.",
              choices: [
                {
                  text: "Excuse me, where is the library, please?",
                  correct: true,
                  outcome: "Polite and clear! Starting with 'Excuse me' and ending with 'please' is great manners."
                },
                {
                  text: "Tell me library now!",
                  correct: false,
                  outcome: "That sounds impolite when talking to a teacher."
                },
                {
                  text: "Where is my pen?",
                  correct: false,
                  outcome: "You are looking for the library, not a pen!"
                }
              ],
              explain: "Khi hỏi đường hoặc nhờ giúp đỡ bằng tiếng Anh, hãy dùng \"Excuse me\" và \"please\" để thật lịch sự."
            }
          ]
        },
        {
          id: "g3_tieng_anh_s2",
          stageNum: 2,
          title: "My Family & Friends",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Listen and choose the right sentence: 'Who is that?' — 'That is my ...'",
              speech: "That is my grandfather.",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "👴👓🏡", caption: "Family member" },
              options: ["brother", "sister", "grandfather", "mother"],
              answer: 2,
              explain: "'grandfather' nghĩa là ông (nội/ngoại). Câu đầy đủ: 'That is my grandfather.'"
            },
            {
              type: "sort_baskets",
              prompt: "Sort the words into Family Members or Jobs:",
              baskets: [
                { id: "a", label: "Family", color: "#0EA5E9", emoji: "👨‍👩‍👧‍👦" },
                { id: "b", label: "Jobs", color: "#F59E0B", emoji: "👩‍⚕️" }
              ],
              items: [
                { text: "mother", bucket: "a" },
                { text: "cousin", bucket: "a" },
                { text: "teacher", bucket: "b" },
                { text: "doctor", bucket: "b" }
              ],
              explain: "'mother' (mẹ), 'cousin' (anh/chị/em họ) là thành viên gia đình; 'teacher' (giáo viên), 'doctor' (bác sĩ) là nghề nghiệp."
            },
            {
              type: "word_builder",
              prompt: "Put the words in order to tell your age:",
              speech: "I am eight years old.",
              lang: "en",
              hint: "Tôi 8 tuổi",
              tokens: ["years", "eight", "am", "old.", "I"],
              answerOrder: ["I", "am", "eight", "years", "old."],
              joinWith: " ",
              explain: "Câu giới thiệu tuổi đúng là: 'I am eight years old.'"
            },
            {
              type: "drag_match",
              lang: "en",
              prompt: "Match each English question with the correct answer:",
              pairs: [
                {
                  left: "Who is that?",
                  right: "That is my sister."
                },
                {
                  left: "How old is your brother?",
                  right: "He is ten years old."
                },
                {
                  left: "What is your mother's job?",
                  right: "She is a teacher."
                },
                {
                  left: "Is that your friend?",
                  right: "Yes, it is."
                }
              ],
              explain: "Chú ý từ để hỏi: Who (ai), How old (bao nhiêu tuổi), What... job (nghề nghiệp gì)."
            }
          ]
        },
        {
          id: "g3_tieng_anh_s3",
          stageNum: 3,
          title: "Pets, Toys & Abilities",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Match each animal with what it can do:",
              speech: "What can animals do?",
              lang: "en",
              pairs: [
                { left: "A bird", right: "can fly" },
                { left: "A fish", right: "can swim" },
                { left: "A rabbit", right: "can jump" }
              ],
              explain: "Chim biết bay (can fly), cá biết bơi (can swim), thỏ biết nhảy (can jump)."
            },
            {
              type: "quiz_visual",
              prompt: "Look at the picture. What toy is this?",
              speech: "It is a kite.",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "🪁🌬️", caption: "Outdoor toy" },
              options: ["A teddy bear", "A kite", "A plane", "A puzzle"],
              answer: 1,
              explain: "Hình ảnh là chiếc diều — tiếng Anh đọc là 'a kite'."
            },
            {
              type: "word_builder",
              prompt: "Arrange the words to ask if your friend has a pet:",
              speech: "Do you have any pets?",
              lang: "en",
              hint: "Bạn có nuôi thú cưng nào không?",
              tokens: ["any", "you", "pets?", "Do", "have"],
              answerOrder: ["Do", "you", "have", "any", "pets?"],
              joinWith: " ",
              explain: "Câu hỏi đúng: 'Do you have any pets?'."
            }
          ]
        },
        {
          id: "g3_tieng_anh_s4",
          stageNum: 4,
          title: "Boss Challenge: Outdoor & Weather",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "What is the weather like today?",
              speech: "It is sunny and windy today.",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "☀️🍃", caption: "Today's weather" },
              options: [
                "It is rainy and cold.",
                "It is snowy.",
                "It is sunny and windy.",
                "It is stormy."
              ],
              answer: 2,
              explain: "Biểu tượng mặt trời và lá bay trong gió thể hiện thời tiết nắng và có gió: 'sunny and windy'."
            },
            {
              type: "story_choice",
              prompt: "Help Fox speak English politely at the park!",
              sceneEmoji: "🦊",
              character: "Orange Fox",
              story: "At the park, your friend asks: 'What are you doing?' while you are skipping rope.",
              choices: [
                {
                  text: "I'm skipping.",
                  correct: true,
                  outcome: "Great! Your answer matches the present continuous question perfectly."
                },
                {
                  text: "I am nine years old.",
                  correct: false,
                  outcome: "Oops! That answers 'How old are you?', not 'What are you doing?'."
                },
                {
                  text: "Yes, I do.",
                  correct: false,
                  outcome: "Not quite! 'What are you doing?' needs an action answer."
                }
              ],
              explain: "Khi bạn hỏi 'What are you doing?' (Bạn đang làm gì?), ta trả lời bằng thì hiện tại tiếp diễn: 'I'm skipping.'"
            },
            {
              type: "word_builder",
              prompt: "Build a sentence about playing football in the afternoon:",
              speech: "I play football in the afternoon.",
              lang: "en",
              hint: "Tôi chơi bóng đá vào buổi chiều",
              tokens: ["football", "afternoon.", "play", "in", "I", "the"],
              answerOrder: ["I", "play", "football", "in", "the", "afternoon."],
              joinWith: " ",
              explain: "Câu đúng: 'I play football in the afternoon.'"
            },
            {
              type: "sort_baskets",
              lang: "en",
              prompt: "Sort the English words into Weather Words or Outdoor Activities:",
              baskets: [
                {
                  id: "a",
                  label: "Weather Words",
                  color: "#0EA5E9",
                  emoji: "🌦️"
                },
                {
                  id: "b",
                  label: "Outdoor Activities",
                  color: "#10B981",
                  emoji: "⚽"
                }
              ],
              items: [
                {
                  text: "sunny",
                  bucket: "a"
                },
                {
                  text: "windy",
                  bucket: "a"
                },
                {
                  text: "flying a kite",
                  bucket: "b"
                },
                {
                  text: "cycling",
                  bucket: "b"
                }
              ],
              explain: "Sunny (nắng), windy (nhiều gió) tả thời tiết; flying a kite (thả diều), cycling (đạp xe) là hoạt động ngoài trời."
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
      description: "Gia đình, trường học, cộng đồng địa phương, cơ quan cơ thể người, thực vật – động vật và Trái Đất trong hệ Mặt Trời.",
      stages: [
        {
          id: "g3_tnxh_s1",
          stageNum: 1,
          title: "Gia đình & An toàn trường học",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại các thành viên sau thuộc họ nội hay họ ngoại của em:",
              baskets: [
                { id: "a", label: "Họ nội", color: "#3B82F6", emoji: "👨‍👦" },
                { id: "b", label: "Họ ngoại", color: "#EC4899", emoji: "👩‍👧" }
              ],
              items: [
                { text: "Chú (em trai của bố)", bucket: "a" },
                { text: "Cô (em gái của bố)", bucket: "a" },
                { text: "Cậu (em trai của mẹ)", bucket: "b" },
                { text: "Dì (em gái của mẹ)", bucket: "b" }
              ],
              explain: "Họ nội gồm ông bà nội và anh chị em của bố; họ ngoại gồm ông bà ngoại và anh chị em của mẹ."
            },
            {
              type: "story_choice",
              prompt: "Xử lý an toàn khi phát hiện có khói và mùi khét trong phòng bếp:",
              sceneEmoji: "🔥",
              character: "Cáo Cam",
              story: "Đang chơi ở phòng khách, Cáo Cam ngửi thấy mùi khét và thấy khói bốc lên từ ổ cắm điện trong bếp.",
              choices: [
                {
                  text: "Hô hoán người lớn, ngắt cầu dao nếu an toàn, thoát ra ngoài và gọi 114 khi cần",
                  correct: true,
                  outcome: "Rất bình tĩnh và đúng nguyên tắc phòng cháy chữa cháy!"
                },
                {
                  text: "Lấy ca nước hắt thẳng vào ổ cắm điện đang bốc khói",
                  correct: false,
                  outcome: "Nguy hiểm! Nước dẫn điện, tạt nước vào đám cháy điện có thể gây điện giật."
                },
                {
                  text: "Trốn vào trong tủ quần áo đợi khói tự tan",
                  correct: false,
                  outcome: "Không được trốn trong phòng kín khi có cháy vì rất dễ bị ngạt khói."
                }
              ],
              explain: "Khi phát hiện cháy điện, tuyệt đối không dùng nước dập lửa; cần báo người lớn, thoát nạn nơi thoáng khí và gọi số khẩn cấp 114."
            },
            {
              type: "quiz_visual",
              prompt: "Hoạt động nào sau đây giúp trường học luôn xanh – sạch – đẹp?",
              visual: { kind: "emoji_scene", emojis: "🌳🧹♻️", caption: "Bảo vệ môi trường trường học" },
              options: [
                "Vứt giấy nháp xuống ngăn bàn",
                "Bẻ cành cây trong sân trường",
                "Chăm sóc bồn hoa và bỏ rác đúng nơi quy định",
                "Vẽ bậy lên tường lớp học"
              ],
              answer: 2,
              explain: "Chăm sóc cây xanh và bỏ rác đúng nơi quy định giúp không gian học tập luôn sạch đẹp, trong lành."
            },
            {
              type: "drag_match",
              prompt: "Nối tình huống mất an toàn có thể gặp ở trường với cách phòng tránh đúng:",
              pairs: [
                {
                  left: "Lan can tầng hai",
                  right: "Không trèo lên hay nhoài người ra ngoài"
                },
                {
                  left: "Cầu thang giờ tan học",
                  right: "Đi chậm bên phải, không xô đẩy bạn"
                },
                {
                  left: "Phòng thực hành có ổ điện",
                  right: "Không nghịch dây điện hay chọc vật nhọn vào ổ"
                },
                {
                  left: "Sân trường trơn sau mưa",
                  right: "Đi lại cẩn thận, không chạy đuổi nhau"
                }
              ],
              explain: "Chủ động phòng tránh nguy cơ giúp trường học luôn là môi trường an toàn cho mọi học sinh."
            }
          ]
        },
        {
          id: "g3_tnxh_s2",
          stageNum: 2,
          title: "Cộng đồng & Hoạt động sản xuất",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép mỗi công việc với đúng nhóm hoạt động sản xuất:",
              pairs: [
                { left: "Trồng lúa, nuôi cá tra", right: "Hoạt động nông nghiệp" },
                { left: "Sản xuất ô tô, dệt vải", right: "Hoạt động công nghiệp" },
                { left: "Bán hàng siêu thị, khám bệnh", right: "Hoạt động thương mại – dịch vụ" }
              ],
              explain: "Trồng trọt, chăn nuôi thuộc nông nghiệp; chế tạo, sản xuất nhà máy thuộc công nghiệp; mua bán và chăm sóc thuộc thương mại – dịch vụ."
            },
            {
              type: "quiz_visual",
              prompt: "Khi đi tham quan di tích lịch sử – văn hóa ở địa phương, em nên làm gì?",
              options: [
                "Chạy nhảy, sờ vào hiện vật cổ",
                "Đi nhẹ, nói khẽ, giữ gìn vệ sinh và tôn trọng nội quy",
                "Khắc tên mình lên bia đá làm kỷ niệm",
                "Xả rác quanh khu vực tham quan"
              ],
              answer: 1,
              explain: "Tôn trọng nội quy, không chạm vào hiện vật và giữ gìn vệ sinh là cách bảo vệ di tích lịch sử – văn hóa."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các thói quen chi tiêu hợp lý và chưa hợp lý:",
              baskets: [
                { id: "a", label: "Chi tiêu hợp lý", color: "#10B981", emoji: "💰" },
                { id: "b", label: "Chưa hợp lý", color: "#EF4444", emoji: "💸" }
              ],
              items: [
                { text: "Mua đồ dùng học tập thật sự cần thiết", bucket: "a" },
                { text: "Bỏ ống tiết kiệm tiền mừng tuổi", bucket: "a" },
                { text: "Mua đồ chơi đắt tiền dù ở nhà đã có", bucket: "b" },
                { text: "Ăn quà vặt hết toàn bộ tiền tiêu vặt", bucket: "b" }
              ],
              explain: "Chi tiêu hợp lý là ưu tiên đồ cần thiết và biết tiết kiệm cho tương lai."
            }
          ]
        },
        {
          id: "g3_tnxh_s3",
          stageNum: 3,
          title: "Cơ quan tiêu hóa, tuần hoàn & thần kinh",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép mỗi cơ quan trong cơ thể người với chức năng chính của nó:",
              pairs: [
                { left: "Cơ quan tiêu hóa", right: "Biến đổi thức ăn thành chất dinh dưỡng" },
                { left: "Cơ quan tuần hoàn", right: "Tim co bóp đẩy máu đi khắp cơ thể" },
                { left: "Cơ quan thần kinh", right: "Điều khiển mọi suy nghĩ và hoạt động" }
              ],
              explain: "Hệ tiêu hóa hấp thụ dinh dưỡng, hệ tuần hoàn vận chuyển máu và hệ thần kinh (não, tủy sống, dây thần kinh) điều khiển toàn cơ thể."
            },
            {
              type: "quiz_visual",
              prompt: "Thói quen nào có lợi nhất cho cơ quan tiêu hóa?",
              visual: { kind: "emoji_scene", emojis: "🥗💧🦷", caption: "Chăm sóc hệ tiêu hóa" },
              options: [
                "Ăn thật nhanh để kịp đi chơi",
                "Ăn chín, uống sôi, nhai kỹ và rửa tay trước khi ăn",
                "Vừa ăn cơm vừa chạy nhảy",
                "Uống nhiều nước ngọt có ga thay nước lọc"
              ],
              answer: 1,
              explain: "Ăn chín, uống sôi, nhai kỹ giúp dạ dày tiêu hóa dễ dàng và phòng tránh ngộ độc thực phẩm."
            },
            {
              type: "story_choice",
              prompt: "Chọn cách chăm sóc cơ quan thần kinh khỏe mạnh:",
              sceneEmoji: "🧠",
              character: "Cáo Cam",
              story: "Hôm nay Cáo Cam muốn thức đến 12 giờ đêm để chơi trò chơi điện tử dù sáng mai phải đi học sớm.",
              choices: [
                {
                  text: "Tắt máy, đi ngủ trước 21h30 để não bộ được nghỉ ngơi đủ giấc",
                  correct: true,
                  outcome: "Đúng rồi! Ngủ đủ 9–10 tiếng mỗi đêm giúp trẻ tiểu học tỉnh táo và nhớ bài lâu."
                },
                {
                  text: "Uống trà đặc để thức khuya chơi tiếp",
                  correct: false,
                  outcome: "Trà đặc chứa chất kích thích không tốt cho tim mạch và giấc ngủ của trẻ em."
                },
                {
                  text: "Cứ chơi đến khi buồn ngủ rũ mới đi ngủ",
                  correct: false,
                  outcome: "Thiếu ngủ sẽ khiến cơ thể mệt mỏi và giảm tập trung vào hôm sau."
                }
              ],
              explain: "Ngủ đúng giờ, hạn chế thiết bị điện tử buổi tối giúp bảo vệ cơ quan thần kinh."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các thói quen hằng ngày: Tốt cho hệ tuần hoàn và thần kinh hay Có hại cho sức khỏe:",
              baskets: [
                {
                  id: "a",
                  label: "Tốt cho tim và não bộ",
                  color: "#10B981",
                  emoji: "❤️"
                },
                {
                  id: "b",
                  label: "Có hại cần tránh",
                  color: "#EF4444",
                  emoji: "🚫"
                }
              ],
              items: [
                {
                  text: "Ngủ đủ 9–10 tiếng mỗi đêm, đúng giờ",
                  bucket: "a"
                },
                {
                  text: "Tập thể dục đều đặn, ăn đủ rau quả",
                  bucket: "a"
                },
                {
                  text: "Thức khuya chơi điện tử quá giờ",
                  bucket: "b"
                },
                {
                  text: "Uống nhiều nước ngọt có ga thay nước lọc",
                  bucket: "b"
                }
              ],
              explain: "Ngủ đủ giấc, vận động hợp lý và hạn chế thiết bị điện tử buổi tối giúp hệ thần kinh và tim mạch khỏe mạnh."
            }
          ]
        },
        {
          id: "g3_tnxh_s4",
          stageNum: 4,
          title: "Thử thách Boss: Sinh vật & Trái Đất",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép các bộ phận của cây với chức năng tương ứng:",
              pairs: [
                { left: "Rễ cây", right: "Hút nước và muối khoáng từ đất" },
                { left: "Thân cây", right: "Vận chuyển nước và nâng đỡ tán lá" },
                { left: "Lá cây", right: "Quang hợp tạo chất dinh dưỡng và hô hấp" },
                { left: "Hoa và quả", right: "Giúp cây sinh sản và duy trì nòi giống" }
              ],
              explain: "Mỗi bộ phận của thực vật đảm nhận một nhiệm vụ phối hợp chặt chẽ giúp cây sinh trưởng."
            },
            {
              type: "quiz_visual",
              prompt: "Nếu buổi sáng em đứng quay mặt về hướng Mặt Trời mọc, phía sau lưng em là hướng nào?",
              visual: { kind: "emoji_scene", emojis: "🌅🧭", caption: "Xác định phương hướng" },
              options: ["Hướng Đông", "Hướng Tây", "Hướng Nam", "Hướng Bắc"],
              answer: 1,
              explain: "Mặt Trời mọc ở hướng Đông. Nếu mặt quay về hướng Đông thì sau lưng là hướng Tây, tay trái chỉ hướng Bắc và tay phải chỉ hướng Nam."
            },
            {
              type: "quiz_visual",
              prompt: "Trong Hệ Mặt Trời, Trái Đất chuyển động quanh thiên thể nào để tạo nên các mùa và năm?",
              options: ["Mặt Trăng", "Mặt Trời", "Sao Hỏa", "Sao Kim"],
              answer: 1,
              explain: "Trái Đất vừa tự quay quanh mình nó (tạo ngày và đêm), vừa chuyển động quanh Mặt Trời (tạo thành năm)."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu kiến thức chuẩn về Mặt Trời và bốn phương hướng trên Trái Đất:",
              hint: "Buổi sáng Mặt Trời mọc ở hướng nào?",
              tokens: [
                "và lặn",
                "ở hướng Đông",
                "ở hướng Tây.",
                "Mặt Trời mọc"
              ],
              answerOrder: [
                "Mặt Trời mọc",
                "ở hướng Đông",
                "và lặn",
                "ở hướng Tây."
              ],
              joinWith: " ",
              explain: "Do Trái Đất tự quay từ Tây sang Đông, ta thấy Mặt Trời mọc ở hướng Đông và lặn ở hướng Tây."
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
      description: "Thông tin & máy tính, gõ bàn phím bằng 10 ngón, an toàn thông tin số và sử dụng, sáng tạo sản phẩm công nghệ.",
      stages: [
        {
          id: "g3_tin_hoc_cong_nghe_s1",
          stageNum: 1,
          title: "Thông tin & Bộ phận máy tính",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép 4 bộ phận cơ bản của máy tính để bàn với chức năng chính:",
              pairs: [
                { left: "Màn hình", right: "Hiển thị kết quả làm việc của máy tính" },
                { left: "Thân máy", right: "Xử lý thông tin (chứa bộ xử lý)" },
                { left: "Bàn phím", right: "Gõ chữ cái, số và ký hiệu vào máy" },
                { left: "Chuột máy tính", right: "Điều khiển con trỏ chọn đối tượng" }
              ],
              explain: "Máy tính để bàn gồm 4 bộ phận cơ bản: thân máy, màn hình, bàn phím và chuột."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các ví dụ sau vào đúng dạng thông tin (Âm thanh hay Hình ảnh):",
              baskets: [
                { id: "a", label: "Thông tin dạng âm thanh", color: "#6366F1", emoji: "🔊" },
                { id: "b", label: "Thông tin dạng hình ảnh", color: "#10B981", emoji: "🖼️" }
              ],
              items: [
                { text: "Tiếng trống trường báo giờ ra chơi", bucket: "a" },
                { text: "Tiếng còi xe cứu hỏa", bucket: "a" },
                { text: "Đèn tín hiệu giao thông màu đỏ", bucket: "b" },
                { text: "Biển báo cấm đi ngược chiều", bucket: "b" }
              ],
              explain: "Thông tin có 3 dạng phổ biến: chữ, âm thanh và hình ảnh. Con người tiếp nhận thông tin để đưa ra quyết định phù hợp."
            },
            {
              type: "quiz_visual",
              prompt: "Khi đèn giao thông chuyển màu đỏ, em tiếp nhận thông tin và đưa ra quyết định nào?",
              visual: { kind: "emoji_scene", emojis: "🚦🔴🚶", caption: "Thông tin và quyết định" },
              options: [
                "Chạy nhanh qua đường",
                "Dừng lại trước vạch kẻ chờ đèn xanh",
                "Đứng giữa lòng đường",
                "Nhắm mắt bước đi"
              ],
              answer: 1,
              explain: "Thông tin là 'đèn đỏ', quyết định đúng là 'dừng lại' để bảo đảm an toàn giao thông."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp 3 bước trong quá trình con người xử lí thông tin hằng ngày:",
              hint: "Nghe/nhìn trước, rồi suy nghĩ, sau đó mới hành động.",
              tokens: [
                "Ra quyết định",
                "Xử lí thông tin",
                "Tiếp nhận thông tin"
              ],
              answerOrder: [
                "Tiếp nhận thông tin",
                "Xử lí thông tin",
                "Ra quyết định"
              ],
              joinWith: " → ",
              explain: "Con người tiếp nhận thông tin qua giác quan, bộ não xử lí thông tin rồi đưa ra quyết định phù hợp."
            }
          ]
        },
        {
          id: "g3_tin_hoc_cong_nghe_s2",
          stageNum: 2,
          title: "Tư thế ngồi & Gõ bàn phím chuẩn",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Trên bàn phím máy tính, hai phím có gai (gờ nổi) giúp đặt hai ngón trỏ ở hàng phím cơ sở là phím nào?",
              visual: { kind: "emoji_scene", emojis: "⌨️👐", caption: "Hàng phím cơ sở" },
              options: ["A và L", "F và J", "Q và P", "S và K"],
              answer: 1,
              explain: "Hai phím F và J có gờ nổi nhỏ ở mặt phím để hai ngón trỏ đặt đúng vị trí xuất phát trên hàng phím cơ sở."
            },
            {
              type: "quiz_visual",
              prompt: "Tư thế ngồi sử dụng máy tính nào là đúng và bảo vệ mắt, cột sống?",
              options: [
                "Ngồi gù lưng, mắt dí sát màn hình 15 cm",
                "Lưng thẳng, vai thả lỏng, mắt cách màn hình 50–80 cm",
                "Nằm sấp trên bàn để gõ phím",
                "Ngồi nghiêng hẳn sang một bên"
              ],
              answer: 1,
              explain: "Ngồi thẳng lưng, mắt ngang tầm hoặc hơi nhìn xuống màn hình khoảng 50–80 cm giúp tránh cận thị và cong vẹo cột sống."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp đúng thứ tự 4 bước tắt máy tính Windows an toàn:",
              hint: "Từ nút Start đến tắt nguồn hoàn toàn",
              tokens: ["chọn Power", "Nhấn nút Start", "đóng ứng dụng", "chọn Shut down"],
              answerOrder: ["đóng ứng dụng", "Nhấn nút Start", "chọn Power", "chọn Shut down"],
              joinWith: " → ",
              explain: "Quy trình tắt máy an toàn: đóng các ứng dụng đang mở → nhấn Start → chọn Power → chọn Shut down."
            },
            {
              type: "drag_match",
              prompt: "Nối tên các hàng phím ở khu vực chính của bàn phím với phím tiêu biểu:",
              pairs: [
                {
                  left: "Hàng phím số",
                  right: "Chứa các số 1, 2, 3, ..., 0"
                },
                {
                  left: "Hàng phím trên",
                  right: "Chứa Q, W, E, R, T, Y"
                },
                {
                  left: "Hàng phím cơ sở",
                  right: "Chứa A, S, D, F, G, H, J, K, L"
                },
                {
                  left: "Hàng phím dưới",
                  right: "Chứa Z, X, C, V, B, N, M"
                }
              ],
              explain: "Đặt các ngón tay đúng vị trí xuất phát ở hàng phím cơ sở (trên hai phím có gai F và J) giúp gõ nhanh và chuẩn xác."
            }
          ]
        },
        {
          id: "g3_tin_hoc_cong_nghe_s3",
          stageNum: 3,
          title: "Thiết bị công nghệ & An toàn điện",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại những thứ thuộc Sản phẩm công nghệ hay Đối tượng tự nhiên:",
              baskets: [
                { id: "a", label: "Sản phẩm công nghệ", color: "#6366F1", emoji: "💡" },
                { id: "b", label: "Đối tượng tự nhiên", color: "#10B981", emoji: "🌿" }
              ],
              items: [
                { text: "Đèn học để bàn", bucket: "a" },
                { text: "Quạt điện", bucket: "a" },
                { text: "Ánh nắng mặt trời", bucket: "b" },
                { text: "Dòng suối tự nhiên", bucket: "b" }
              ],
              explain: "Sản phẩm công nghệ do con người thiết kế, chế tạo ra để phục vụ đời sống (đèn học, quạt điện)."
            },
            {
              type: "story_choice",
              prompt: "Giúp Cáo Cam sử dụng đèn học đúng cách vào buổi tối:",
              sceneEmoji: "💡",
              character: "Cáo Cam",
              story: "Cáo Cam ngồi viết bài bằng tay phải và chuẩn bị bật chiếc đèn bàn học.",
              choices: [
                {
                  text: "Đặt đèn ở phía bên trái bàn học để ánh sáng không bị tay phải che khuất",
                  correct: true,
                  outcome: "Tuyệt vời! Ánh sáng chiếu từ bên trái sang giúp tránh bóng đổ lên trang vở."
                },
                {
                  text: "Chiếu thẳng bóng đèn vào mắt mình cho sáng rõ",
                  correct: false,
                  outcome: "Chói mắt lắm! Ánh sáng chiếu trực tiếp vào mắt dễ gây mỏi và hại mắt."
                },
                {
                  text: "Tắt hết đèn phòng, chỉ để mỗi màn hình máy tính sáng",
                  correct: false,
                  outcome: "Độ tương phản quá cao trong phòng tối sẽ làm mắt nhanh mỏi."
                }
              ],
              explain: "Người thuận tay phải nên đặt đèn học ở phía bên trái (ngược lại với người thuận tay trái) và điều chỉnh chụp đèn hướng xuống mặt bàn."
            },
            {
              type: "quiz_visual",
              prompt: "Khi tay đang ướt vừa rửa xong, em có được cắm phích quạt điện vào ổ cắm không?",
              options: [
                "Được, vì nước làm mát tay",
                "Không, phải lau thật khô tay trước khi chạm vào thiết bị điện",
                "Chỉ cần cầm nhẹ một tay là được",
                "Cắm thật nhanh rồi rút tay ra"
              ],
              answer: 1,
              explain: "Nước dẫn điện! Tuyệt đối lau thật khô tay mới chạm vào công tắc hay phích cắm điện."
            },
            {
              type: "drag_match",
              prompt: "Nối bộ phận của chiếc đèn học thông minh với tác dụng chính của nó:",
              pairs: [
                {
                  left: "Đế đèn",
                  right: "Giữ đèn đứng vững trên mặt bàn"
                },
                {
                  left: "Thân đèn linh hoạt",
                  right: "Điều chỉnh độ cao và góc chiếu sáng"
                },
                {
                  left: "Chụp đèn",
                  right: "Tập trung ánh sáng xuống vở, chống chói mắt"
                },
                {
                  left: "Công tắc nguồn",
                  right: "Bật, tắt và chọn mức sáng phù hợp"
                }
              ],
              explain: "Hiểu rõ công dụng từng bộ phận giúp em sử dụng đèn học an toàn, bền lâu và bảo vệ thị lực."
            }
          ]
        },
        {
          id: "g3_tin_hoc_cong_nghe_s4",
          stageNum: 4,
          title: "Thử thách Boss: Tư duy thuật toán & Sáng tạo",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "word_builder",
              prompt: "Sắp xếp các bước làm biển báo giao thông bằng bìa giấy theo quy trình công nghệ đúng:",
              hint: "Chuẩn bị → Cắt tạo hình → Vẽ trang trí → Lắp hoàn chỉnh",
              tokens: ["Vẽ nội dung biển báo", "Gắn cột vào đế và hoàn thiện", "Chuẩn bị vật liệu, dụng cụ", "Cắt hình biển báo và cột"],
              answerOrder: ["Chuẩn bị vật liệu, dụng cụ", "Cắt hình biển báo và cột", "Vẽ nội dung biển báo", "Gắn cột vào đế và hoàn thiện"],
              joinWith: " → ",
              explain: "Làm sản phẩm thủ công theo đúng trình tự giúp tiết kiệm vật liệu và tạo sản phẩm đẹp, chắc chắn."
            },
            {
              type: "story_choice",
              prompt: "Bảo vệ thông tin cá nhân khi sử dụng Internet:",
              sceneEmoji: "🔐",
              character: "Cáo Cam",
              story: "Một trang web lạ hiện lên thông báo: 'Chúc mừng bạn trúng thưởng, hãy nhập họ tên, địa chỉ nhà và số điện thoại bố mẹ để nhận quà!'",
              choices: [
                {
                  text: "Không nhập thông tin, đóng trang web và báo ngay cho bố mẹ hoặc thầy cô",
                  correct: true,
                  outcome: "Rất cảnh giác! Đây là kỹ năng an toàn số cực kỳ quan trọng."
                },
                {
                  text: "Điền đầy đủ địa chỉ nhà để người ta mang quà tới",
                  correct: false,
                  outcome: "Nguy hiểm! Kẻ xấu có thể lợi dụng thông tin cá nhân của gia đình em."
                },
                {
                  text: "Gửi đường link đó cho cả lớp cùng điền",
                  correct: false,
                  outcome: "Không chia sẻ đường link lạ chưa được người lớn kiểm chứng."
                }
              ],
              explain: "Không bao giờ tiết lộ tên thật, địa chỉ, số điện thoại hay mật khẩu cho người lạ hoặc trang web không đáng tin cậy."
            },
            {
              type: "quiz_visual",
              prompt: "Chia một công việc lớn thành nhiều bước nhỏ theo thứ tự hợp lý để giải quyết dễ hơn là cách rèn luyện tư duy gì trong Tin học?",
              options: ["Tư duy đoán mò", "Tư duy giải quyết vấn đề từng bước", "Làm ngẫu nhiên không cần kế hoạch", "Bỏ qua bước chuẩn bị"],
              answer: 1,
              explain: "Chia nhỏ công việc thành các bước rõ ràng (từng bước tuần tự) giúp ta thực hiện nhanh, ít sai sót — đó là nền tảng tư duy thuật toán."
            },
            {
              type: "sort_baskets",
              prompt: "Thực hành Công dân số lớp 3 (TT 02/2025): Phân loại thông tin Nên giữ bí mật và Có thể giới thiệu nhẹ nhàng:",
              baskets: [
                {
                  id: "a",
                  label: "Bí mật phải bảo vệ",
                  color: "#EF4444",
                  emoji: "🔐"
                },
                {
                  id: "b",
                  label: "Thông tin chia sẻ được",
                  color: "#10B981",
                  emoji: "🌟"
                }
              ],
              items: [
                {
                  text: "Mật khẩu tài khoản học tập và số điện thoại bố mẹ",
                  bucket: "a"
                },
                {
                  text: "Địa chỉ nhà riêng và lịch trình đi học hằng ngày",
                  bucket: "a"
                },
                {
                  text: "Sở thích đọc truyện tranh hoặc vẽ tranh",
                  bucket: "b"
                },
                {
                  text: "Môn học em yêu thích ở trường",
                  bucket: "b"
                }
              ],
              explain: "Không bao giờ chia sẻ mật khẩu, địa chỉ nhà hay số điện thoại lên mạng để tránh rủi ro mất an toàn."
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
      description: "Yêu Tổ quốc Việt Nam, quan tâm hàng xóm láng giềng, ham học hỏi, giữ lời hứa, xử lý bất hòa và tuân thủ quy tắc công cộng.",
      stages: [
        {
          id: "g3_dao_duc_s1",
          stageNum: 1,
          title: "Yêu Tổ quốc & Tình làng nghĩa xóm",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Khi dự lễ chào cờ và hát Quốc ca, học sinh cần có thái độ như thế nào?",
              visual: { kind: "emoji_scene", emojis: "🇻🇳🎺🫡", caption: "Lễ chào cờ đầu tuần" },
              options: [
                "Nói chuyện riêng với bạn bên cạnh",
                "Đứng nghiêm trang, mắt hướng về Quốc kỳ và hát to rõ ràng",
                "Ngồi xuống ghế vì mỏi chân",
                "Đùa nghịch trong hàng"
              ],
              answer: 1,
              explain: "Đứng nghiêm trang, hướng về lá cờ Tổ quốc và hát Quốc ca thể hiện lòng yêu nước và niềm tự hào dân tộc."
            },
            {
              type: "story_choice",
              prompt: "Ứng xử với hàng xóm láng giềng:",
              sceneEmoji: "🏡",
              character: "Cáo Cam",
              story: "Bác hàng xóm nhà bên đi chợ về xách hai túi đồ nặng, đúng lúc Cáo Cam đang đứng trước cổng.",
              choices: [
                {
                  text: "Lễ phép chào bác và chạy lại mở cổng, phụ bác xách túi nhẹ vào sân",
                  correct: true,
                  outcome: "Bác hàng xóm rất vui và khen Cáo Cam ngoan ngoãn, biết quan tâm mọi người!"
                },
                {
                  text: "Quay mặt đi chỗ khác giả vờ không nhìn thấy",
                  correct: false,
                  outcome: "Làm ngơ trước người hàng xóm sẽ khiến tình cảm láng giềng xa cách."
                },
                {
                  text: "Đóng sập cổng nhà mình lại",
                  correct: false,
                  outcome: "Hành động đó thiếu thân thiện và không lễ phép với người lớn tuổi."
                }
              ],
              explain: "Kính trọng, lễ phép và sẵn sàng giúp đỡ hàng xóm láng giềng là nét đẹp truyền thống của người Việt Nam."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các việc làm thể hiện tình yêu quê hương đất nước:",
              baskets: [
                { id: "a", label: "Nên làm", color: "#10B981", emoji: "👍" },
                { id: "b", label: "Không nên làm", color: "#EF4444", emoji: "👎" }
              ],
              items: [
                { text: "Tìm hiểu lịch sử và danh lam thắng cảnh Việt Nam", bucket: "a" },
                { text: "Giữ gìn vệ sinh môi trường nơi mình sống", bucket: "a" },
                { text: "Xả rác xuống sông, hồ quê hương", bucket: "b" },
                { text: "Chê bai trang phục truyền thống dân tộc", bucket: "b" }
              ],
              explain: "Yêu Tổ quốc bắt đầu từ những việc nhỏ: trân trọng văn hóa, bảo vệ môi trường và chăm chỉ học tập."
            }
          ]
        },
        {
          id: "g3_dao_duc_s2",
          stageNum: 2,
          title: "Ham học hỏi & Giữ lời hứa",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "story_choice",
              prompt: "Rèn đức tính giữ lời hứa:",
              sceneEmoji: "🤝",
              character: "Cáo Cam",
              story: "Cáo Cam đã hứa với bạn Lan chiều nay sẽ mang quyển truyện tranh qua cho bạn mượn, nhưng chiều lại có phim hoạt hình rất hay.",
              choices: [
                {
                  text: "Đúng hẹn mang truyện sang cho bạn Lan như đã hứa rồi mới về xem sau",
                  correct: true,
                  outcome: "Chính xác! Giữ lời hứa giúp bạn bè tin tưởng và quý mến em hơn."
                },
                {
                  text: "Ở nhà xem hết phim rồi hôm sau nói dối là quên",
                  correct: false,
                  outcome: "Nói dối và thất hứa sẽ làm bạn Lan thất vọng và mất lòng tin."
                },
                {
                  text: "Tắt điện thoại để bạn không gọi nhắc được",
                  correct: false,
                  outcome: "Trốn tránh trách nhiệm không phải cách cư xử của người bạn tốt."
                }
              ],
              explain: "Giữ lời hứa là thực hiện đúng điều mình đã cam kết; nếu có việc bất khả kháng cần xin lỗi và báo trước kịp thời."
            },
            {
              type: "quiz_visual",
              prompt: "Biểu hiện nào chứng tỏ em là người ham học hỏi?",
              options: [
                "Gặp bài khó liền gấp sách lại không làm nữa",
                "Chủ động đặt câu hỏi, đọc thêm sách và hỏi thầy cô khi chưa hiểu",
                "Chỉ học thuộc lòng mà không cần hiểu nghĩa",
                "Chép bài của bạn cho nhanh"
              ],
              answer: 1,
              explain: "Ham học hỏi là luôn tò mò khám phá tri thức mới, mạnh dạn hỏi và kiên trì tìm lời giải."
            },
            {
              type: "word_builder",
              prompt: "Ghép thành câu tục ngữ khuyên chúng ta chăm chỉ học hỏi:",
              hint: "Học từ thầy và học từ bạn bè",
              tokens: ["không tày", "Học thầy", "học bạn"],
              answerOrder: ["Học thầy", "không tày", "học bạn"],
              joinWith: " ",
              explain: "'Học thầy không tày học bạn' khuyên ta bên cạnh việc học từ thầy cô còn cần học hỏi điều hay từ bạn bè."
            }
          ]
        },
        {
          id: "g3_dao_duc_s3",
          stageNum: 3,
          title: "Khám phá bản thân & Xử lý bất hòa",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "story_choice",
              prompt: "Giải quyết bất hòa với bạn bè:",
              sceneEmoji: "💢",
              character: "Cáo Cam",
              story: "Trong lúc chơi đá cầu, bạn Nam vô tình đá cầu bay vào cặp sách khiến Cáo Cam bực mình.",
              choices: [
                {
                  text: "Hít thở sâu bình tĩnh, nói nhẹ nhàng để bạn xin lỗi và kiểm tra lại cặp",
                  correct: true,
                  outcome: "Tuyệt vời! Bình tĩnh lắng nghe và trao đổi nhẹ nhàng giúp giữ vững tình bạn."
                },
                {
                  text: "Đẩy ngã bạn Nam ngay lập tức",
                  correct: false,
                  outcome: "Dùng bạo lực sẽ làm bạn bị thương và khiến chuyện nhỏ hóa to."
                },
                {
                  text: "Mắng bạn và từ mặt cả tuần",
                  correct: false,
                  outcome: "Nóng giận không giải quyết được vấn đề mà làm cả hai cùng buồn."
                }
              ],
              explain: "Khi xảy ra bất hòa, hãy bình tĩnh, lắng nghe đối phương và dùng lời nói tôn trọng để tìm giải pháp hòa bình."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại những điều giúp em phát huy điểm mạnh và khắc phục điểm yếu:",
              baskets: [
                { id: "a", label: "Cách rèn luyện tích cực", color: "#10B981", emoji: "🌟" },
                { id: "b", label: "Thái độ chưa phù hợp", color: "#EF4444", emoji: "🌧️" }
              ],
              items: [
                { text: "Tự hào điểm mạnh nhưng không kiêu ngạo", bucket: "a" },
                { text: "Lập kế hoạch sửa dần thói quen hay quên", bucket: "a" },
                { text: "Tự ti nghĩ mình chẳng làm được gì", bucket: "b" },
                { text: "Chê cười điểm yếu của bạn khác", bucket: "b" }
              ],
              explain: "Mỗi người đều có ưu điểm và hạn chế riêng; biết trân trọng bản thân và cố gắng sửa lỗi sẽ giúp ta tiến bộ mỗi ngày."
            },
            {
              type: "quiz_visual",
              prompt: "Khi lỡ làm rách trang sách mượn của thư viện, hành động nào thể hiện trách nhiệm?",
              options: [
                "Lén nhét lại vào kệ sách rồi đi về",
                "Báo với cô thủ thư, nhận lỗi và cùng dán sửa cẩn thận",
                "Đổ lỗi cho bạn ngồi cạnh",
                "Giữ luôn quyển sách không trả"
              ],
              answer: 1,
              explain: "Dũng cảm nhận lỗi và tìm cách khắc phục hậu quả là biểu hiện của người có trách nhiệm."
            }
          ]
        },
        {
          id: "g3_dao_duc_s4",
          stageNum: 4,
          title: "Thử thách Boss: Quy tắc nơi công cộng",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép mỗi địa điểm công cộng với quy tắc ứng xử văn minh phù hợp:",
              pairs: [
                { left: "Bệnh viện", right: "Đi nhẹ, nói khẽ, giữ yên tĩnh cho bệnh nhân" },
                { left: "Rạp chiếu phim", right: "Tắt chuông điện thoại, không gác chân lên ghế trước" },
                { left: "Điểm chờ xe buýt", right: "Xếp hàng trật tự, nhường ghế cho người già" },
                { left: "Công viên", right: "Không giẫm lên cỏ, không bẻ hoa" }
              ],
              explain: "Tuân thủ quy tắc ở từng nơi công cộng giúp cuộc sống văn minh, an toàn và thoải mái cho mọi người."
            },
            {
              type: "quiz_visual",
              prompt: "Khi đi bộ trên đoạn đường không có vỉa hè, em cần đi như thế nào để an toàn?",
              visual: { kind: "emoji_scene", emojis: "🚶🛣️⚠️", caption: "An toàn đường bộ" },
              options: [
                "Đi giữa lòng đường cho rộng rãi",
                "Đi sát mép đường bên phải và quan sát xe cộ",
                "Dàn hàng ngang 4 người nói chuyện",
                "Vừa đi vừa đá bóng dưới lòng đường"
              ],
              answer: 1,
              explain: "Khi đường không có vỉa hè, người đi bộ phải đi sát mép đường bên phải và luôn chú ý quan sát."
            },
            {
              type: "story_choice",
              prompt: "Vượt chặng cuối cùng với hành động đẹp!",
              sceneEmoji: "🚌",
              character: "Cáo Cam",
              story: "Trên xe buýt đông khách, Cáo Cam đang ngồi ghế thì thấy một bà cụ chống gậy bước lên xe.",
              choices: [
                {
                  text: "Đứng dậy nhường ghế ngay và lễ phép mời bà ngồi",
                  correct: true,
                  outcome: "Hoan hô Cáo Cam! Hành động nhỏ nhưng lan tỏa yêu thương thật lớn."
                },
                {
                  text: "Nhắm mắt giả vờ đang ngủ say",
                  correct: false,
                  outcome: "Làm vậy bà cụ sẽ phải đứng chênh vênh rất nguy hiểm khi xe chạy."
                },
                {
                  text: "Ngồi im vì mình lên xe trước",
                  correct: false,
                  outcome: "Nhường ghế cho người già, phụ nữ mang thai và em nhỏ là phép lịch sự tối thiểu."
                }
              ],
              explain: "Kính già yêu trẻ, nhường nhịn nơi công cộng là phẩm chất đạo đức đáng quý."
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
      description: "Cao độ nốt nhạc và hình nốt, nhạc cụ dân tộc, pha màu cơ bản – thứ cấp, gam màu nóng lạnh và sáng tạo tạo hình.",
      stages: [
        {
          id: "g3_nghe_thuat_s1",
          stageNum: 1,
          title: "Khuông nhạc & 7 nốt cơ bản",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Quan sát dãy nốt nhạc sau. Nốt thứ ba trong gam Đô trưởng đi lên là nốt gì?",
              visual: { kind: "music_notes", notes: ["Đô", "Rê", "Mi", "Fa", "Son"] },
              options: ["Rê", "Mi", "Fa", "Son"],
              answer: 1,
              explain: "Thứ tự 7 nốt nhạc cơ bản từ thấp đến cao là: Đô – Rê – Mi – Fa – Son – La – Si. Nốt thứ ba là Mi."
            },
            {
              type: "drag_match",
              prompt: "Ghép tên hình nốt nhạc với số phách (giá trị trường độ) cơ bản trong nhịp 2/4:",
              pairs: [
                { left: "Nốt trắng", right: "2 phách" },
                { left: "Nốt đen", right: "1 phách" },
                { left: "Nốt móc đơn", right: "1/2 phách" }
              ],
              explain: "Nốt trắng ngân dài 2 phách, nốt đen 1 phách, nốt móc đơn 1/2 phách."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các nốt nhạc theo thứ tự cao độ đi lên từ Đô đến Son:",
              hint: "5 nốt đầu tiên của thang âm",
              tokens: ["Son", "Mi", "Đô", "Fa", "Rê"],
              answerOrder: ["Đô", "Rê", "Mi", "Fa", "Son"],
              joinWith: " – ",
              explain: "Thứ tự cao độ tăng dần là: Đô – Rê – Mi – Fa – Son."
            }
          ]
        },
        {
          id: "g3_nghe_thuat_s2",
          stageNum: 2,
          title: "Màu cơ bản & Pha màu sáng tạo",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Khi pha màu Đỏ với màu Xanh lam theo tỉ lệ bằng nhau, ta thu được màu gì?",
              visual: { kind: "color_mix", c1: "#EF4444", c2: "#3B82F6", label1: "Đỏ", label2: "Xanh lam" },
              options: ["Màu Xanh lục", "Màu Tím", "Màu Da cam", "Màu Nâu"],
              answer: 1,
              explain: "Đỏ + Xanh lam = Tím; Đỏ + Vàng = Da cam; Vàng + Xanh lam = Xanh lục."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các màu sắc vào nhóm Màu nóng hoặc Màu lạnh:",
              baskets: [
                { id: "a", label: "Màu nóng (ấm áp)", color: "#EF4444", emoji: "🔥" },
                { id: "b", label: "Màu lạnh (mát mẻ)", color: "#0EA5E9", emoji: "❄️" }
              ],
              items: [
                { text: "Màu đỏ rực", bucket: "a" },
                { text: "Màu vàng cam", bucket: "a" },
                { text: "Màu xanh nước biển", bucket: "b" },
                { text: "Màu xanh lá cây", bucket: "b" }
              ],
              explain: "Màu nóng gợi cảm giác ấm áp, rực rỡ (đỏ, cam, vàng); màu lạnh gợi cảm giác mát dịu (xanh lam, xanh lục, tím lam)."
            },
            {
              type: "quiz_visual",
              prompt: "Ba màu cơ bản (màu gốc) không thể tạo ra bằng cách pha trộn từ màu khác là:",
              options: [
                "Đỏ, Cam, Tím",
                "Đỏ, Vàng, Xanh lam",
                "Xanh lục, Tím, Nâu",
                "Trắng, Đen, Xám"
              ],
              answer: 1,
              explain: "Ba màu cơ bản trong hội họa là Đỏ, Vàng và Xanh lam."
            }
          ]
        },
        {
          id: "g3_nghe_thuat_s3",
          stageNum: 3,
          title: "Nhạc cụ & Đường nét trang trí",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép tên nhạc cụ với cách tạo ra âm thanh đặc trưng:",
              pairs: [
                { left: "Song loan / Thanh phách", right: "Gõ nhịp" },
                { left: "Sáo trúc", right: "Thổi hơi" },
                { left: "Đàn bầu", right: "Gảy dây" }
              ],
              explain: "Song loan và thanh phách thuộc bộ gõ; sáo trúc thuộc bộ hơi; đàn bầu là nhạc cụ dây truyền thống Việt Nam."
            },
            {
              type: "quiz_visual",
              prompt: "Để trang trí đường diềm thật hài hòa, họa tiết lặp đi lặp lại hoặc xen kẽ cần chú ý yếu tố nào?",
              visual: { kind: "emoji_scene", emojis: "🌸🔷🌸🔷", caption: "Họa tiết đường diềm" },
              options: [
                "Vẽ thật lộn xộn mỗi ô một kiểu",
                "Sắp xếp đều đặn, cân đối và phối màu hài hòa",
                "Chỉ dùng duy nhất màu đen cho toàn bộ",
                "Bỏ trống một nửa đường diềm"
              ],
              answer: 1,
              explain: "Trang trí đường diềm cần sự lặp lại nhịp nhàng, cân đối về hình và màu sắc."
            },
            {
              type: "quiz_visual",
              prompt: "Khi vẽ bức tranh 'Chú bộ đội hải quân', nhân vật chính nên được vẽ như thế nào để nổi bật?",
              options: [
                "Vẽ thật nhỏ ở góc dưới tờ giấy",
                "Vẽ kích thước lớn, rõ ràng ở phần trọng tâm bức tranh",
                "Vẽ trùng màu với nền trời để ẩn đi",
                "Chỉ vẽ mỗi mũ mà không vẽ người"
              ],
              answer: 1,
              explain: "Trong bố cục tranh, hình ảnh chính cần đặt ở vị trí nổi bật, kích thước hợp lý và có màu sắc rõ nét hơn nền."
            }
          ]
        },
        {
          id: "g3_nghe_thuat_s4",
          stageNum: 4,
          title: "Thử thách Boss: Xưởng nghệ sĩ nhí",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "story_choice",
              prompt: "Sáng tạo sản phẩm mĩ thuật thân thiện môi trường:",
              sceneEmoji: "🎨",
              character: "Cáo Cam",
              story: "Lớp Cáo Cam tổ chức triển lãm tạo hình con vật từ vật liệu tái chế đã qua sử dụng.",
              choices: [
                {
                  text: "Rửa sạch lõi giấy, chai nhựa cũ rồi cắt dán, tô màu tạo chú sâu nhiều màu",
                  correct: true,
                  outcome: "Sáng tạo tuyệt vời! Em vừa có đồ chơi đẹp vừa góp phần giảm rác thải."
                },
                {
                  text: "Mua một thùng nhựa mới tinh rồi đập vỡ ra để dán",
                  correct: false,
                  outcome: "Làm vậy rất lãng phí và không đúng ý nghĩa tái chế."
                },
                {
                  text: "Dùng mảnh thủy tinh vỡ sắc nhọn làm đồ chơi",
                  correct: false,
                  outcome: "Nguy hiểm lắm! Thủy tinh vỡ dễ gây đứt tay."
                }
              ],
              explain: "Vật liệu tái chế an toàn gồm bìa carton, lõi giấy, chai nhựa sạch, nắp chai, lá cây khô..."
            },
            {
              type: "quiz_visual",
              prompt: "Kết hợp pha màu Xanh lam và màu Vàng sẽ tạo thành màu gì để tô tán cây?",
              visual: { kind: "color_mix", c1: "#3B82F6", c2: "#FACC15", label1: "Xanh lam", label2: "Vàng" },
              options: ["Màu Cam", "Màu Tím", "Màu Xanh lục", "Màu Hồng"],
              answer: 2,
              explain: "Xanh lam + Vàng = Xanh lục (màu xanh lá cây)."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các bước vẽ tranh đề tài theo trình tự chuẩn:",
              hint: "Từ tìm ý tưởng đến hoàn thiện màu sắc",
              tokens: ["Vẽ hình ảnh chính, phụ", "Chọn nội dung đề tài", "Tô màu hoàn thiện", "Phác mảng bố cục"],
              answerOrder: ["Chọn nội dung đề tài", "Phác mảng bố cục", "Vẽ hình ảnh chính, phụ", "Tô màu hoàn thiện"],
              joinWith: " → ",
              explain: "Quy trình vẽ tranh chuẩn: Chọn đề tài → Phác mảng bố cục → Vẽ chi tiết hình chính, phụ → Tô màu đậm nhạt."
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
      description: "Đội hình đội ngũ, bài tập phát triển chung, tư thế vận động cơ bản, trò chơi vận động và giữ vệ sinh khi tập luyện.",
      stages: [
        {
          id: "g3_the_chat_s1",
          stageNum: 1,
          title: "Khởi động & Đội hình đội ngũ",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Vì sao trước khi tập thể dục hoặc chơi thể thao chúng ta cần khởi động các khớp cổ, vai, gối, cổ tay, cổ chân?",
              visual: { kind: "emoji_scene", emojis: "🤸‍♂️⏱️💪", caption: "Khởi động trước giờ tập" },
              options: [
                "Cho mất thời gian bớt phải chạy",
                "Làm nóng cơ thể, khớp dẻo dai và phòng tránh chấn thương",
                "Chỉ để cho đẹp đội hình",
                "Không cần khởi động cũng được"
              ],
              answer: 1,
              explain: "Khởi động giúp tăng tuần hoàn máu, làm nóng cơ khớp và giảm nguy cơ bong gân, chuột rút."
            },
            {
              type: "drag_match",
              prompt: "Ghép khẩu lệnh đội hình với động tác thực hiện đúng:",
              pairs: [
                { left: "Nghiêm!", right: "Đứng thẳng, hai gót chân chạm nhau, mắt nhìn thẳng" },
                { left: "Nghỉ!", right: "Chùng một gối xuống, hai tay thả lỏng tự nhiên" },
                { left: "Bên trái – quay!", right: "Dùng gót chân trái và mũi chân phải làm trụ quay 90° sang trái" }
              ],
              explain: "Thực hiện đúng khẩu lệnh giúp đội hình hàng lối đều, đẹp và tập trung."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp thứ tự đúng trong một buổi tập thể dục:",
              hint: "Từ bắt đầu đến kết thúc buổi tập",
              tokens: ["Tập bài chính", "Thả lỏng hồi tĩnh", "Khởi động"],
              answerOrder: ["Khởi động", "Tập bài chính", "Thả lỏng hồi tĩnh"],
              joinWith: " → ",
              explain: "Mọi buổi tập thể dục an toàn đều gồm 3 phần: Khởi động → Tập luyện chính → Thả lỏng hồi tĩnh."
            }
          ]
        },
        {
          id: "g3_the_chat_s2",
          stageNum: 2,
          title: "Bài tập phát triển chung & Thăng bằng",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Động tác nào giúp phát triển cơ bụng và sự dẻo dai của cột sống hai bên?",
              options: ["Động tác vươn thở", "Động tác lườn", "Động tác nhảy", "Đứng nghiêm"],
              answer: 1,
              explain: "Động tác lườn (nghiêng người sang trái, sang phải) giúp kéo giãn và làm khỏe cơ liên sườn, cột sống."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các tư thế sau vào nhóm Vận động tích cực hoặc Tư thế sai cần tránh:",
              baskets: [
                { id: "a", label: "Tư thế đúng, có lợi", color: "#14B8A6", emoji: "✅" },
                { id: "b", label: "Tư thế sai cần tránh", color: "#EF4444", emoji: "⚠️" }
              ],
              items: [
                { text: "Đứng thẳng hai vai cân bằng khi đi bộ", bucket: "a" },
                { text: "Giữ mắt nhìn về phía trước khi chạy", bucket: "a" },
                { text: "Cúi gằm mặt và gù lưng khi chạy", bucket: "b" },
                { text: "Tiếp đất bằng gót chân cứng đờ khi nhảy dây", bucket: "b" }
              ],
              explain: "Khi nhảy hoặc chạy cần tiếp đất bằng nửa trước bàn chân nhẹ nhàng để giảm chấn động lên khớp gối."
            },
            {
              type: "quiz_visual",
              prompt: "Khi thực hiện động tác vươn thở, lúc đưa hai tay lên cao ta kết hợp thở như thế nào?",
              options: [
                "Nín thở hoàn toàn",
                "Hít vào sâu bằng mũi",
                "Thở ra thật mạnh",
                "Cười lớn thành tiếng"
              ],
              answer: 1,
              explain: "Mở rộng lồng ngực, đưa tay lên cao là nhịp hít vào sâu bằng mũi; hạ tay xuống là nhịp thở ra chậm bằng miệng."
            }
          ]
        },
        {
          id: "g3_the_chat_s3",
          stageNum: 3,
          title: "Phối hợp vận động & Trò chơi tập thể",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "story_choice",
              prompt: "Tinh thần đồng đội khi chơi trò chơi tiếp sức:",
              sceneEmoji: "🏃‍♀️",
              character: "Cáo Cam",
              story: "Trong trò chơi chạy tiếp sức, một bạn trong tổ Cáo Cam chẳng may đánh rơi gậy tiếp sức khiến tổ bị chậm lại.",
              choices: [
                {
                  text: "Động viên bạn nhanh chóng nhặt gậy chạy tiếp và cổ vũ tinh thần cả đội",
                  correct: true,
                  outcome: "Tuyệt vời! Tinh thần đoàn kết và fair-play giúp cả đội giữ vững quyết tâm."
                },
                {
                  text: "Quát mắng và đổ lỗi cho bạn làm thua cuộc",
                  correct: false,
                  outcome: "Trách móc khiến bạn buồn và cả đội mất tinh thần."
                },
                {
                  text: "Bỏ cuộc không chạy lượt của mình nữa",
                  correct: false,
                  outcome: "Bỏ cuộc giữa chừng không phải tinh thần thể thao cao đẹp."
                }
              ],
              explain: "Thể thao rèn luyện sức khỏe, tính trung thực và tinh thần đồng đội, biết chia sẻ cùng bạn bè."
            },
            {
              type: "quiz_visual",
              prompt: "Khi ném bóng bằng một tay vào đích phía trước, chân nào thường bước lên trước để giữ thăng bằng tốt?",
              options: [
                "Chân cùng bên với tay ném",
                "Chân đối diện với tay ném (tay phải ném thì chân trái bước trước)",
                "Chụm hai chân sát nhau",
                "Đứng trên một chân suốt lúc ném"
              ],
              answer: 1,
              explain: "Bước chân khác bên với tay ném lên trước giúp mở rộng biên độ vung tay và giữ thăng bằng vững vàng."
            },
            {
              type: "drag_match",
              prompt: "Ghép môn vận động với dụng cụ và lợi ích chính:",
              pairs: [
                { left: "Nhảy dây", right: "Rèn sức bật và sự khéo léo nhịp nhàng" },
                { left: "Đá cầu", right: "Luyện phản xạ nhanh và linh hoạt đôi chân" },
                { left: "Chạy bền cự ly ngắn", right: "Tăng cường sức khỏe tim phổi" }
              ],
              explain: "Mỗi môn vận động đều giúp phát triển nhóm cơ và tố chất thể lực khác nhau."
            }
          ]
        },
        {
          id: "g3_the_chat_s4",
          stageNum: 4,
          title: "Thử thách Boss: An toàn & Vệ sinh thể thao",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại việc Nên làm và Không nên làm ngay sau khi tập thể dục mệt và ra nhiều mồ hôi:",
              baskets: [
                { id: "a", label: "Việc nên làm", color: "#14B8A6", emoji: "💧" },
                { id: "b", label: "Việc không nên làm", color: "#EF4444", emoji: "🚫" }
              ],
              items: [
                { text: "Đi bộ thả lỏng và lau khô mồ hôi bằng khăn sạch", bucket: "a" },
                { text: "Uống từng ngụm nhỏ nước lọc hoặc nước ấm", bucket: "a" },
                { text: "Uống ngay cốc nước đá lạnh thật đầy", bucket: "b" },
                { text: "Ngồi ngay trước quạt mạnh hoặc đi tắm nước lạnh liền", bucket: "b" }
              ],
              explain: "Sau khi vận động mạnh cần thả lỏng cơ thể, lau mồ hôi và bổ sung nước từ từ; tránh nước đá và gió lùa trực tiếp."
            },
            {
              type: "quiz_visual",
              prompt: "Trang phục phù hợp nhất cho giờ Giáo dục thể chất là gì?",
              options: [
                "Quần áo đồng phục thể thao rộng rãi, thấm mồ hôi và đi giày bata",
                "Mặc áo khoác dày và đi dép lê",
                "Mặc quần bò bó sát và đi guốc",
                "Đi chân trần trên sân bê tông có sỏi"
              ],
              answer: 0,
              explain: "Quần áo thể thao thoáng mát cùng giày thể thao vừa chân giúp vận động linh hoạt và bảo vệ bàn chân."
            },
            {
              type: "story_choice",
              prompt: "Xử lý khi bạn bị chuột rút hoặc trầy xước nhẹ trên sân tập:",
              sceneEmoji: "🩹",
              character: "Cáo Cam",
              story: "Trong giờ chạy tiếp sức, bạn Minh bị vấp nhẹ và trầy đầu gối, hơi rớm máu.",
              choices: [
                {
                  text: "Dìu bạn vào chỗ mát, báo ngay thầy cô để rửa sạch vết thương và băng y tế",
                  correct: true,
                  outcome: "Chính xác! Sơ cứu đúng cách giúp vết thương sạch sẽ và mau lành."
                },
                {
                  text: "Lấy đất cát trên sân phủ lên vết thương cho cầm máu",
                  correct: false,
                  outcome: "Tuyệt đối không! Đất cát chứa vi khuẩn gây nhiễm trùng rất nguy hiểm."
                },
                {
                  text: "Bắt bạn đứng dậy chạy tiếp cho xong lượt",
                  correct: false,
                  outcome: "An toàn sức khỏe của bạn luôn quan trọng hơn thành tích trò chơi."
                }
              ],
              explain: "Khi bị thương trên sân tập, cần dừng vận động, báo ngay giáo viên và sát trùng, băng bó sạch sẽ."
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
      description: "Xây dựng thời gian biểu, góc học tập gọn gàng, phòng tránh rủi ro, tiết kiệm xanh và gắn kết yêu thương gia đình.",
      stages: [
        {
          id: "g3_hdtn_s1",
          stageNum: 1,
          title: "Nếp sống tự chủ & Góc học tập",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Sắp xếp các thói quen hằng ngày vào giỏ Tự lập tốt hoặc Cần điều chỉnh:",
              baskets: [
                { id: "a", label: "Nếp sống tự lập tốt", color: "#8B5CF6", emoji: "🌟" },
                { id: "b", label: "Thói quen cần sửa", color: "#F59E0B", emoji: "🔧" }
              ],
              items: [
                { text: "Tự soạn sách vở theo thời khóa biểu buổi tối", bucket: "a" },
                { text: "Gấp chăn màn gọn gàng sau khi thức dậy", bucket: "a" },
                { text: "Sáng sát giờ đi học mới nhờ mẹ tìm cặp giúp", bucket: "b" },
                { text: "Để đồ chơi vương vãi khắp mặt bàn học", bucket: "b" }
              ],
              explain: "Học sinh lớp 3 cần rèn thói quen tự chuẩn bị đồ dùng học tập và giữ góc học tập ngăn nắp."
            },
            {
              type: "quiz_visual",
              prompt: "Vì sao chúng ta nên lập thời gian biểu cho các hoạt động trong ngày?",
              visual: { kind: "clock", hour: 19, minute: 30 },
              options: [
                "Để không có thời gian chơi nữa",
                "Giúp cân đối hài hòa giữa học tập, phụ giúp gia đình và nghỉ ngơi",
                "Chỉ để treo lên tường trang trí",
                "Để làm việc tùy hứng không theo giờ"
              ],
              answer: 1,
              explain: "Thời gian biểu giúp em quản lý thời gian khoa học, học đúng giờ, ngủ đủ giấc và vẫn có thời gian vui chơi."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp 4 bước sắp xếp giá sách gọn gàng:",
              hint: "Từ phân loại đến đặt lên kệ",
              tokens: ["Lau bụi kệ sách", "Phân loại sách vở theo môn", "Xếp sách lớn trước, nhỏ sau", "Lấy toàn bộ sách xuống"],
              answerOrder: ["Lấy toàn bộ sách xuống", "Lau bụi kệ sách", "Phân loại sách vở theo môn", "Xếp sách lớn trước, nhỏ sau"],
              joinWith: " → ",
              explain: "Thứ tự khoa học giúp em lau sạch bụi và tìm sách nhanh chóng mỗi khi cần."
            }
          ]
        },
        {
          id: "g3_hdtn_s2",
          stageNum: 2,
          title: "Phòng tránh lạc đường & Bắt cóc",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "story_choice",
              prompt: "Xử lý an toàn trước cổng trường:",
              sceneEmoji: "🏫",
              character: "Cáo Cam",
              story: "Tan học chưa thấy bố mẹ đến đón, một người lạ mặt tiến lại nói: 'Bố cháu nhờ chú đón hộ về nhà, lên xe đi!'",
              choices: [
                {
                  text: "Từ chối dứt khoát, lùi vào trong sân trường đứng cạnh bác bảo vệ hoặc thầy cô",
                  correct: true,
                  outcome: "Rất tỉnh táo và an toàn! Chỉ đi theo người được bố mẹ dặn trước và có mật khẩu gia đình."
                },
                {
                  text: "Tin lời người lạ và leo lên xe ngay",
                  correct: false,
                  outcome: "Nguy hiểm quá! Tuyệt đối không đi theo người lạ khi chưa có sự xác nhận của bố mẹ."
                },
                {
                  text: "Chạy ra ngoài đường tự đi bộ một mình",
                  correct: false,
                  outcome: "Tự ý rời cổng trường một mình dễ bị lạc hoặc gặp nguy hiểm."
                }
              ],
              explain: "Luôn đứng trong khu vực an toàn của trường cạnh thầy cô, bảo vệ khi chờ người thân đón."
            },
            {
              type: "quiz_visual",
              prompt: "Khi chẳng may bị lạc bố mẹ trong siêu thị đông người, em nên nhờ ai giúp đỡ?",
              options: [
                "Nhờ nhân viên siêu thị mặc đồng phục hoặc bảo vệ tại quầy thu ngân",
                "Đi theo một người lạ rủ ra bãi giữ xe",
                "Khóc chạy lung tung ra đường lớn",
                "Trốn vào góc khuất ngồi im"
              ],
              answer: 0,
              explain: "Nhân viên mặc đồng phục, bảo vệ hoặc quầy thông tin là nơi đáng tin cậy nhất để liên hệ loa phát thanh tìm bố mẹ."
            },
            {
              type: "drag_match",
              prompt: "Ghép các số điện thoại khẩn cấp quốc gia với đúng chức năng:",
              pairs: [
                { left: "111", right: "Tổng đài Quốc gia bảo vệ trẻ em" },
                { left: "113", right: "Công an (an ninh trật tự)" },
                { left: "114", right: "Cứu hỏa và cứu nạn cứu hộ" },
                { left: "115", right: "Cấp cứu y tế" }
              ],
              explain: "Ghi nhớ các đầu số 111, 113, 114, 115 giúp em và gia đình xử lý kịp thời trong tình huống khẩn cấp."
            }
          ]
        },
        {
          id: "g3_hdtn_s3",
          stageNum: 3,
          title: "Sống xanh & Tiết kiệm năng lượng",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại rác thải vào đúng thùng để bảo vệ môi trường xanh:",
              baskets: [
                { id: "a", label: "Rác tái chế", color: "#3B82F6", emoji: "♻️" },
                { id: "b", label: "Rác hữu cơ dễ phân hủy", color: "#10B981", emoji: "🥬" }
              ],
              items: [
                { text: "Vỏ lon nước, chai nhựa sạch", bucket: "a" },
                { text: "Giấy báo cũ, bìa carton", bucket: "a" },
                { text: "Vỏ hoa quả, cuống rau thừa", bucket: "b" },
                { text: "Lá cây khô rụng ở sân", bucket: "b" }
              ],
              explain: "Phân loại rác tại nguồn giúp tái chế tài nguyên và ủ rác hữu cơ làm phân bón cho cây."
            },
            {
              type: "quiz_visual",
              prompt: "Hành động nào giúp tiết kiệm nước sạch hằng ngày?",
              visual: { kind: "emoji_scene", emojis: "🚰💧🌱", caption: "Tiết kiệm từng giọt nước" },
              options: [
                "Mở vòi nước chảy liên tục khi đang đánh răng",
                "Khóa vòi nước khi xát xà phòng và tận dụng nước vo gạo tưới cây",
                "Xịt vòi nước chơi đùa ngoài sân",
                "Báo hỏng nhưng cứ mặc kệ vòi nước rỉ giọt"
              ],
              answer: 1,
              explain: "Khóa vòi khi chưa dùng và tái sử dụng nước vo gạo tưới cây giúp tiết kiệm rất nhiều nước sạch."
            },
            {
              type: "story_choice",
              prompt: "Thực hành tiết kiệm điện ở lớp học:",
              sceneEmoji: "⚡",
              character: "Cáo Cam",
              story: "Chuông báo ra chơi vang lên, cả lớp ùa ra sân nhưng đèn và 4 chiếc quạt trần vẫn đang quay vù vù.",
              choices: [
                {
                  text: "Nhanh chóng tắt các công tắc đèn và quạt không dùng rồi mới ra sân",
                  correct: true,
                  outcome: "Hoan hô! Hành động 'tắt khi không sử dụng' giúp tiết kiệm điện và bảo vệ thiết bị."
                },
                {
                  text: "Cứ để bật cho lớp mát sẵn lát nữa vào học",
                  correct: false,
                  outcome: "Lãng phí điện lắm, trong giờ ra chơi không có ai ở trong phòng."
                },
                {
                  text: "Chỉ tắt một bóng đèn còn quạt cứ để chạy",
                  correct: false,
                  outcome: "Tắt hết các thiết bị không cần thiết mới tiết kiệm triệt để."
                }
              ],
              explain: "Tắt đèn, quạt, máy chiếu khi ra khỏi phòng là thói quen tiết kiệm năng lượng văn minh."
            }
          ]
        },
        {
          id: "g3_hdtn_s4",
          stageNum: 4,
          title: "Thử thách Boss: Gắn kết gia đình & Cộng đồng",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép việc làm phù hợp với lứa tuổi lớp 3 để chia sẻ cùng gia đình:",
              pairs: [
                { left: "Nhặt rau, dọn bát đũa", right: "Phụ giúp việc bếp nhẹ nhàng" },
                { left: "Chơi và đọc truyện cho em nhỏ", right: "Chăm sóc anh chị em trong nhà" },
                { left: "Rót nước mời ông bà khi mệt", right: "Thể hiện lòng hiếu thảo, quan tâm" }
              ],
              explain: "Những việc làm vừa sức nhưng chứa đựng tình yêu thương sẽ giúp gia đình luôn đầm ấm."
            },
            {
              type: "quiz_visual",
              prompt: "Khi làm việc nhóm thực hiện dự án 'Kế hoạch nhỏ', điều gì giúp cả nhóm hoàn thành tốt nhất?",
              options: [
                "Một bạn làm hết, các bạn khác ngồi chơi",
                "Phân công nhiệm vụ rõ ràng, lắng nghe ý kiến nhau và hỗ trợ lẫn nhau",
                "Ai cũng tranh phần việc dễ nhất",
                "Không cần bàn bạc trước"
              ],
              answer: 1,
              explain: "Tinh thần hợp tác, phân công công bằng và lắng nghe tôn trọng nhau là chìa khóa thành công của làm việc nhóm."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp thành thông điệp tổng kết hành trình Đảo Sáng Tạo:",
              hint: "Khẩu hiệu của học sinh lớp 3 chăm ngoan",
              tokens: ["mỗi ngày", "chủ động", "Chăm học,", "sáng tạo"],
              answerOrder: ["Chăm học,", "chủ động", "sáng tạo", "mỗi ngày"],
              joinWith: " ",
              explain: "Chúc mừng em đã hoàn thành xuất sắc toàn bộ chặng Lớp 3! Hãy tiếp tục chăm học, chủ động và sáng tạo mỗi ngày nhé!"
            }
          ]
        }
      ]
    }
  ]
};
