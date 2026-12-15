window.DAO_DATA = window.DAO_DATA || {};
window.DAO_DATA.grades = window.DAO_DATA.grades || {};

window.DAO_DATA.grades[5] = {
  id: 5,
  name: "Đảo Chinh Phục — Lớp 5",
  shortName: "Lớp 5",
  mascot: "./assets/mascots/mascot_rong_lop5.jpg",
  mascotName: "Rồng Con",
  themeColor: "#0EA5E9",
  bgSoft: "#F0F9FF",
  tagline: "Bứt phá trí tuệ, làm chủ công nghệ, tự tin bước vào trung học!",
  subjects: [
    {
      id: "toan",
      name: "Toán học",
      icon: "math",
      color: "#3B82F6",
      mandatory: true,
      description: "Số thập phân, tỉ số phần trăm, diện tích hình học phẳng và thể tích hình khối.",
      stages: [
        {
          id: "g5_toan_s1",
          stageNum: 1,
          title: "Khám Phá Số Thập Phân",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép mỗi phân số thập phân hoặc hỗn số ở cột trái với số thập phân tương ứng ở cột phải.",
              pairs: [
                { left: "3/10", right: "0,3" },
                { left: "25/100", right: "0,25" },
                { left: "4 và 7/100", right: "4,07" },
                { left: "12/1000", right: "0,012" }
              ],
              explain: "Chữ số sau dấu phẩy lần lượt là hàng phần mười, phần trăm, phần nghìn."
            },
            {
              type: "quick_math_play",
              prompt: "Tính tổng hai số thập phân sau (viết bằng dấu chấm hoặc dấu phẩy đều được):",
              expression: "12,45 + 7,8 = ?",
              unit: "",
              answer: "20.25",
              explain: "Đặt thẳng hàng dấu phẩy: 12,45 + 7,80 = 20,25."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các số thập phân dưới đây vào đúng giỏ so sánh với 5,5.",
              baskets: [
                { id: "a", label: "Bé hơn 5,5", color: "#0EA5E9", emoji: "⬇️" },
                { id: "b", label: "Lớn hơn 5,5", color: "#F59E0B", emoji: "⬆️" }
              ],
              items: [
                { text: "5,49", bucket: "a" },
                { text: "5,508", bucket: "b" },
                { text: "5,09", bucket: "a" },
                { text: "5,6", bucket: "b" }
              ],
              explain: "So sánh phần nguyên trước rồi đến hàng phần mười, phần trăm: 5,49 < 5,5 và 5,09 < 5,5; còn 5,508 > 5,5 và 5,6 > 5,5."
            },
            {
              type: "quiz_visual",
              prompt: "Trong số thập phân 24,578, chữ số 7 nằm ở hàng nào và có giá trị là bao nhiêu?",
              visual: {
                kind: "emoji_scene",
                emojis: "🔢📐✨",
                caption: "Hàng của số thập phân"
              },
              options: [
                "Hàng phần mười, giá trị là 7/10",
                "Hàng phần trăm, giá trị là 7/100",
                "Hàng phần nghìn, giá trị là 7/1000",
                "Hàng chục, giá trị là 70"
              ],
              answer: 1,
              explain: "Sau dấu phẩy từ trái sang phải lần lượt là hàng phần mười (5), hàng phần trăm (7) và hàng phần nghìn (8). Vậy chữ số 7 có giá trị 7/100."
            }
          ]
        },
        {
          id: "g5_toan_s2",
          stageNum: 2,
          title: "Phép Tính Thập Phân & Tỉ Số Phần Trăm",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quick_math_play",
              prompt: "Thực hiện phép nhân số thập phân sau:",
              expression: "3,5 × 4 = ?",
              unit: "",
              answer: "14",
              explain: "3,5 × 4 = 14,0 hay viết gọn là 14."
            },
            {
              type: "quiz_visual",
              prompt: "Lớp 5B có 40 học sinh, trong đó có 10 học sinh đạt giải Cờ vua cấp trường. Tỉ số phần trăm học sinh đạt giải là bao nhiêu?",
              visual: { kind: "fraction", num: 1, den: 4, color: "#3B82F6" },
              options: ["20%", "25%", "30%", "40%"],
              answer: 1,
              explain: "Ta lấy 10 : 40 = 0,25 = 25%. Vậy tỉ số phần trăm là 25%."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các thẻ để hoàn thành công thức tìm tỉ số phần trăm của hai số a và b.",
              hint: "Chia a cho b rồi nhân với 100.",
              tokens: ["=", "%", "a", ":", "100", "b", "×"],
              answerOrder: ["a", ":", "b", "×", "100", "=", "%"],
              joinWith: " ",
              explain: "Muốn tìm tỉ số phần trăm của hai số a và b, ta tìm thương của a chia b rồi nhân thương đó với 100 và viết thêm kí hiệu %."
            },
            {
              type: "quick_math_play",
              prompt: "Một cửa hàng có 150 kg gạo, đã bán được 20% số gạo đó. Hỏi cửa hàng đã bán bao nhiêu ki-lô-gam gạo?",
              expression: "150 × 20 : 100 = ?",
              answer: "30",
              unit: "kg",
              explain: "Tìm 20% của 150 kg: lấy 150 × 20 : 100 = 30 kg gạo."
            }
          ]
        },
        {
          id: "g5_toan_s3",
          stageNum: 3,
          title: "Diện Tích Hình Phẳng & Hình Tròn",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Một mảnh đất hình tam giác có độ dài đáy là 12 m và chiều cao tương ứng là 8 m. Diện tích mảnh đất đó là bao nhiêu?",
              visual: { kind: "shapes", shape: "triangle", color: "#10B981", label: "Đáy 12 m, cao 8 m" },
              options: ["96 m²", "48 m²", "20 m²", "36 m²"],
              answer: 1,
              explain: "Diện tích hình tam giác = (đáy × chiều cao) : 2 = (12 × 8) : 2 = 48 m²."
            },
            {
              type: "quick_math_play",
              prompt: "Tính diện tích hình thang có đáy lớn 10 cm, đáy bé 6 cm và chiều cao 5 cm.",
              expression: "(10 + 6) × 5 : 2 = ?",
              visual: { kind: "shapes", shape: "trapezoid", color: "#F59E0B", label: "Đáy 10 cm & 6 cm, cao 5 cm" },
              unit: "cm²",
              answer: "40",
              explain: "Diện tích hình thang bằng tổng độ dài hai đáy nhân với chiều cao rồi chia cho 2: (10 + 6) × 5 : 2 = 40 cm²."
            },
            {
              type: "quiz_visual",
              prompt: "Một chiếc bánh pizza hình tròn có bán kính r = 10 cm. Diện tích bề mặt chiếc bánh (lấy π = 3,14) là bao nhiêu?",
              visual: { kind: "shapes", shape: "circle", color: "#EF4444", label: "Bán kính r = 10 cm" },
              options: ["31,4 cm²", "62,8 cm²", "314 cm²", "100 cm²"],
              answer: 2,
              explain: "Diện tích hình tròn S = r × r × 3,14 = 10 × 10 × 3,14 = 314 cm²."
            }
          ]
        },
        {
          id: "g5_toan_s4",
          stageNum: 4,
          title: "Boss: Thể Tích & Chuyển Động Đều",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Một khối rubik hình lập phương có cạnh dài 5 cm. Thể tích khối rubik đó là bao nhiêu?",
              visual: { kind: "shapes", shape: "cube", color: "#8B5CF6", label: "Cạnh a = 5 cm" },
              options: ["25 cm³", "100 cm³", "125 cm³", "150 cm³"],
              answer: 2,
              explain: "Thể tích hình lập phương V = a × a × a = 5 × 5 × 5 = 125 cm³."
            },
            {
              type: "quick_math_play",
              prompt: "Bể cá hình hộp chữ nhật dài 8 dm, rộng 5 dm, cao 4 dm. Tính thể tích của bể cá đó:",
              expression: "8 × 5 × 4 = ?",
              unit: "dm³",
              answer: "160",
              explain: "Thể tích hình hộp chữ nhật V = dài × rộng × cao = 8 × 5 × 4 = 160 dm³ (tức 160 lít)."
            },
            {
              type: "story_choice",
              prompt: "Giải bài toán chuyển động giúp Rồng Con về đích đúng giờ!",
              sceneEmoji: "🚄",
              character: "Rồng Con",
              story: "Một đoàn tàu đi với vận tốc 45 km/giờ trong thời gian 2,5 giờ. Rồng Con cần biết quãng đường đoàn tàu đi được để chuẩn bị trạm dừng.",
              choices: [
                {
                  text: "112,5 km (lấy 45 × 2,5)",
                  correct: true,
                  outcome: "Chính xác! S = v × t = 45 × 2,5 = 112,5 km."
                },
                {
                  text: "90,5 km (lấy 45 × 2 + 0,5)",
                  correct: false,
                  outcome: "Chưa đúng rồi, phải nhân cả vận tốc với 2,5 giờ nhé!"
                },
                {
                  text: "18 km (lấy 45 : 2,5)",
                  correct: false,
                  outcome: "Muốn tìm quãng đường ta lấy vận tốc nhân với thời gian, không phải chia."
                }
              ],
              explain: "Công thức tính quãng đường chuyển động đều: s = v × t = 45 × 2,5 = 112,5 km."
            },
            {
              type: "drag_match",
              prompt: "Nối các đại lượng của bài toán Chuyển động đều với công thức tính đúng:",
              pairs: [
                {
                  left: "Quãng đường (s)",
                  right: "Vận tốc × Thời gian (v × t)"
                },
                {
                  left: "Vận tốc (v)",
                  right: "Quãng đường : Thời gian (s : t)"
                },
                {
                  left: "Thời gian (t)",
                  right: "Quãng đường : Vận tốc (s : v)"
                },
                {
                  left: "Thể tích hình hộp chữ nhật (V)",
                  right: "Chiều dài × chiều rộng × chiều cao"
                }
              ],
              explain: "Ghi nhớ bộ ba công thức s = v × t, v = s : t, t = s : v và chú ý thống nhất đơn vị đo km/giờ hoặc m/phút."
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
      description: "Câu ghép, quan hệ từ, biện pháp nhân hóa - điệp ngữ và viết đoạn văn giàu cảm xúc.",
      stages: [
        {
          id: "g5_tieng_viet_s1",
          stageNum: 1,
          title: "Từ Đồng Nghĩa, Từ Đa Nghĩa & Từ Hán Việt",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép mỗi cặp từ đồng nghĩa hoặc nghĩa của từ ở hai cột sao cho đúng.",
              pairs: [
                { left: "Xanh biếc", right: "Đồng nghĩa với xanh thẳm" },
                { left: "Tổ quốc", right: "Đồng nghĩa với giang sơn" },
                { left: "Chân bàn", right: "Từ mang nghĩa chuyển" },
                { left: "Chân bé chạy", right: "Từ mang nghĩa gốc" }
              ],
              explain: "'Chân' trong 'chân bé' là nghĩa gốc chỉ bộ phận cơ thể; 'chân bàn' là nghĩa chuyển chỉ bộ phận nâng đỡ phía dưới."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các từ dưới đây vào đúng giỏ Từ đồng nghĩa với 'to lớn' và Từ trái nghĩa với 'to lớn'.",
              baskets: [
                { id: "a", label: "Đồng nghĩa với to lớn", color: "#10B981", emoji: "🐘" },
                { id: "b", label: "Trái nghĩa với to lớn", color: "#EF4444", emoji: "🐜" }
              ],
              items: [
                { text: "Khổng lồ", bucket: "a" },
                { text: "Bé xíu", bucket: "b" },
                { text: "Vĩ đại", bucket: "a" },
                { text: "Nhỏ nhoi", bucket: "b" }
              ],
              explain: "Khổng lồ, vĩ đại mang nghĩa kích thước hoặc tầm vóc lớn; bé xíu, nhỏ nhoi mang nghĩa trái ngược."
            },
            {
              type: "quiz_visual",
              prompt: "Trong câu 'Ánh nắng vàng rực rỡ trải khắp cánh đồng lúa chín', từ nào là tính từ miêu tả sắc độ màu sắc?",
              visual: { kind: "emoji_scene", emojis: "🌾☀️✨", caption: "Cánh đồng mùa gặt" },
              options: ["ánh nắng", "trải khắp", "vàng rực rỡ", "cánh đồng"],
              answer: 2,
              explain: "'Vàng rực rỡ' là tính từ miêu tả sắc màu tươi sáng nổi bật của ánh nắng."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các từ để tạo thành câu văn sử dụng từ Hán Việt ca ngợi truyền thống biết ơn thầy cô:",
              hint: "Bắt đầu bằng cụm từ Hán Việt \"Tôn sư trọng đạo\".",
              tokens: [
                "quý báu",
                "của dân tộc ta.",
                "Tôn sư trọng đạo",
                "là truyền thống"
              ],
              answerOrder: [
                "Tôn sư trọng đạo",
                "là truyền thống",
                "quý báu",
                "của dân tộc ta."
              ],
              joinWith: " ",
              explain: "Cụm từ Hán Việt \"tôn sư trọng đạo\" có nghĩa là kính trọng thầy cô giáo và coi trọng đạo lí làm người."
            }
          ]
        },
        {
          id: "g5_tieng_viet_s2",
          stageNum: 2,
          title: "Đại Từ, Kết Từ & Câu Ghép",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "word_builder",
              prompt: "Ghép các cụm từ để tạo thành một câu ghép biểu thị quan hệ nguyên nhân - kết quả hoàn chỉnh.",
              hint: "Dùng cặp kết từ 'Vì ... nên ...'.",
              tokens: ["nên", "chăm chỉ", "đạt kết quả cao.", "Vì", "bạn Nam", "ôn bài", "bạn ấy"],
              answerOrder: ["Vì", "bạn Nam", "chăm chỉ", "ôn bài", "nên", "bạn ấy", "đạt kết quả cao."],
              joinWith: " ",
              explain: "Cặp quan hệ từ 'Vì ... nên ...' nối hai vế câu chỉ nguyên nhân - kết quả."
            },
            {
              type: "quiz_visual",
              prompt: "Cặp kết từ nào thích hợp điền vào chỗ trống: '..... trời đổ mưa to ..... chúng em vẫn đến lớp đúng giờ.'?",
              visual: { kind: "emoji_scene", emojis: "🌧️🎒🏫", caption: "Đến trường ngày mưa" },
              options: ["Vì ... nên ...", "Tuy ... nhưng ...", "Nếu ... thì ...", "Hễ ... thì ..."],
              answer: 1,
              explain: "Hai vế câu có ý nghĩa tương phản nhau nên ta dùng cặp kết từ 'Tuy ... nhưng ...'."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các câu sau vào giỏ Câu đơn và Câu ghép.",
              baskets: [
                { id: "a", label: "Câu đơn (1 cụm C-V nòng cốt)", color: "#3B82F6", emoji: "1️⃣" },
                { id: "b", label: "Câu ghép (Từ 2 cụm C-V trở lên)", color: "#8B5CF6", emoji: "2️⃣" }
              ],
              items: [
                { text: "Mặt trời tỏa nắng ấm áp.", bucket: "a" },
                { text: "Gió thổi mạnh và mây đen kéo về.", bucket: "b" },
                { text: "Em đọc sách ở thư viện.", bucket: "a" },
                { text: "Hễ trống trường vang lên thì học sinh vào lớp.", bucket: "b" }
              ],
              explain: "Câu đơn chỉ có một cụm Chủ ngữ - Vị ngữ nòng cốt; câu ghép có từ hai cụm Chủ ngữ - Vị ngữ bình đẳng nối với nhau."
            },
            {
              type: "drag_match",
              prompt: "Nối mỗi cặp kết từ trong câu ghép với quan hệ ý nghĩa mà nó biểu thị:",
              pairs: [
                {
                  left: "Vì ... nên ...",
                  right: "Quan hệ nguyên nhân – kết quả"
                },
                {
                  left: "Nếu ... thì ...",
                  right: "Quan hệ điều kiện – kết quả"
                },
                {
                  left: "Tuy ... nhưng ...",
                  right: "Quan hệ tương phản"
                },
                {
                  left: "Không những ... mà còn ...",
                  right: "Quan hệ tăng tiến"
                }
              ],
              explain: "Chọn đúng cặp kết từ giúp các vế câu ghép liên kết chặt chẽ và diễn đạt chính xác ý đồ."
            }
          ]
        },
        {
          id: "g5_tieng_viet_s3",
          stageNum: 3,
          title: "Biện Pháp Tu Từ & Liên Kết Câu",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Đoạn thơ: 'Tre xanh, xanh tự bao giờ? Chuyện ngày xưa đã có bờ tre xanh' sử dụng nổi bật biện pháp tu từ nào để nhấn mạnh sắc màu sức sống của tre?",
              visual: { kind: "emoji_scene", emojis: "🎋🌿💚", caption: "Lũy tre xanh quê hương" },
              options: ["Điệp từ 'xanh'", "So sánh", "Nói quá", "Chơi chữ"],
              answer: 0,
              explain: "Từ 'xanh' được lặp lại nhiều lần (điệp từ) để nhấn mạnh vẻ đẹp bền bỉ, tươi tốt của cây tre Việt Nam."
            },
            {
              type: "drag_match",
              prompt: "Ghép mỗi câu văn ở cột trái với biện pháp tu từ hoặc phép liên kết phù hợp ở cột phải.",
              pairs: [
                { left: "Chú dế mèn gảy đàn dưới trăng.", right: "Nhân hóa" },
                { left: "Nghe đi, nghe mãi, nghe say sưa.", right: "Điệp ngữ" },
                { left: "Dòng sông như dải lụa đào.", right: "So sánh" },
                { left: "Lan học giỏi. Bạn ấy rất khiêm tốn.", right: "Liên kết bằng từ ngữ thay thế" }
              ],
              explain: "'Bạn ấy' thay thế cho 'Lan' giúp hai câu liên kết mạch lạc mà không bị lặp từ."
            },
            {
              type: "story_choice",
              prompt: "Chọn cách sửa đoạn văn giúp câu văn liên kết tự nhiên và hay hơn!",
              sceneEmoji: "✍️",
              character: "Minh Anh",
              story: "Minh Anh viết hai câu: 'Chú mèo mướp nhà em rất nhanh nhẹn. Chú mèo mướp nhà em thường bắt chuột vào ban đêm.' Thầy giáo khuyên em tránh lặp cụm từ quá dài.",
              choices: [
                {
                  text: "Thay cụm 'Chú mèo mướp nhà em' ở câu sau bằng đại từ 'Nó' hoặc 'Chú ta'.",
                  correct: true,
                  outcome: "Tuyệt vời! Phép thế giúp đoạn văn gọn gàng và tự nhiên hơn hẳn."
                },
                {
                  text: "Xóa luôn câu thứ hai đi cho đỡ lặp.",
                  correct: false,
                  outcome: "Xóa đi sẽ mất ý miêu tả thói quen bắt chuột của chú mèo đấy!"
                },
                {
                  text: "Đổi tên chú mèo thành chú chó ở câu sau.",
                  correct: false,
                  outcome: "Đổi như vậy sẽ làm sai đối tượng đang miêu tả mất rồi."
                }
              ],
              explain: "Dùng đại từ hoặc từ ngữ đồng nghĩa thay thế cho từ ở câu trước là phép thế giúp liên kết câu hiệu quả."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các câu văn sau vào giỏ Biện pháp điệp từ/điệp ngữ hoặc Biện pháp so sánh:",
              baskets: [
                {
                  id: "a",
                  label: "Biện pháp điệp từ / điệp ngữ",
                  color: "#8B5CF6",
                  emoji: "🔁"
                },
                {
                  id: "b",
                  label: "Biện pháp so sánh",
                  color: "#0EA5E9",
                  emoji: "🌟"
                }
              ],
              items: [
                {
                  text: "Đoàn kết, đoàn kết, đại đoàn kết! Thành công, thành công, đại thành công!",
                  bucket: "a"
                },
                {
                  text: "Thoắt cái, trắng long lanh một cơn mưa tuyết. Thoắt cái, gió xuân hây hẩy nồng nàn.",
                  bucket: "a"
                },
                {
                  text: "Tiếng suối trong như tiếng hát xa.",
                  bucket: "b"
                },
                {
                  text: "Cánh đồng lúa chín vàng óng tựa tấm thảm khổng lồ.",
                  bucket: "b"
                }
              ],
              explain: "Điệp từ/điệp ngữ lặp lại từ ngữ để nhấn mạnh cảm xúc, nhịp điệu; còn so sánh đối chiếu hai sự vật có nét tương đồng."
            }
          ]
        },
        {
          id: "g5_tieng_viet_s4",
          stageNum: 4,
          title: "Boss: Đọc Hiểu & Sáng Tạo Ngôn Từ",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Dấu hai chấm trong câu: 'Vườn nhà bà trồng đủ thứ cây: xoài, ổi, mít và khế.' có tác dụng gì?",
              visual: { kind: "emoji_scene", emojis: "🥭🍈🌳", caption: "Khu vườn mùa quả" },
              options: [
                "Báo hiệu bộ phận đứng sau là lời nói trực tiếp",
                "Báo hiệu bộ phận đứng sau liệt kê, giải thích cho bộ phận đứng trước",
                "Kết thúc một câu cảm thán",
                "Thay thế cho dấu hỏi chấm"
              ],
              answer: 1,
              explain: "Dấu hai chấm đứng trước phần liệt kê các loại cây trong vườn nhà bà."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các thẻ từ để ghép thành câu thành ngữ khuyên chúng ta biết ơn thầy cô giáo.",
              hint: "Truyền thống tôn sư trọng đạo.",
              tokens: ["Nhất", "tự", "sư,", "bán", "vi", "tự", "vi", "sư."],
              answerOrder: ["Nhất", "tự", "vi", "sư,", "bán", "tự", "vi", "sư."],
              joinWith: " ",
              explain: "'Nhất tự vi sư, bán tự vi sư' có nghĩa là một chữ cũng là thầy, nửa chữ cũng là thầy."
            },
            {
              type: "story_choice",
              prompt: "Giúp Rồng Con chọn mở bài gián tiếp hay nhất cho bài văn tả ngôi trường thân yêu trước ngày chia tay cấp Tiểu học!",
              sceneEmoji: "🏫",
              character: "Rồng Con",
              story: "Học kỳ cuối năm Lớp 5, cả lớp cùng viết bài văn tả ngôi trường gắn bó suốt 5 năm qua.",
              choices: [
                {
                  text: "Hôm nay em tả ngôi trường tiểu học của em ở đầu ngõ.",
                  correct: false,
                  outcome: "Đây là mở bài trực tiếp, ngắn gọn nhưng chưa thật giàu cảm xúc."
                },
                {
                  text: "Mỗi mùa phượng nở đỏ rực góc sân, lòng em lại xao xuyến nhớ từng kỷ niệm dưới mái trường tiểu học thân yêu.",
                  correct: true,
                  outcome: "Mở bài gián tiếp giàu hình ảnh và cảm xúc, gợi ngay không khí mùa chia tay!"
                },
                {
                  text: "Trường em có 20 phòng học và một sân bóng rất rộng.",
                  correct: false,
                  outcome: "Câu này phù hợp đưa vào phần thân bài tả bao quát hơn là mở bài."
                }
              ],
              explain: "Mở bài gián tiếp thường mượn cảnh sắc, thời gian hoặc kỷ niệm để dẫn dắt tự nhiên vào đối tượng miêu tả."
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
      description: "Giao tiếp về quê hương, thói quen, nghề nghiệp tương lai, sức khỏe và bảo vệ thiên nhiên.",
      stages: [
        {
          id: "g5_tieng_anh_s1",
          stageNum: 1,
          title: "About Me & Daily Routines",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Nghe câu hỏi tiếng Anh và chọn câu trả lời đúng nhất về quê quán: 'Where are you from?'",
              speech: "Where are you from? I live in a peaceful village in Vietnam.",
              lang: "en",
              visual: { kind: "map_vn", highlight: "all", label: "Vietnam" },
              options: [
                "I'm from a peaceful village in Vietnam.",
                "I'm twelve years old.",
                "I go to school by bike.",
                "My favorite food is pizza."
              ],
              answer: 0,
              explain: "Câu hỏi 'Where are you from?' hỏi về nơi xuất thân hoặc quê hương của bạn."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các từ tiếng Anh thành câu hoàn chỉnh nói về thói quen đọc sách:",
              speech: "I usually read books in my free time.",
              lang: "en",
              hint: "Chủ ngữ + trạng từ tần suất + động từ.",
              tokens: ["in", "usually", "I", "free time.", "books", "my", "read"],
              answerOrder: ["I", "usually", "read", "books", "in", "my", "free time."],
              joinWith: " ",
              explain: "Cấu trúc thì hiện tại đơn với trạng từ chỉ tần suất: 'I usually read books in my free time.'."
            },
            {
              type: "drag_match",
              prompt: "Ghép từ chỉ nghề nghiệp ước mơ ở cột trái với nghĩa tiếng Việt ở cột phải.",
              speech: "Doctor, pilot, teacher, engineer.",
              lang: "en",
              pairs: [
                { left: "Pilot", right: "Phi công" },
                { left: "Architect", right: "Kiến trúc sư" },
                { left: "Firefighter", right: "Lính cứu hỏa" },
                { left: "Scientist", right: "Nhà khoa học" }
              ],
              explain: "Ghi nhớ các nghề nghiệp quen thuộc để trả lời câu hỏi 'What would you like to be in the future?'."
            },
            {
              type: "sort_baskets",
              lang: "en",
              prompt: "Sort the English words into Personality Adjectives or Free-time Activities:",
              baskets: [
                {
                  id: "a",
                  label: "Personality Adjectives",
                  color: "#EC4899",
                  emoji: "😊"
                },
                {
                  id: "b",
                  label: "Free-time Activities",
                  color: "#10B981",
                  emoji: "🎨"
                }
              ],
              items: [
                {
                  text: "friendly",
                  bucket: "a"
                },
                {
                  text: "helpful",
                  bucket: "a"
                },
                {
                  text: "surfing the Internet",
                  bucket: "b"
                },
                {
                  text: "watering the flowers",
                  bucket: "b"
                }
              ],
              explain: "Friendly (thân thiện), helpful (hay giúp đỡ) là tính từ chỉ tính cách; surfing the Internet, watering the flowers là hoạt động lúc rảnh."
            }
          ]
        },
        {
          id: "g5_tieng_anh_s2",
          stageNum: 2,
          title: "Past Holidays & School Trips",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Chọn động từ quá khứ đúng: 'Last summer, my family _____ Ha Long Bay by boat.'",
              speech: "Last summer, my family visited Ha Long Bay by boat.",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "⛵🏝️🌊", caption: "Ha Long Bay" },
              options: ["visit", "visits", "visited", "visiting"],
              answer: 2,
              explain: "Vì có 'Last summer' (mùa hè trước) nên dùng thì quá khứ đơn: 'visited'."
            },
            {
              type: "word_builder",
              prompt: "Ghép câu hỏi bạn đã đi đâu vào cuối tuần trước bằng tiếng Anh:",
              speech: "Where did you go last weekend?",
              lang: "en",
              hint: "Bắt đầu với từ để hỏi 'Where'.",
              tokens: ["go", "you", "last", "Where", "weekend?", "did"],
              answerOrder: ["Where", "did", "you", "go", "last", "weekend?"],
              joinWith: " ",
              explain: "Câu hỏi thì quá khứ đơn dùng trợ động từ 'did' kèm động từ nguyên mẫu 'go'."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các động từ tiếng Anh vào đúng giỏ Động từ nguyên mẫu (V1) và Quá khứ (V2).",
              baskets: [
                { id: "a", label: "Hiện tại / Nguyên mẫu", color: "#0EA5E9", emoji: "🕒" },
                { id: "b", label: "Quá khứ đơn (Past)", color: "#8B5CF6", emoji: "⏪" }
              ],
              items: [
                { text: "go", bucket: "a" },
                { text: "went", bucket: "b" },
                { text: "enjoy", bucket: "a" },
                { text: "bought", bucket: "b" }
              ],
              explain: "'went' là quá khứ của 'go', còn 'bought' là quá khứ bất quy tắc của 'buy'."
            },
            {
              type: "drag_match",
              lang: "en",
              prompt: "Match each famous place in Viet Nam with its short English description:",
              pairs: [
                {
                  left: "Ha Long Bay",
                  right: "beautiful islands and caves in Quang Ninh"
                },
                {
                  left: "Hoi An Ancient Town",
                  right: "colorful lanterns and old yellow houses"
                },
                {
                  left: "Hoan Kiem Lake",
                  right: "famous lake in the center of Ha Noi"
                },
                {
                  left: "Phu Quoc Island",
                  right: "sunny beaches in southern Viet Nam"
                }
              ],
              explain: "Luyện giới thiệu các danh lam thắng cảnh Việt Nam bằng tiếng Anh thật tự hào và tự nhiên."
            }
          ]
        },
        {
          id: "g5_tieng_anh_s3",
          stageNum: 3,
          title: "Healthy Habits & Directions",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "story_choice",
              prompt: "Chọn lời khuyên sức khỏe bằng tiếng Anh phù hợp nhất cho bạn Nam!",
              speech: "Nam has a bad toothache. What should he do?",
              lang: "en",
              sceneEmoji: "🦷",
              character: "Nam",
              story: "Nam is holding his cheek and says: 'Ouch! I have a terrible toothache because I ate too many candies.'",
              choices: [
                {
                  text: "You should go to the dentist and shouldn't eat too many sweets.",
                  correct: true,
                  outcome: "Good advice! Đi khám nha sĩ và hạn chế đồ ngọt là lựa chọn chuẩn xác."
                },
                {
                  text: "You should drink very cold ice cream right now.",
                  correct: false,
                  outcome: "Ăn kem lạnh khi đau răng sẽ càng buốt hơn đấy!"
                },
                {
                  text: "You shouldn't brush your teeth for a week.",
                  correct: false,
                  outcome: "Không đánh răng sẽ làm răng sâu nặng hơn."
                }
              ],
              explain: "Dùng 'should / shouldn't + V' để đưa ra lời khuyên giữ gìn sức khỏe."
            },
            {
              type: "drag_match",
              prompt: "Ghép cụm từ chỉ đường ở cột trái với nghĩa tiếng Việt ở cột phải.",
              speech: "Turn left, turn right, go straight ahead, opposite the park.",
              lang: "en",
              pairs: [
                { left: "Turn left", right: "Rẽ trái" },
                { left: "Turn right", right: "Rẽ phải" },
                { left: "Go straight ahead", right: "Đi thẳng về phía trước" },
                { left: "Opposite the park", right: "Đối diện công viên" }
              ],
              explain: "Những mẫu câu này rất hữu ích khi chỉ đường cho khách du lịch nước ngoài."
            },
            {
              type: "quiz_visual",
              prompt: "Hoàn thành câu mời bạn tham gia hoạt động ngoài trời: 'How about _____ a picnic this Sunday?'",
              speech: "How about having a picnic this Sunday?",
              lang: "en",
              visual: { kind: "emoji_scene", emojis: "🧺🌳🍉", caption: "Sunday Picnic" },
              options: ["have", "has", "having", "had"],
              answer: 2,
              explain: "Sau cấu trúc gợi ý 'How about ...?' ta dùng động từ thêm đuôi '-ing': 'having'."
            }
          ]
        },
        {
          id: "g5_tieng_anh_s4",
          stageNum: 4,
          title: "Boss: Future Plans & Green Earth",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "word_builder",
              prompt: "Sắp xếp các từ để tạo câu nói về dự định bảo vệ môi trường:",
              speech: "We are going to plant more trees.",
              lang: "en",
              hint: "Cấu trúc 'be going to + V'.",
              tokens: ["to", "more", "are", "trees.", "We", "plant", "going"],
              answerOrder: ["We", "are", "going", "to", "plant", "more", "trees."],
              joinWith: " ",
              explain: "'be going to + V' diễn tả kế hoạch, dự định trong tương lai gần."
            },
            {
              type: "quiz_visual",
              prompt: "Chọn từ thích hợp điền vào câu so sánh hơn: 'The Mekong River is _____ than the Red River.'",
              speech: "The Mekong River is longer than the Red River.",
              lang: "en",
              visual: { kind: "map_vn", highlight: "south", label: "Mekong Delta" },
              options: ["long", "longer", "longest", "more long"],
              answer: 1,
              explain: "Tính từ ngắn 'long' trong so sánh hơn thêm '-er' thành 'longer than'."
            },
            {
              type: "story_choice",
              prompt: "Cùng Rồng Con chào đón mùa hè bằng tiếng Anh thật tự tin!",
              speech: "What are you going to do this summer holiday?",
              lang: "en",
              sceneEmoji: "🏖️",
              character: "Teacher Linda",
              story: "Teacher Linda smiles and asks: 'Congratulations on finishing Grade 5! What are you going to do this summer?'",
              choices: [
                {
                  text: "I'm going to practice English and learn how to swim!",
                  correct: true,
                  outcome: "Wonderful plan! Vừa rèn tiếng Anh vừa học bơi thật bổ ích."
                },
                {
                  text: "I went to the zoo yesterday afternoon.",
                  correct: false,
                  outcome: "Câu này dùng thì quá khứ, không trả lời cho dự định tương lai."
                },
                {
                  text: "Yes, I am very hungry now.",
                  correct: false,
                  outcome: "Câu trả lời này không khớp với câu hỏi về kế hoạch mùa hè."
                }
              ],
              explain: "Khi được hỏi 'What are you going to do...?', ta trả lời bằng 'I am going to + động từ nguyên mẫu'."
            },
            {
              type: "drag_match",
              lang: "en",
              prompt: "Match each green action in English with its Vietnamese meaning:",
              pairs: [
                {
                  left: "plant more trees",
                  right: "trồng thêm nhiều cây xanh"
                },
                {
                  left: "turn off the lights",
                  right: "tắt đèn khi không sử dụng"
                },
                {
                  left: "reuse cloth bags",
                  right: "tái sử dụng túi vải"
                },
                {
                  left: "save clean water",
                  right: "tiết kiệm nước sạch"
                }
              ],
              explain: "Ghi nhớ các cụm từ tiếng Anh về bảo vệ Trái Đất xanh."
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
      description: "Biến đổi vật lí và hóa học, năng lượng sạch, sinh sản sinh vật và bảo vệ môi trường.",
      stages: [
        {
          id: "g5_khoa_hoc_s1",
          stageNum: 1,
          title: "Chất & Sự Biến Đổi Của Chất",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại các hiện tượng sau vào giỏ Biến đổi vật lí (không tạo chất mới) và Biến đổi hóa học (tạo thành chất mới).",
              baskets: [
                { id: "a", label: "Biến đổi vật lí", color: "#0EA5E9", emoji: "🧊" },
                { id: "b", label: "Biến đổi hóa học", color: "#EF4444", emoji: "🔥" }
              ],
              items: [
                { text: "Nước đá tan thành nước lỏng", bucket: "a" },
                { text: "Đốt cháy tờ giấy thành tro và khói", bucket: "b" },
                { text: "Hòa tan muối vào nước", bucket: "a" },
                { text: "Đinh sắt để lâu ngoài trời bị gỉ sét", bucket: "b" }
              ],
              explain: "Biến đổi vật lí chỉ thay đổi hình dạng hoặc trạng thái; biến đổi hóa học tạo ra chất mới hoàn toàn."
            },
            {
              type: "quiz_visual",
              prompt: "Để tách cát lẫn trong nước, cách nào đơn giản và hiệu quả nhất trong phòng thí nghiệm tiểu học?",
              visual: { kind: "emoji_scene", emojis: "🧪⏳💧", caption: "Tách hỗn hợp cát và nước" },
              options: [
                "Dùng phễu và giấy lọc để lọc nước cát",
                "Khuấy mạnh hơn nữa",
                "Cho thêm đường vào",
                "Đóng băng cả cốc nước"
              ],
              answer: 0,
              explain: "Cát không tan trong nước và có kích thước hạt lớn nên bị giữ lại trên giấy lọc, nước sạch chảy xuống dưới."
            },
            {
              type: "drag_match",
              prompt: "Ghép đặc điểm của chất ở cột trái với ví dụ phù hợp ở cột phải.",
              pairs: [
                { left: "Chất rắn có hình dạng xác định", right: "Viên gạch, cục gỗ" },
                { left: "Chất lỏng chảy lan, theo hình vật chứa", right: "Nước lọc, dầu ăn" },
                { left: "Chất khí lan tỏa mọi phía, nén được", right: "Không khí trong bóng bay" },
                { left: "Dung dịch đồng nhất", right: "Nước đường khuấy tan đều" }
              ],
              explain: "Ba thể cơ bản của chất là rắn, lỏng, khí có tính chất hình dạng và thể tích khác nhau."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các mảnh từ để hoàn thành đặc điểm của Dung dịch trong Khoa học Lớp 5:",
              hint: "Chất rắn tan hoàn toàn vào nước tạo thành hỗn hợp gì?",
              tokens: [
                "hòa tan hoàn toàn",
                "tạo thành",
                "Chất rắn",
                "hỗn hợp đồng nhất.",
                "trong chất lỏng"
              ],
              answerOrder: [
                "Chất rắn",
                "hòa tan hoàn toàn",
                "trong chất lỏng",
                "tạo thành",
                "hỗn hợp đồng nhất."
              ],
              joinWith: " ",
              explain: "Dung dịch là hỗn hợp đồng nhất giữa chất lỏng với chất rắn (hoặc chất lỏng, chất khí) hòa tan hoàn toàn vào nhau, như nước đường hoặc nước muối."
            }
          ]
        },
        {
          id: "g5_khoa_hoc_s2",
          stageNum: 2,
          title: "Năng Lượng Sạch & Mạch Điện An Toàn",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại các nguồn năng lượng sau vào giỏ Năng lượng tái tạo (sạch) và Nhiên liệu hóa thạch (có hạn).",
              baskets: [
                { id: "a", label: "Năng lượng sạch, tái tạo", color: "#10B981", emoji: "☀️" },
                { id: "b", label: "Nhiên liệu hóa thạch", color: "#64748B", emoji: "🛢️" }
              ],
              items: [
                { text: "Năng lượng Mặt Trời", bucket: "a" },
                { text: "Than đá", bucket: "b" },
                { text: "Năng lượng gió", bucket: "a" },
                { text: "Dầu mỏ", bucket: "b" }
              ],
              explain: "Mặt Trời và gió là nguồn năng lượng sạch, ít gây ô nhiễm và tái tạo tự nhiên liên tục."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các vật liệu sau vào đúng nhóm Vật dẫn điện hoặc Vật cách điện.",
              baskets: [
                { id: "a", label: "Vật dẫn điện", color: "#F59E0B", emoji: "⚡" },
                { id: "b", label: "Vật cách điện", color: "#3B82F6", emoji: "🧤" }
              ],
              items: [
                { text: "Đồng, nhôm", bucket: "a" },
                { text: "Nhựa bọc dây điện", bucket: "b" },
                { text: "Cao su khô, thủy tinh", bucket: "b" },
                { text: "Sắt, thép", bucket: "a" }
              ],
              explain: "Kim loại như đồng, nhôm, sắt, thép dẫn điện tốt; còn nhựa, cao su khô, thủy tinh, gỗ khô là vật cách điện."
            },
            {
              type: "story_choice",
              prompt: "Xử lí tình huống an toàn điện cùng Rồng Con!",
              sceneEmoji: "⚡",
              character: "Rồng Con",
              story: "Thấy chiếc quạt bàn bị hở lớp vỏ nhựa lộ lõi dây đồng và tay Rồng Con đang ướt nước vì vừa rửa tay xong.",
              choices: [
                {
                  text: "Không chạm vào, lau khô tay và báo ngay cho người lớn rút phích cắm sửa chữa.",
                  correct: true,
                  outcome: "Rất an toàn! Nước dẫn điện và dây hở có thể gây điện giật nguy hiểm."
                },
                {
                  text: "Dùng tay ướt cầm thẳng vào chỗ dây hở để kiểm tra.",
                  correct: false,
                  outcome: "Rất nguy hiểm! Tuyệt đối không chạm tay ướt vào thiết bị điện."
                },
                {
                  text: "Dùng kéo kim loại cắt thử đoạn dây đang cắm điện.",
                  correct: false,
                  outcome: "Kéo kim loại dẫn điện rất mạnh, không bao giờ làm như vậy!"
                }
              ],
              explain: "Luôn giữ tay khô ráo và không chạm vào dây điện bị hở vỏ cách điện."
            },
            {
              type: "quiz_visual",
              prompt: "Nguồn năng lượng nào sau đây KHÔNG phát thải khí gây ô nhiễm không khí khi tạo ra điện?",
              visual: {
                kind: "emoji_scene",
                emojis: "☀️🌬️⚡",
                caption: "Năng lượng tái tạo sạch"
              },
              options: [
                "Đốt than đá trong nhà máy nhiệt điện",
                "Pin năng lượng Mặt Trời và tua-bin gió",
                "Đốt dầu diesel chạy máy phát điện",
                "Đốt rác thải nhựa ngoài trời"
              ],
              answer: 1,
              explain: "Năng lượng Mặt Trời và năng lượng gió là nguồn năng lượng tái tạo sạch, thân thiện với môi trường."
            }
          ]
        },
        {
          id: "g5_khoa_hoc_s3",
          stageNum: 3,
          title: "Sự Sinh Sản Ở Thực Vật & Động Vật",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Bộ phận nào của hoa giữ vai trò tạo hạt sau khi được thụ phấn và thụ tinh?",
              visual: { kind: "emoji_scene", emojis: "🌺🐝🌱", caption: "Hoa và côn trùng thụ phấn" },
              options: ["Cánh hoa", "Đài hoa", "Bầu nhụy chứa noãn", "Cuống hoa"],
              answer: 2,
              explain: "Sau thụ tinh, noãn phát triển thành hạt còn bầu nhụy phát triển thành quả chứa hạt."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các loài động vật sau theo hình thức sinh sản đẻ trứng hay đẻ con.",
              baskets: [
                { id: "a", label: "Động vật đẻ trứng", color: "#F59E0B", emoji: "🥚" },
                { id: "b", label: "Động vật đẻ con", color: "#EC4899", emoji: "🐄" }
              ],
              items: [
                { text: "Chim bồ câu, rùa biển", bucket: "a" },
                { text: "Bò sữa, cá heo", bucket: "b" },
                { text: "Ếch đồng, bướm", bucket: "a" },
                { text: "Mèo con, hổ", bucket: "b" }
              ],
              explain: "Chim, bò sát, lưỡng cư và côn trùng thường đẻ trứng; thú (kể cả cá heo, dơi) đẻ con và nuôi con bằng sữa mẹ."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp đúng các giai đoạn trong vòng đời phát triển của loài bướm.",
              hint: "Bắt đầu từ trứng.",
              tokens: ["Nhộng", "Bướm trưởng thành", "Trứng", "Sâu (ấu trùng)"],
              answerOrder: ["Trứng", "Sâu (ấu trùng)", "Nhộng", "Bướm trưởng thành"],
              joinWith: " → ",
              explain: "Vòng đời của bướm trải qua 4 giai đoạn biến thái hoàn toàn: Trứng → Sâu → Nhộng → Bướm."
            },
            {
              type: "drag_match",
              prompt: "Nối các bộ phận chính của hoa với chức năng trong quá trình sinh sản ở thực vật có hoa:",
              pairs: [
                {
                  left: "Nhị hoa",
                  right: "Chứa bao phấn tạo ra các hạt phấn"
                },
                {
                  left: "Nhụy hoa",
                  right: "Có đầu nhụy nhận hạt phấn và bầu nhụy chứa noãn"
                },
                {
                  left: "Bầu nhụy sau thụ tinh",
                  right: "Phát triển thành quả chứa hạt"
                },
                {
                  left: "Cánh hoa (tràng hoa)",
                  right: "Sặc sỡ hương thơm thu hút côn trùng thụ phấn"
                }
              ],
              explain: "Nhị và nhụy là hai bộ phận sinh sản chủ yếu của hoa; sau thụ tinh, noãn phát triển thành hạt còn bầu nhụy phát triển thành quả."
            }
          ]
        },
        {
          id: "g5_khoa_hoc_s4",
          stageNum: 4,
          title: "Boss: Sức Khỏe Tuổi Dậy Thì & Môi Trường",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Ở giai đoạn cuối tiểu học chuẩn bị bước vào tuổi dậy thì, việc nào giúp cơ thể phát triển khỏe mạnh nhất?",
              visual: { kind: "emoji_scene", emojis: "🥗🥛🏃‍♂️😴", caption: "Lối sống lành mạnh" },
              options: [
                "Thức khuya chơi điện tử và bỏ bữa sáng",
                "Ăn đủ chất, giữ vệ sinh cơ thể sạch sẽ, ngủ đủ giấc và vận động đều đặn",
                "Chỉ uống nước ngọt có ga thay nước lọc",
                "Ngồi yên một chỗ cả ngày không tập thể dục"
              ],
              answer: 1,
              explain: "Dinh dưỡng cân bằng, vệ sinh cá nhân, ngủ đủ giấc và thể thao giúp cơ thể lớn nhanh và khỏe mạnh."
            },
            {
              type: "drag_match",
              prompt: "Ghép các tác động tiêu cực tới môi trường với giải pháp khắc phục phù hợp.",
              pairs: [
                { left: "Khói bụi từ xe cộ", right: "Đi xe đạp, trồng nhiều cây xanh" },
                { left: "Rác thải nhựa khó phân hủy", right: "Dùng túi vải, bình nước cá nhân" },
                { left: "Nước thải sinh hoạt bừa bãi", right: "Xử lí nước thải trước khi xả ra sông" },
                { left: "Chặt phá rừng đầu nguồn", right: "Trồng rừng phủ xanh đồi trọc" }
              ],
              explain: "Mỗi hành động nhỏ như giảm nhựa dùng một lần và trồng cây đều góp phần bảo vệ Trái Đất."
            },
            {
              type: "story_choice",
              prompt: "Bảo vệ tài nguyên đất và nguồn nước quê hương cùng Rồng Con!",
              sceneEmoji: "🌳",
              character: "Bác Kiểm Lâm",
              story: "Một vùng đồi trọc hay bị sạt lở đất mỗi khi mưa bão lớn. Bác Kiểm Lâm hỏi nhóm học sinh Lớp 5 nên làm gì lâu dài để giữ đất và nước.",
              choices: [
                {
                  text: "Trồng phủ kín cây rừng và thảm thực vật để rễ cây giữ đất, ngăn xói mòn.",
                  correct: true,
                  outcome: "Tuyệt vời! Rễ cây bám sâu giữ đất và tán lá làm giảm sức công phá của mưa."
                },
                {
                  text: "Đốt sạch cỏ dại trên đồi cho trống trải.",
                  correct: false,
                  outcome: "Mất lớp thực vật che phủ sẽ khiến đất bị rửa trôi nhanh hơn."
                },
                {
                  text: "Xả thêm rác xuống chân đồi.",
                  correct: false,
                  outcome: "Xả rác chỉ gây ô nhiễm đất và nguồn nước."
                }
              ],
              explain: "Rừng cây đóng vai trò như tấm lá chắn tự nhiên chống xói mòn, lũ quét và giữ nguồn nước ngầm."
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
      description: "Lịch sử Việt Nam cận - hiện đại, địa lí tự nhiên - dân cư Việt Nam và các châu lục, đại dương.",
      stages: [
        {
          id: "g5_lich_su_dia_li_s1",
          stageNum: 1,
          title: "Địa Lí Tự Nhiên & Vùng Biển Việt Nam",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Trên bản đồ Việt Nam, hai quần đảo lớn nằm ở Biển Đông thuộc chủ quyền thiêng liêng của Việt Nam là gì?",
              visual: { kind: "map_vn", highlight: "islands", label: "Hoàng Sa & Trường Sa" },
              options: [
                "Quần đảo Hoàng Sa và Quần đảo Trường Sa",
                "Đảo Phú Quốc và Côn Đảo",
                "Vịnh Hạ Long và Cát Bà",
                "Đảo Lý Sơn và Phú Quý"
              ],
              answer: 0,
              explain: "Quần đảo Hoàng Sa (Đà Nẵng) và Quần đảo Trường Sa (Khánh Hòa) thuộc chủ quyền không thể tách rời của Việt Nam."
            },
            {
              type: "drag_match",
              prompt: "Ghép đặc điểm địa lí Việt Nam ở cột trái với thông tin đúng ở cột phải.",
              pairs: [
                { left: "Phần đất liền nước ta", right: "Có dạng hình chữ S, nằm ở Đông Nam Á" },
                { left: "Địa hình phần đất liền", right: "Khoảng 3/4 diện tích là đồi núi" },
                { left: "Đồng bằng lớn nhất phía Nam", right: "Đồng bằng sông Cửu Long" },
                { left: "Khí hậu đặc trưng", right: "Nhiệt đới ẩm gió mùa" }
              ],
              explain: "Việt Nam nằm ở rìa phía đông bán đảo Đông Dương, 3/4 diện tích đất liền là đồi núi và 1/4 là đồng bằng."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các địa danh sau vào đúng giỏ Miền Bắc - Miền Trung hoặc Miền Nam - Biển đảo.",
              baskets: [
                { id: "a", label: "Bắc Bộ & Trung Bộ", color: "#D97706", emoji: "⛰️" },
                { id: "b", label: "Nam Bộ & Đảo phía Nam", color: "#0EA5E9", emoji: "🌴" }
              ],
              items: [
                { text: "Đỉnh Phan-xi-păng", bucket: "a" },
                { text: "Đồng bằng sông Cửu Long", bucket: "b" },
                { text: "Cố đô Huế", bucket: "a" },
                { text: "Đảo Phú Quốc", bucket: "b" }
              ],
              explain: "Phan-xi-păng (Lào Cai) và Huế thuộc Bắc - Trung Bộ; Đồng bằng sông Cửu Long và Phú Quốc thuộc Nam Bộ."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các từ để hoàn thành câu kiến thức chuẩn về địa hình phần đất liền Việt Nam:",
              hint: "Phần lớn diện tích đất liền nước ta là đồi núi hay đồng bằng?",
              tokens: [
                "là đồng bằng.",
                "diện tích đất liền",
                "và 1/4",
                "nước ta là đồi núi",
                "3/4"
              ],
              answerOrder: [
                "3/4",
                "diện tích đất liền",
                "nước ta là đồi núi",
                "và 1/4",
                "là đồng bằng."
              ],
              joinWith: " ",
              explain: "Trên phần đất liền nước ta, 3/4 diện tích là đồi núi và 1/4 diện tích là đồng bằng."
            }
          ]
        },
        {
          id: "g5_lich_su_dia_li_s2",
          stageNum: 2,
          title: "Lịch Sử Việt Nam Cận Đại (1858–1945)",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Ngày 5 tháng 6 năm 1911, từ Bến cảng Nhà Rồng (Sài Gòn), người thanh niên Nguyễn Tất Thành đã lên tàu ra đi nhằm mục đích gì?",
              visual: { kind: "emoji_scene", emojis: "🚢🇻🇳🌟", caption: "Bến Nhà Rồng năm 1911" },
              options: [
                "Tìm con đường cứu nước giải phóng dân tộc",
                "Đi du lịch các nước châu Âu",
                "Đi buôn bán đường biển",
                "Tìm mỏ vàng ngoài đại dương"
              ],
              answer: 0,
              explain: "Với lòng yêu nước nồng nàn, Nguyễn Tất Thành (Chủ tịch Hồ Chí Minh sau này) ra đi tìm đường cứu nước."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các thẻ để ghép đúng mốc thời gian Bác Hồ đọc Bản Tuyên ngôn Độc lập tại Quảng trường Ba Đình.",
              hint: "Ngày Quốc khánh của nước ta.",
              tokens: ["năm", "2", "1945", "Ngày", "tháng", "9"],
              answerOrder: ["Ngày", "2", "tháng", "9", "năm", "1945"],
              joinWith: " ",
              explain: "Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Bản Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa."
            },
            {
              type: "drag_match",
              prompt: "Ghép tên nhân vật lịch sử với sự kiện tiêu biểu gắn liền cùng tên tuổi.",
              pairs: [
                { left: "Trương Định", right: "Bình Tây Đại Nguyên Soái chống Pháp ở Nam Bộ" },
                { left: "Phan Bội Châu", right: "Khởi xướng phong trào Đông Du" },
                { left: "Nguyễn Trường Tộ", right: "Đề nghị canh tân đất nước cuối thế kỉ XIX" },
                { left: "Kim Đồng", right: "Đội trưởng đầu tiên của Đội Nhi đồng Cứu quốc" }
              ],
              explain: "Các anh hùng và chí sĩ yêu nước đã góp phần hun đúc truyền thống bất khuất của dân tộc."
            },
            {
              type: "story_choice",
              prompt: "Tìm hiểu ý nghĩa lịch sử vĩ đại của Cách mạng tháng Tám năm 1945!",
              sceneEmoji: "🇻🇳",
              character: "Rồng Con",
              story: "Tháng 8 năm 1945, dưới sự lãnh đạo của Đảng và Bác Hồ, nhân dân cả nước vùng lên giành chính quyền trong cả nước.",
              choices: [
                {
                  text: "Lật đổ ách thống trị thực dân, phong kiến; khai sinh nước Việt Nam Dân chủ Cộng hòa.",
                  correct: true,
                  outcome: "Chính xác! Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam mới."
                },
                {
                  text: "Chỉ diễn ra tại một tỉnh miền núi phía Bắc.",
                  correct: false,
                  outcome: "Tổng khởi nghĩa tháng Tám năm 1945 nổ ra thắng lợi trên phạm vi cả nước."
                },
                {
                  text: "Diễn ra sau chiến thắng Điện Biên Phủ năm 1954.",
                  correct: false,
                  outcome: "Cách mạng tháng Tám diễn ra năm 1945, trước chiến thắng Điện Biên Phủ (1954)."
                }
              ],
              explain: "Cách mạng tháng Tám năm 1945 là bước ngoặt vĩ đại đưa nhân dân ta từ thân phận nô lệ trở thành người làm chủ đất nước."
            }
          ]
        },
        {
          id: "g5_lich_su_dia_li_s3",
          stageNum: 3,
          title: "Chiến Thắng Lịch Sử & Xây Dựng Đất Nước",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Chiến thắng vĩ đại nào diễn ra vào ngày 7 tháng 5 năm 1954 đã kết thúc thắng lợi cuộc kháng chiến chống thực dân Pháp?",
              visual: { kind: "map_vn", highlight: "north", label: "Tây Bắc — Điện Biên Phủ" },
              options: [
                "Chiến thắng Điện Biên Phủ",
                "Chiến thắng Bạch Đằng",
                "Chiến thắng Chi Lăng",
                "Chiến thắng Rạch Gầm - Xoài Mút"
              ],
              answer: 0,
              explain: "Chiến thắng Điện Biên Phủ 'lừng lẫy năm châu, chấn động địa cầu' ngày 7/5/1954 buộc thực dân Pháp kí Hiệp định Giơ-ne-vơ."
            },
            {
              type: "quiz_visual",
              prompt: "Sự kiện lịch sử trọng đại nào diễn ra vào ngày 30 tháng 4 năm 1975?",
              visual: { kind: "map_vn", highlight: "south", label: "Giải phóng miền Nam" },
              options: [
                "Giải phóng hoàn toàn miền Nam, thống nhất đất nước",
                "Khởi nghĩa Lam Sơn toàn thắng",
                "Khởi công cầu Long Biên",
                "Thành lập nhà nước Văn Lang"
              ],
              answer: 0,
              explain: "Chiến dịch Hồ Chí Minh toàn thắng ngày 30/4/1975 đã giải phóng hoàn toàn miền Nam, non sông thu về một mối."
            },
            {
              type: "story_choice",
              prompt: "Gặp gỡ Bác Hồ và tìm hiểu ý nghĩa công cuộc Đổi mới đất nước!",
              sceneEmoji: "🏙️",
              character: "Hướng dẫn viên Bảo tàng",
              story: "Trong bảo tàng, cô hướng dẫn viên giới thiệu những thành tựu từ năm 1986 đến nay: đường sá mở rộng, xuất khẩu gạo hàng đầu thế giới, trẻ em được đến trường đầy đủ.",
              choices: [
                {
                  text: "Đó là thành quả của công cuộc Đổi mới, xây dựng đất nước hòa bình và phát triển.",
                  correct: true,
                  outcome: "Chính xác! Đất nước ta ngày càng phát triển mạnh mẽ và hội nhập quốc tế."
                },
                {
                  text: "Đó là cảnh thời phong kiến nghìn năm trước.",
                  correct: false,
                  outcome: "Thời phong kiến chưa có các công trình hiện đại và xuất khẩu quy mô lớn như hiện nay."
                },
                {
                  text: "Đó là câu chuyện ở một hành tinh khác.",
                  correct: false,
                  outcome: "Đây chính là những thành tựu thực tế của Việt Nam chúng ta!"
                }
              ],
              explain: "Từ sau năm 1986, Việt Nam thực hiện công cuộc Đổi mới, nâng cao đời sống nhân dân và vị thế quốc gia."
            }
          ]
        },
        {
          id: "g5_lich_su_dia_li_s4",
          stageNum: 4,
          title: "Boss: Các Châu Lục & Đại Dương Trên Trái Đất",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Trên Trái Đất có 6 châu lục. Châu lục nào có diện tích lớn nhất và dân số đông nhất (Việt Nam cũng nằm ở châu lục này)?",
              visual: { kind: "emoji_scene", emojis: "🌏🗺️🧭", caption: "Bản đồ các châu lục" },
              options: ["Châu Á", "Châu Âu", "Châu Phi", "Châu Đại Dương"],
              answer: 0,
              explain: "Châu Á là châu lục rộng lớn nhất và đông dân nhất thế giới, trải dài từ vùng cực Bắc xuống quá Xích đạo."
            },
            {
              type: "drag_match",
              prompt: "Ghép tên các châu lục và đại dương với đặc điểm nổi bật tương ứng.",
              pairs: [
                { left: "Châu Nam Cực", right: "Lạnh nhất, phủ băng tuyết quanh năm" },
                { left: "Châu Phi", right: "Khô nóng bậc nhất, có hoang mạc Xa-ha-ra" },
                { left: "Thái Bình Dương", right: "Đại dương có diện tích lớn nhất" },
                { left: "Châu Âu", right: "Nằm ở phía tây châu Á, phần lớn khí hậu ôn đới" }
              ],
              explain: "Thế giới có 6 châu lục (Á, Âu, Phi, Mỹ, Đại Dương, Nam Cực) và 4 đại dương lớn (Thái Bình Dương, Đại Tây Dương, Ấn Độ Dương, Bắc Băng Dương)."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các tên gọi dưới đây vào đúng giỏ Châu lục và Đại dương.",
              baskets: [
                { id: "a", label: "Châu lục", color: "#10B981", emoji: "🌍" },
                { id: "b", label: "Đại dương", color: "#0EA5E9", emoji: "🌊" }
              ],
              items: [
                { text: "Châu Mỹ", bucket: "a" },
                { text: "Ấn Độ Dương", bucket: "b" },
                { text: "Châu Đại Dương", bucket: "a" },
                { text: "Đại Tây Dương", bucket: "b" }
              ],
              explain: "Châu Mỹ và Châu Đại Dương là châu lục; Ấn Độ Dương và Đại Tây Dương là các đại dương rộng lớn."
            },
            {
              type: "story_choice",
              prompt: "Cùng Rồng Con tìm hiểu vai trò của đại dương đối với sự sống trên Trái Đất!",
              sceneEmoji: "🌊",
              character: "Rồng Con",
              story: "Các đại dương bao phủ hơn 70% bề mặt Trái Đất nhưng hiện nay nhiều vùng biển đang đối mặt với rác thải nhựa.",
              choices: [
                {
                  text: "Đại dương điều hòa khí hậu, cung cấp nguồn ô-xi và tài nguyên biển; mọi người cần giảm rác nhựa bảo vệ biển.",
                  correct: true,
                  outcome: "Tuyệt vời! Bảo vệ đại dương chính là bảo vệ mái nhà chung của nhân loại."
                },
                {
                  text: "Đại dương quá rộng nên có thể đổ rác thoải mái không ảnh hưởng gì.",
                  correct: false,
                  outcome: "Rác thải nhựa đầu độc sinh vật biển và quay trở lại chuỗi thức ăn của con người."
                },
                {
                  text: "Đại dương không liên quan đến thời tiết trên đất liền.",
                  correct: false,
                  outcome: "Đại dương đóng vai trò then chốt trong vòng tuần hoàn nước và điều hòa khí hậu toàn cầu."
                }
              ],
              explain: "Bốn đại dương lớn (Thái Bình Dương, Đại Tây Dương, Ấn Độ Dương, Bắc Băng Dương) là lá phổi xanh của hành tinh."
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
      description: "Tìm kiếm thông tin an toàn, bản quyền số, lập trình trực quan với cấu trúc rẽ nhánh - vòng lặp và thiết kế mô hình.",
      stages: [
        {
          id: "g5_tin_hoc_cong_nghe_s1",
          stageNum: 1,
          title: "Tìm Kiếm Thông Tin & Bản Quyền Số",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "story_choice",
              prompt: "Tìm kiếm hình ảnh và giữ tôn trọng bản quyền trên mạng cùng Rồng Con!",
              sceneEmoji: "💻",
              character: "Rồng Con",
              story: "Rồng Con làm bài thuyết trình về Động Phong Nha và tải một bức ảnh đẹp từ trang web của một nhiếp ảnh gia.",
              choices: [
                {
                  text: "Ghi rõ tên tác giả hoặc nguồn trang web bên dưới bức ảnh trong bài thuyết trình.",
                  correct: true,
                  outcome: "Rất văn minh! Trích dẫn nguồn là tôn trọng quyền tác giả trong môi trường số."
                },
                {
                  text: "Xóa tên tác giả đi và ghi tên mình làm người chụp.",
                  correct: false,
                  outcome: "Làm vậy là vi phạm bản quyền và thiếu trung thực nhé!"
                },
                {
                  text: "Gửi bức ảnh đó cho người lạ kèm địa chỉ nhà của mình.",
                  correct: false,
                  outcome: "Không bao giờ gửi thông tin cá nhân cho người lạ."
                }
              ],
              explain: "Khi sử dụng tài liệu, hình ảnh trên Internet cho việc học, cần ghi rõ nguồn và tôn trọng bản quyền."
            },
            {
              type: "quiz_visual",
              prompt: "Để tìm kiếm nhanh thông tin chính xác về 'vòng đời của bướm' trên công cụ tìm kiếm, từ khóa nào là tối ưu nhất?",
              visual: { kind: "emoji_scene", emojis: "🔍🌐🦋", caption: "Từ khóa tìm kiếm thông minh" },
              options: [
                "con vật có cánh bay đẹp lắm ở vườn",
                "vòng đời của bướm tiểu học",
                "bướm",
                "xin chào mạng internet hãy trả lời giúp tôi"
              ],
              answer: 1,
              explain: "Từ khóa ngắn gọn, chứa đúng cụm từ trọng tâm giúp công cụ tìm kiếm trả về kết quả chính xác nhất."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các thông tin khi dùng Internet vào giỏ Nguồn tin đáng tin cậy và Dấu hiệu cần cảnh giác.",
              baskets: [
                { id: "a", label: "Đáng tin cậy để học tập", color: "#10B981", emoji: "✅" },
                { id: "b", label: "Cần cảnh giác / Không tin ngay", color: "#EF4444", emoji: "⚠️" }
              ],
              items: [
                { text: "Trang web chính thức của trường học, thư viện", bucket: "a" },
                { text: "Tin giật gân không rõ tác giả, hứa tặng quà miễn phí", bucket: "b" },
                { text: "Từ điển bách khoa học đường uy tín", bucket: "a" },
                { text: "Đường link lạ yêu cầu nhập mật khẩu nhận thưởng", bucket: "b" }
              ],
              explain: "Luôn kiểm chứng nguồn thông tin và cảnh giác với các đường link tặng quà, hỏi mật khẩu."
            },
            {
              type: "drag_match",
              prompt: "Nối các khái niệm Công dân số (TT 02/2025) với mô tả chính xác của chúng:",
              pairs: [
                {
                  left: "Dấu chân số",
                  right: "Những thông tin, bình luận, ảnh ta để lại trên Internet"
                },
                {
                  left: "Bản quyền số",
                  right: "Quyền sở hữu hợp pháp của tác giả đối với sản phẩm số"
                },
                {
                  left: "Xác thực nguồn tin",
                  right: "Kiểm tra trang uy tín trước khi tin hoặc chia sẻ"
                },
                {
                  left: "Mật khẩu mạnh",
                  right: "Kết hợp chữ hoa, chữ thường, số và kí tự đặc biệt"
                }
              ],
              explain: "Nắm vững 4 khái niệm cốt lõi giúp học sinh lớp 5 sử dụng Internet an toàn, thông minh và có trách nhiệm."
            }
          ]
        },
        {
          id: "g5_tin_hoc_cong_nghe_s2",
          stageNum: 2,
          title: "Cấu Trúc Tuần Tự & Vòng Lặp Trực Quan",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Trong lập trình kéo-thả (như Scratch), muốn nhân vật mèo đi tới 10 bước rồi xoay 90 độ lặp lại đúng 4 lần để vẽ hình vuông, ta dùng khối lệnh nào?",
              visual: { kind: "shapes", shape: "square", color: "#6366F1", label: "Hình vuông 4 cạnh bằng nhau" },
              options: [
                "Khối lệnh lặp lại 4 lần (Repeat 4)",
                "Khối lệnh dừng lại tất cả",
                "Khối lệnh đổi âm lượng bằng 0",
                "Khối lệnh ẩn nhân vật ngay lập tức"
              ],
              answer: 0,
              explain: "Vòng lặp 'Repeat 4' giúp lặp lại hành động vẽ 1 cạnh và xoay 90 độ đúng 4 lần tạo thành hình vuông gọn gàng."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các bước đúng theo cấu trúc tuần tự để nhân vật nói lời chào khi bấm vào cờ xanh.",
              hint: "Bắt đầu bằng sự kiện kích hoạt.",
              tokens: ["Đợi 2 giây", "Khi bấm vào lá cờ xanh", "Nói 'Xin chào!'", "Kết thúc kịch bản"],
              answerOrder: ["Khi bấm vào lá cờ xanh", "Nói 'Xin chào!'", "Đợi 2 giây", "Kết thúc kịch bản"],
              joinWith: " → ",
              explain: "Chương trình máy tính chạy theo cấu trúc tuần tự từ trên xuống dưới theo từng khối lệnh nối nhau."
            },
            {
              type: "drag_match",
              prompt: "Ghép tên nhóm khối lệnh trong lập trình trực quan với chức năng tương ứng.",
              pairs: [
                { left: "Chuyển động (Motion)", right: "Di chuyển, xoay hướng nhân vật" },
                { left: "Hiển thị (Looks)", right: "Nói bong bóng chữ, đổi trang phục" },
                { left: "Sự kiện (Events)", right: "Bắt đầu khi nhấn phím hoặc cờ xanh" },
                { left: "Điều khiển (Control)", right: "Chờ đợi, lặp lại, rẽ nhánh nếu-thì" }
              ],
              explain: "Nhận biết đúng nhóm lệnh theo màu sắc giúp em ghép kịch bản trò chơi hoạt hình rất nhanh."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các mô tả thuật toán sau vào đúng giỏ Cấu trúc tuần tự hay Cấu trúc lặp:",
              baskets: [
                {
                  id: "a",
                  label: "Cấu trúc tuần tự",
                  color: "#3B82F6",
                  emoji: "➡️"
                },
                {
                  id: "b",
                  label: "Cấu trúc lặp",
                  color: "#F59E0B",
                  emoji: "🔁"
                }
              ],
              items: [
                {
                  text: "Bước 1 chào bạn, Bước 2 giới thiệu tên, Bước 3 vẫy tay",
                  bucket: "a"
                },
                {
                  text: "Thực hiện các lệnh từ trên xuống dưới đúng một lượt",
                  bucket: "a"
                },
                {
                  text: "Vỗ tay 5 lần liên tiếp cho đến khi hết bài hát",
                  bucket: "b"
                },
                {
                  text: "Đi 50 bước rồi rẽ phải, thực hiện 4 lần để vẽ hình vuông",
                  bucket: "b"
                }
              ],
              explain: "Cấu trúc tuần tự chạy từng bước theo thứ tự; cấu trúc lặp lặp lại một nhóm lệnh nhiều lần."
            }
          ]
        },
        {
          id: "g5_tin_hoc_cong_nghe_s3",
          stageNum: 3,
          title: "Cấu Trúc Rẽ Nhánh & Sử Dụng Công Nghệ",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Trong trò chơi hứng táo, câu lệnh: 'NẾU chạm vào Quả táo THÌ cộng thêm 1 điểm' là ví dụ của cấu trúc nào?",
              visual: { kind: "emoji_scene", emojis: "🍎🧺➕", caption: "Khối lệnh Nếu... thì..." },
              options: [
                "Cấu trúc rẽ nhánh (Điều kiện)",
                "Cấu trúc lặp vô hạn",
                "Lỗi tắt nguồn máy tính",
                "Thay đổi phông chữ"
              ],
              answer: 0,
              explain: "Cấu trúc rẽ nhánh 'Nếu... thì...' kiểm tra điều kiện đúng hay sai để quyết định hành động tiếp theo."
            },
            {
              type: "story_choice",
              prompt: "Vận dụng kiến thức Công nghệ lắp đặt và sử dụng tủ lạnh, điện thoại đúng cách!",
              sceneEmoji: "📱",
              character: "Kỹ sư Tí Hon",
              story: "Gia đình mua một chiếc đèn bàn học mới. Khi lắp đặt và đặt đèn trên bàn học cho em thuận tay phải, em nên đặt đèn ở phía nào?",
              choices: [
                {
                  text: "Đặt phía bên trái bàn học để tay phải viết không che bóng râm xuống trang vở.",
                  correct: true,
                  outcome: "Chuẩn khoa học! Ánh sáng chiếu từ trái qua giúp bảo vệ mắt tốt hơn."
                },
                {
                  text: "Đặt sát ngay trước mắt để bóng đèn chiếu thẳng vào mặt.",
                  correct: false,
                  outcome: "Đèn chiếu thẳng vào mắt sẽ gây chói và hại thị lực."
                },
                {
                  text: "Đặt đèn dưới gầm bàn cho đỡ vướng.",
                  correct: false,
                  outcome: "Ánh sáng không thể chiếu lên mặt bàn học nếu đặt ở dưới gầm bàn."
                }
              ],
              explain: "Người thuận tay phải đặt đèn bàn bên trái; người thuận tay trái đặt đèn bên phải để không bị khuất ánh sáng."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các thiết bị/ứng dụng vào giỏ Lưu trữ & Soạn thảo văn bản hoặc Lắp ghép mô hình kỹ thuật.",
              baskets: [
                { id: "a", label: "Phần mềm & Lưu trữ số", color: "#6366F1", emoji: "💾" },
                { id: "b", label: "Lắp ghép & Công nghệ đời sống", color: "#F59E0B", emoji: "🔧" }
              ],
              items: [
                { text: "Tạo thư mục lưu bài trình chiếu", bucket: "a" },
                { text: "Lắp mô hình xe chạy bằng pin", bucket: "b" },
                { text: "Chèn hình ảnh vào văn bản", bucket: "a" },
                { text: "Kiểm tra an toàn khi dùng bếp điện", bucket: "b" }
              ],
              explain: "Môn Tin học và Công nghệ Lớp 5 kết hợp hài hòa giữa thao tác máy tính sáng tạo và lắp ghép kỹ thuật thực tế."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các mảnh từ thành mô tả chuẩn của Cấu trúc rẽ nhánh dạng đủ trong lập trình:",
              hint: "Gồm 3 từ khóa: Nếu ... thì ... nếu không thì ...",
              tokens: [
                "thì làm việc A,",
                "nếu không thì làm việc B.",
                "Nếu điều kiện đúng"
              ],
              answerOrder: [
                "Nếu điều kiện đúng",
                "thì làm việc A,",
                "nếu không thì làm việc B."
              ],
              joinWith: " ",
              explain: "Cấu trúc rẽ nhánh dạng đủ (If - Then - Else) giúp máy tính chọn một trong hai nhánh hành động tùy điều kiện đúng hay sai."
            }
          ]
        },
        {
          id: "g5_tin_hoc_cong_nghe_s4",
          stageNum: 4,
          title: "Boss: Tư Duy Lập Trình & Thiết Kế Sáng Tạo",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quick_math_play",
              prompt: "Trong trò chơi lập trình, nhân vật bắt đầu ở điểm 0. Lặp lại 5 lần hành động 'Cộng thêm 3 điểm', rồi thêm 1 lần 'Thưởng 5 điểm'. Tổng điểm cuối cùng là bao nhiêu?",
              expression: "5 × 3 + 5 = ?",
              unit: "điểm",
              answer: "20",
              explain: "Vòng lặp chạy 5 lần được 5 × 3 = 15 điểm, cộng thêm 5 điểm thưởng bằng 20 điểm."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp đúng các bước của quy trình thiết kế sản phẩm công nghệ (như làm mô hình máy phát điện gió).",
              hint: "Từ ý tưởng đến chế tạo và thử nghiệm.",
              tokens: ["Chế tạo sản phẩm", "Hình thành ý tưởng", "Thử nghiệm và điều chỉnh", "Vẽ bản thiết kế"],
              answerOrder: ["Hình thành ý tưởng", "Vẽ bản thiết kế", "Chế tạo sản phẩm", "Thử nghiệm và điều chỉnh"],
              joinWith: " → ",
              explain: "Quy trình thiết kế kỹ thuật luôn đi từ ý tưởng, vẽ phác thảo thiết kế, làm thử rồi đánh giá cải tiến."
            },
            {
              type: "story_choice",
              prompt: "Giải quyết sự cố chương trình không chạy như mong muốn (Gỡ lỗi - Debug)!",
              sceneEmoji: "🐞",
              character: "Rồng Con",
              story: "Rồng Con viết một trò chơi nhỏ: muốn khi nhân vật chạm vào Gai Nhọn thì hiện chữ 'Thử lại nhé!' và quay về điểm xuất phát. Nhưng khi chạy thử, chạm vào Gai Nhọn nhân vật vẫn đi xuyên qua bình thường.",
              choices: [
                {
                  text: "Kiểm tra lại xem khối lệnh 'Nếu chạm Gai Nhọn' đã được đặt bên trong vòng lặp 'Liên tục' chưa.",
                  correct: true,
                  outcome: "Chính xác! Nếu không đặt trong vòng lặp 'Liên tục', máy chỉ kiểm tra 1 tích tắc lúc bấm cờ rồi thôi."
                },
                {
                  text: "Xóa luôn nhân vật chính và tắt máy tính.",
                  correct: false,
                  outcome: "Đừng bỏ cuộc! Gỡ lỗi từng bước mới giúp chương trình chạy đúng."
                },
                {
                  text: "Tăng độ sáng màn hình lên mức cao nhất.",
                  correct: false,
                  outcome: "Độ sáng màn hình không sửa được lỗi logic trong khối lệnh."
                }
              ],
              explain: "Khi kiểm tra va chạm suốt trò chơi, khối lệnh điều kiện 'Nếu... thì...' phải đặt trong vòng lặp 'Liên tục'."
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
      description: "Biết ơn, tôn trọng sự khác biệt, vượt khó, bảo vệ cái đúng và sống trách nhiệm.",
      stages: [
        {
          id: "g5_dao_duc_s1",
          stageNum: 1,
          title: "Biết Ơn & Tôn Trọng Sự Khác Biệt",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "story_choice",
              prompt: "Ứng xử văn minh khi lớp có bạn mới chuyển đến từ vùng miền khác!",
              sceneEmoji: "🤝",
              character: "Bạn Minh",
              story: "Lớp 5C đón bạn Minh chuyển từ miền núi về. Một vài bạn cười đùa vì giọng nói địa phương của Minh hơi khác.",
              choices: [
                {
                  text: "Nhắc các bạn không trêu chọc, chủ động bắt chuyện và giúp Minh làm quen trường mới.",
                  correct: true,
                  outcome: "Thật ấm áp! Tôn trọng sự khác biệt giúp tập thể lớp gắn kết và yêu thương nhau hơn."
                },
                {
                  text: "Cười theo các bạn cho vui.",
                  correct: false,
                  outcome: "Trêu chọc giọng nói làm bạn mới bị tổn thương và tủi thân."
                },
                {
                  text: "Không chơi cùng bạn Minh nữa.",
                  correct: false,
                  outcome: "Xa lánh bạn là hành vi không thân thiện."
                }
              ],
              explain: "Mỗi bạn có quê hương, giọng nói, sở thích riêng; tôn trọng sự khác biệt là đức tính đẹp của công dân văn minh."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các hành động thể hiện lòng biết ơn người có công với quê hương, đất nước.",
              baskets: [
                { id: "a", label: "Việc làm thể hiện lòng biết ơn", color: "#10B981", emoji: "💐" },
                { id: "b", label: "Hành vi chưa phù hợp", color: "#EF4444", emoji: "🚫" }
              ],
              items: [
                { text: "Thăm hỏi, giúp đỡ gia đình thương binh liệt sĩ", bucket: "a" },
                { text: "Nô đùa, xả rác tại khu di tích lịch sử", bucket: "b" },
                { text: "Chăm sóc nghĩa trang liệt sĩ cùng nhà trường", bucket: "a" },
                { text: "Thờ ơ khi nghe kể về truyền thống quê hương", bucket: "b" }
              ],
              explain: "Lòng biết ơn được thể hiện qua thái độ trân trọng và những hành động thiết thực hằng ngày."
            },
            {
              type: "quiz_visual",
              prompt: "Câu tục ngữ nào nói lên lòng biết ơn sâu sắc đối với thế hệ đi trước?",
              visual: { kind: "emoji_scene", emojis: "🍎🌳🙏", caption: "Truyền thống quý báu" },
              options: [
                "Ăn quả nhớ kẻ trồng cây",
                "Có công mài sắt, có ngày nên kim",
                "Đoàn kết là sức mạnh",
                "Gần mực thì đen, gần đèn thì sáng"
              ],
              answer: 0,
              explain: "'Ăn quả nhớ kẻ trồng cây' nhắc nhở chúng ta luôn ghi nhớ công lao của những người đã tạo dựng cuộc sống hôm nay."
            }
          ]
        },
        {
          id: "g5_dao_duc_s2",
          stageNum: 2,
          title: "Vượt Khó & Bảo Vệ Cái Đúng",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "story_choice",
              prompt: "Xử lí tình huống dũng cảm bảo vệ cái đúng và cái tốt!",
              sceneEmoji: "⚖️",
              character: "Bạn Lan",
              story: "Giờ ra chơi, Lan thấy một bạn lớp trên lấy quyển truyện của em nhỏ Lớp 2 và không chịu trả lại.",
              choices: [
                {
                  text: "Bình tĩnh khuyên bạn trả lại truyện; nếu bạn không nghe thì báo ngay cho cô giáo hoặc thầy trực.",
                  correct: true,
                  outcome: "Rất dũng cảm và thông minh! Vừa bảo vệ em nhỏ vừa giữ an toàn cho bản thân."
                },
                {
                  text: "Quay mặt đi chỗ khác coi như không thấy.",
                  correct: false,
                  outcome: "Im lặng trước cái sai sẽ khiến bạn kia tiếp tục bắt nạt các em nhỏ."
                },
                {
                  text: "Xông vào đánh nhau với bạn lớp trên.",
                  correct: false,
                  outcome: "Dùng bạo lực không giải quyết được vấn đề và dễ gây thương tích."
                }
              ],
              explain: "Bảo vệ cái đúng cần sự dũng cảm nhưng phải khéo léo, tìm sự hỗ trợ của thầy cô khi cần thiết."
            },
            {
              type: "drag_match",
              prompt: "Ghép tình huống vượt khó với thái độ tích cực tương ứng.",
              pairs: [
                { left: "Gặp bài toán khó chưa giải được", right: "Kiên trì đọc kỹ đề, hỏi thầy cô hoặc bạn bè" },
                { left: "Gia đình bận rộn việc nhà", right: "Tự giác sắp xếp thời gian vừa phụ giúp vừa học bài" },
                { left: "Chưa đạt giải trong cuộc thi vẽ", right: "Rút kinh nghiệm và tiếp tục rèn luyện" },
                { left: "Nói lắp khi thuyết trình", right: "Tập luyện trước gương và tự tin hơn mỗi ngày" }
              ],
              explain: "Người biết vượt khó không nản lòng trước thất bại mà coi đó là cơ hội trưởng thành."
            },
            {
              type: "word_builder",
              prompt: "Ghép các từ để tạo thành câu khuyên về sự trung thực và dũng cảm.",
              hint: "Nói sự thật dù mình có lỗi.",
              tokens: ["nhận lỗi", "Dũng cảm", "mình", "gây ra.", "khi"],
              answerOrder: ["Dũng cảm", "nhận lỗi", "khi", "mình", "gây ra."],
              joinWith: " ",
              explain: "Dũng cảm nhận lỗi khi mình gây ra và sửa sai là biểu hiện của lòng trung thực đáng quý."
            }
          ]
        },
        {
          id: "g5_dao_duc_s3",
          stageNum: 3,
          title: "Quản Lí Tiền & Môi Trường Sống",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại các khoản chi tiêu tiền lì xì hoặc tiền tiêu vặt của học sinh Lớp 5.",
              baskets: [
                { id: "a", label: "Chi tiêu hợp lí, tiết kiệm", color: "#10B981", emoji: "🐷" },
                { id: "b", label: "Chi tiêu lãng phí", color: "#EF4444", emoji: "💸" }
              ],
              items: [
                { text: "Mua sách vở cần thiết và bỏ ống heo tiết kiệm", bucket: "a" },
                { text: "Mua thật nhiều đồ chơi trùng lặp rồi bỏ xó", bucket: "b" },
                { text: "Góp quỹ ủng hộ bạn vùng khó khăn", bucket: "a" },
                { text: "Mua quà vặt không rõ nguồn gốc mỗi ngày", bucket: "b" }
              ],
              explain: "Lập kế hoạch chi tiêu giúp chúng ta phân biệt giữa cái 'cần' và cái 'muốn' nhất thời."
            },
            {
              type: "quiz_visual",
              prompt: "Việc làm nào thể hiện ý thức phòng, tránh xâm hại và bảo vệ bản thân của học sinh Lớp 5?",
              visual: { kind: "emoji_scene", emojis: "🛡️📞👨‍👩‍👧", caption: "Vòng tròn an toàn" },
              options: [
                "Giữ bí mật khi người lạ yêu cầu chụp ảnh riêng tư",
                "Nói 'Không', rời đi ngay và kể với bố mẹ, thầy cô khi thấy bất an",
                "Đi theo người lạ khi được hứa cho tiền",
                "Gửi mật khẩu tài khoản cho bạn mới quen trên mạng"
              ],
              answer: 1,
              explain: "Quy tắc an toàn là dứt khoát từ chối, rời khỏi nơi nguy hiểm và báo ngay cho người lớn tin cậy."
            },
            {
              type: "story_choice",
              prompt: "Sống có trách nhiệm với tập thể và môi trường xung quanh!",
              sceneEmoji: "🌿",
              character: "Tổ trưởng Hoa",
              story: "Sau buổi liên hoan cuối học kỳ, lớp học còn nhiều vỏ hộp sữa và giấy trang trí vương vãi dưới sàn, trong khi tiếng trống tan học đã vang lên.",
              choices: [
                {
                  text: "Rủ các bạn cùng nán lại 5 phút thu gom, phân loại rác sạch sẽ rồi mới về.",
                  correct: true,
                  outcome: "Tinh thần trách nhiệm tuyệt vời! Lớp học sạch đẹp giúp mọi người đều vui."
                },
                {
                  text: "Chạy thật nhanh về nhà để bác lao công tự dọn.",
                  correct: false,
                  outcome: "Để rác lại lớp là thiếu trách nhiệm với công việc chung."
                },
                {
                  text: "Đá rác vào gầm bàn cho khuất mắt.",
                  correct: false,
                  outcome: "Giấu rác dưới gầm bàn gây mất vệ sinh và mùi khó chịu."
                }
              ],
              explain: "Giữ gìn vệ sinh trường lớp là trách nhiệm chung của mỗi thành viên trong tập thể."
            }
          ]
        },
        {
          id: "g5_dao_duc_s4",
          stageNum: 4,
          title: "Boss: Công Dân Nhỏ Trách Nhiệm & Nhân Ái",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép phẩm chất đạo đức tốt đẹp với biểu hiện tương ứng trong cuộc sống.",
              pairs: [
                { left: "Trung thực", right: "Không chép bài bạn khi kiểm tra" },
                { left: "Nhân ái", right: "Chia sẻ đồ dùng học tập với bạn khó khăn" },
                { left: "Trách nhiệm", right: "Hoàn thành nhiệm vụ trực nhật đúng hạn" },
                { left: "Chăm chỉ", right: "Tự giác ôn bài mỗi tối không đợi nhắc" }
              ],
              explain: "Bốn phẩm chất cốt lõi: Yêu nước, Nhân ái, Chăm chỉ, Trung thực, Trách nhiệm là hành trang quý của học sinh tiểu học."
            },
            {
              type: "quiz_visual",
              prompt: "Khi thấy bạn trong lớp đạt thành tích cao hơn mình trong cuộc thi vẽ, thái độ nào đáng khen nhất?",
              visual: { kind: "emoji_scene", emojis: "🎨👏🏆", caption: "Tinh thần thể thao và học tập" },
              options: [
                "Chúc mừng bạn thật lòng và học hỏi điểm hay từ tranh của bạn",
                "Nói xấu rằng tranh của bạn không đẹp",
                "Giấu bút màu của bạn đi",
                "Không thèm nhìn mặt bạn nữa"
              ],
              answer: 0,
              explain: "Biết chia vui với thành công của người khác và nỗ lực hoàn thiện mình là phẩm chất của người bản lĩnh."
            },
            {
              type: "story_choice",
              prompt: "Giúp Rồng Con chọn lời hứa ý nghĩa nhất trước khi lên Lớp 6!",
              sceneEmoji: "🎓",
              character: "Rồng Con",
              story: "Lễ tổng kết năm học Lớp 5 sắp diễn ra. Rồng Con viết một tấm thiệp gửi bản thân trong tương lai.",
              choices: [
                {
                  text: "Luôn giữ lòng nhân ái, trung thực, ham học hỏi và biết giúp đỡ gia đình, bạn bè.",
                  correct: true,
                  outcome: "Một lời hứa tuyệt đẹp! Chúc bạn luôn vững bước trên chặng đường mới."
                },
                {
                  text: "Chỉ cần chơi điện tử cả ngày không cần học gì nữa.",
                  correct: false,
                  outcome: "Mải chơi quá sẽ quên mất thói quen tốt đã rèn luyện suốt 5 năm."
                },
                {
                  text: "Không cần giúp đỡ ai cả, chỉ lo cho riêng mình.",
                  correct: false,
                  outcome: "Sống biết sẻ chia mới mang lại niềm vui bền lâu."
                }
              ],
              explain: "Tốt nghiệp Tiểu học là cột mốc mở ra hành trình mới với nền tảng đạo đức và tri thức vững vàng."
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
      description: "Nhịp 3/4, trường độ nốt nhạc, nhạc cụ dân tộc, phối màu nóng-lạnh và tạo hình sáng tạo.",
      stages: [
        {
          id: "g5_nghe_thuat_s1",
          stageNum: 1,
          title: "Âm Nhạc: Nhịp Phách & Cao Độ Nốt Nhạc",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Quan sát khuông nhạc bên dưới và cho biết tên các nốt nhạc cơ bản trong hệ thống 7 nốt nhạc theo thứ tự đi lên từ Đồ là gì?",
              visual: { kind: "music_notes", notes: ["Đô", "Rê", "Mi", "Pha", "Son"] },
              options: [
                "Đồ - Rê - Mi - Pha - Son - La - Si",
                "Đồ - Mi - Son - Rê - La - Pha - Si",
                "La - Si - Đồ - Rê - Mi - Pha - Son",
                "Son - Pha - Mi - Rê - Đồ - Si - La"
              ],
              answer: 0,
              explain: "7 nốt nhạc cơ bản đi lên theo cao độ lần lượt là: Đồ, Rê, Mi, Pha, Son, La, Si."
            },
            {
              type: "drag_match",
              prompt: "Ghép tên hình nốt nhạc với giá trị trường độ tương ứng (theo nhịp 2/4 hoặc 4/4).",
              pairs: [
                { left: "Nốt Tròn", right: "4 phách" },
                { left: "Nốt Trắng", right: "2 phách" },
                { left: "Nốt Đen", right: "1 phách" },
                { left: "Nốt Móc đơn", right: "1/2 phách" }
              ],
              explain: "Ghi nhớ tỉ lệ trường độ giúp em đọc đúng nhịp điệu khi tập đọc nhạc."
            },
            {
              type: "quiz_visual",
              prompt: "Trong nhịp 3/4 (nhịp điệu uyển chuyển như điệu Valse), mỗi ô nhịp có mấy phách và phách nào là phách mạnh?",
              visual: { kind: "music_notes", notes: ["1 (Mạnh)", "2 (Nhẹ)", "3 (Nhẹ)"] },
              options: [
                "Có 3 phách, phách 1 mạnh, phách 2 và 3 nhẹ",
                "Có 2 phách, phách 2 mạnh",
                "Có 4 phách đều mạnh như nhau",
                "Có 1 phách duy nhất"
              ],
              answer: 0,
              explain: "Nhịp 3/4 gồm 3 phách trong một ô nhịp, mỗi phách bằng một nốt đen: Mạnh - Nhẹ - Nhẹ."
            }
          ]
        },
        {
          id: "g5_nghe_thuat_s2",
          stageNum: 2,
          title: "Mĩ Thuật: Hòa Sắc & Gam Màu Nóng - Lạnh",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Khi pha trộn hai màu cơ bản Đỏ và Vàng với tỉ lệ cân bằng, ta thu được màu thứ cấp nào?",
              visual: { kind: "color_mix", c1: "#EF4444", c2: "#FACC15", label1: "Đỏ", label2: "Vàng" },
              options: ["Màu Xanh lục", "Màu Cam", "Màu Tím", "Màu Nâu đen"],
              answer: 1,
              explain: "Đỏ + Vàng tạo ra màu Cam rực rỡ; Xanh lam + Vàng tạo Xanh lục; Đỏ + Xanh lam tạo màu Tím."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các màu sắc sau vào đúng giỏ Gam màu nóng và Gam màu lạnh.",
              baskets: [
                { id: "a", label: "Gam màu nóng (ấm áp)", color: "#EF4444", emoji: "🔥" },
                { id: "b", label: "Gam màu lạnh (mát mẻ)", color: "#0EA5E9", emoji: "🌊" }
              ],
              items: [
                { text: "Đỏ tươi, vàng cam", bucket: "a" },
                { text: "Xanh dương, xanh ngọc", bucket: "b" },
                { text: "Cam rực rỡ", bucket: "a" },
                { text: "Xanh tím than", bucket: "b" }
              ],
              explain: "Màu nóng gợi cảm giác ấm áp, sôi nổi như lửa và mặt trời; màu lạnh gợi cảm giác dịu mát như nước biển và bầu trời."
            },
            {
              type: "quiz_visual",
              prompt: "Trong tranh phong cảnh có con đường chạy về phía chân trời, vật ở gần và vật ở xa được vẽ theo quy luật xa gần như thế nào?",
              visual: { kind: "emoji_scene", emojis: "🌲🌳🛣️", caption: "Luật xa gần trong hội họa" },
              options: [
                "Vật ở gần vẽ to và rõ nét, vật ở xa vẽ nhỏ dần và mờ hơn",
                "Vật ở xa vẽ to gấp đôi vật ở gần",
                "Mọi vật đều vẽ kích thước bằng hệt nhau",
                "Chỉ vẽ nét đứt không tô màu"
              ],
              answer: 0,
              explain: "Vận dụng luật xa gần (gần to - xa nhỏ) giúp bức tranh có chiều sâu không gian chân thực."
            }
          ]
        },
        {
          id: "g5_nghe_thuat_s3",
          stageNum: 3,
          title: "Nhạc Cụ Dân Tộc & Di Sản Văn Hóa",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép tên nhạc cụ truyền thống Việt Nam với đặc điểm nổi bật của nó.",
              pairs: [
                { left: "Đàn Bầu", right: "Nhạc cụ dân tộc độc đáo chỉ có 1 dây" },
                { left: "Đàn T'rưng", right: "Làm bằng các ống nứa ghép lại ở Tây Nguyên" },
                { left: "Sáo Trúc", right: "Nhạc cụ bộ hơi thổi bằng miệng" },
                { left: "Cồng Chiêng", right: "Di sản văn hóa đặc sắc vùng Tây Nguyên" }
              ],
              explain: "Việt Nam tự hào có kho tàng nhạc cụ dân tộc phong phú mang đậm bản sắc vùng miền."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các từ để hoàn thành tên một di sản âm nhạc dân gian nổi tiếng vùng đồng bằng Bắc Bộ.",
              hint: "Hát đối đáp nam nữ mượt mà ở Bắc Ninh.",
              tokens: ["Ninh", "Họ", "Bắc", "Dân", "ca", "Quan"],
              answerOrder: ["Dân", "ca", "Quan", "Họ", "Bắc", "Ninh"],
              joinWith: " ",
              explain: "Dân ca Quan họ Bắc Ninh đã được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại."
            },
            {
              type: "story_choice",
              prompt: "Trang trí sản phẩm tái chế thật sáng tạo cho ngày hội Mĩ thuật!",
              sceneEmoji: "🎨",
              character: "Họa sĩ Nhí",
              story: "Nhóm của em được giao làm mô hình ống đựng bút tặng góc học tập từ những vỏ chai nhựa và giấy bìa cũ.",
              choices: [
                {
                  text: "Cắt gọt cẩn thận phần mép chai cho an toàn, bọc giấy màu và trang trí họa tiết hài hòa.",
                  correct: true,
                  outcome: "Tuyệt đẹp! Sản phẩm vừa hữu ích, an toàn vừa bảo vệ môi trường."
                },
                {
                  text: "Để nguyên cạnh nhựa sắc nhọn dễ xước tay.",
                  correct: false,
                  outcome: "Cạnh nhựa sắc rất nguy hiểm khi sử dụng hằng ngày."
                },
                {
                  text: "Vứt vỏ chai đi và mua một hộp nhựa mới tinh về nộp.",
                  correct: false,
                  outcome: "Như vậy chưa đúng tinh thần sáng tạo từ vật liệu tái chế."
                }
              ],
              explain: "Khi sáng tạo mĩ thuật ứng dụng, luôn chú ý công năng sử dụng, tính thẩm mĩ và độ an toàn."
            }
          ]
        },
        {
          id: "g5_nghe_thuat_s4",
          stageNum: 4,
          title: "Boss: Giai Điệu & Sắc Màu Sáng Tạo",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Để vẽ một bức tranh áp phích cổ động chủ đề 'Bảo vệ Trái Đất Xanh', yếu tố nào là quan trọng nhất?",
              visual: { kind: "emoji_scene", emojis: "🖼️🌍📢", caption: "Tranh cổ động" },
              options: [
                "Hình ảnh cô đọng nổi bật, màu sắc tương phản mạnh và khẩu hiệu ngắn gọn dễ nhớ",
                "Viết thật nhiều chữ nhỏ kín hết mặt giấy",
                "Dùng toàn màu xám nhạt cho khó nhìn",
                "Không cần vẽ hình gì cả"
              ],
              answer: 0,
              explain: "Tranh áp phích cổ động cần truyền tải thông điệp nhanh chóng qua hình ảnh ấn tượng và câu chữ súc tích."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các hoạt động vào giỏ Biểu diễn Âm nhạc và Thực hành Mĩ thuật.",
              baskets: [
                { id: "a", label: "Âm nhạc", color: "#EC4899", emoji: "🎵" },
                { id: "b", label: "Mĩ thuật", color: "#8B5CF6", emoji: "🖌️" }
              ],
              items: [
                { text: "Hát kết hợp gõ đệm theo phách", bucket: "a" },
                { text: "In họa tiết bằng lá cây và màu nước", bucket: "b" },
                { text: "Đọc bài tập đọc nhạc số 4", bucket: "a" },
                { text: "Nặn tượng con vật bằng đất sét", bucket: "b" }
              ],
              explain: "Nghệ thuật kết hợp cả âm thanh giàu cảm xúc lẫn tạo hình đa dạng sắc màu."
            },
            {
              type: "story_choice",
              prompt: "Cùng dàn nhạc Rồng Con chuẩn bị tiết mục văn nghệ chia tay mái trường!",
              sceneEmoji: "🎤",
              character: "Rồng Con",
              story: "Cả lớp chuẩn bị hát hợp ca bài 'Tạm biệt mái trường'. Một số bạn hát hơi nhanh nhịp hơn phần nhạc đệm.",
              choices: [
                {
                  text: "Lắng nghe tiếng nhạc dạo, quan sát tay chỉ huy và gõ phách nhẹ để giữ nhịp đồng đều.",
                  correct: true,
                  outcome: "Giọng hát hòa quyện và đúng nhịp tuyệt vời! Cả hội trường vỗ tay nồng nhiệt."
                },
                {
                  text: "Ai thuộc lời nhanh hơn thì cứ hát chạy trước cho xong sớm.",
                  correct: false,
                  outcome: "Hát lệch nhịp sẽ làm bài hợp ca bị lộn xộn."
                },
                {
                  text: "Hét thật to át luôn tiếng nhạc đệm.",
                  correct: false,
                  outcome: "Hát hợp ca cần sự hài hòa chứ không phải gào to."
                }
              ],
              explain: "Khi hát tập thể, lắng nghe nhạc đệm và hòa giọng theo nhịp chỉ huy là bí quyết tạo nên tiết mục hay."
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
      description: "Đội hình đội ngũ, bài tập phát triển thể lực, môn thể thao tự chọn và an toàn vận động.",
      stages: [
        {
          id: "g5_the_chat_s1",
          stageNum: 1,
          title: "Khởi Động Đúng Cách & Đội Hình Đội Ngũ",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "word_builder",
              prompt: "Sắp xếp trình tự các bước hợp lí trong một buổi tập thể dục thể thao an toàn.",
              hint: "Từ chuẩn bị cơ thể đến hồi phục.",
              tokens: ["Thả lỏng hồi sức", "Khởi động kỹ các khớp", "Tập bài vận động chính"],
              answerOrder: ["Khởi động kỹ các khớp", "Tập bài vận động chính", "Thả lỏng hồi sức"],
              joinWith: " → ",
              explain: "Khởi động làm nóng cơ khớp giúp tránh chấn thương; thả lỏng sau tập giúp nhịp tim trở về bình thường."
            },
            {
              type: "quiz_visual",
              prompt: "Khi nghe khẩu lệnh 'Nghiêm!' trong giờ Giáo dục thể chất, tư thế đúng của học sinh là gì?",
              visual: { kind: "emoji_scene", emojis: "🧍‍♂️📏👏", caption: "Tư thế đứng nghiêm chuẩn" },
              options: [
                "Hai gót chân khép sát, mũi bàn chân mở chữ V, thân thẳng, mắt nhìn thẳng",
                "Đứng nghiêng một chân và khoanh tay",
                "Ngồi xổm xuống sân tập",
                "Quay lưng lại phía người chỉ huy"
              ],
              answer: 0,
              explain: "Tư thế đứng nghiêm chuẩn giúp rèn luyện vóc dáng cân đối và tác phong kỷ luật."
            },
            {
              type: "drag_match",
              prompt: "Ghép khẩu lệnh đội hình với động tác tương ứng.",
              pairs: [
                { left: "Bên phải... Quay!", right: "Lấy gót chân phải làm trụ xoay 90 độ sang phải" },
                { left: "Bên trái... Quay!", right: "Lấy gót chân trái làm trụ xoay 90 độ sang trái" },
                { left: "Đằng sau... Quay!", right: "Lấy gót chân phải làm trụ xoay 180 độ" },
                { left: "Giải tán!", right: "Nhanh chóng rời hàng trật tự" }
              ],
              explain: "Thực hiện đúng khẩu lệnh giúp cả tập thể di chuyển đồng đều, nhanh gọn."
            }
          ]
        },
        {
          id: "g5_the_chat_s2",
          stageNum: 2,
          title: "Sức Bền, Sức Nhanh & Bật Nhảy",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Khi thực hiện động tác bật xa tại chỗ tiếp đất, tư thế nào giúp bảo vệ khớp gối an toàn nhất?",
              visual: { kind: "emoji_scene", emojis: "🤸‍♂️👟✅", caption: "Kỹ thuật tiếp đất an toàn" },
              options: [
                "Tiếp đất bằng nửa trước bàn chân rồi chùng nhẹ gối giảm chấn động",
                "Khóa cứng thẳng đơ hai đầu gối khi rơi xuống",
                "Tiếp đất bằng gót chân thật mạnh",
                "Ngã ngửa người ra phía sau"
              ],
              answer: 0,
              explain: "Chùng nhẹ gối và tiếp đất bằng mũi/nửa trước bàn chân giúp phân tán lực và bảo vệ khớp."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các bài tập vào đúng nhóm tố chất thể lực.",
              baskets: [
                { id: "a", label: "Phát triển sức nhanh & bật nhảy", color: "#14B8A6", emoji: "⚡" },
                { id: "b", label: "Phát triển sức bền & dẻo dai", color: "#3B82F6", emoji: "🏃" }
              ],
              items: [
                { text: "Chạy cự li ngắn 30m tốc độ cao", bucket: "a" },
                { text: "Chạy bền nhịp nhàng kết hợp hít thở đều", bucket: "b" },
                { text: "Nhảy dây bật nhanh liên tiếp", bucket: "a" },
                { text: "Các bài tập kéo giãn cơ thể nhẹ nhàng", bucket: "b" }
              ],
              explain: "Kết hợp cả sức nhanh, sức bền và sự dẻo dai giúp cơ thể phát triển toàn diện."
            },
            {
              type: "story_choice",
              prompt: "Giữ sức khỏe khi chạy bền ngoài trời!",
              sceneEmoji: "🏃‍♀️",
              character: "Bạn Vy",
              story: "Sau khi hoàn thành bài chạy bền 400m, Vy cảm thấy mệt và khát nước.",
              choices: [
                {
                  text: "Đi bộ thả lỏng nhẹ nhàng, hít thở sâu rồi mới uống từng ngụm nước nhỏ.",
                  correct: true,
                  outcome: "Rất chuẩn khoa học! Đi bộ thả lỏng giúp tim và hô hấp ổn định trở lại."
                },
                {
                  text: "Ngồi phịch ngay xuống đất và uống hết một chai nước đá thật lạnh.",
                  correct: false,
                  outcome: "Ngồi gập ngay khi tim đập nhanh và uống nước quá lạnh dễ gây choáng hoặc đau họng."
                },
                {
                  text: "Chạy tiếp thật nhanh thêm nữa dù đang chóng mặt.",
                  correct: false,
                  outcome: "Khi chóng mặt cần giảm tốc độ và báo ngay cho thầy cô."
                }
              ],
              explain: "Sau vận động mạnh, không ngồi xuống đột ngột mà phải đi lại thả lỏng và bổ sung nước từ từ."
            }
          ]
        },
        {
          id: "g5_the_chat_s3",
          stageNum: 3,
          title: "Thể Thao Tự Chọn & An Toàn Nước",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Kỹ năng phòng chống đuối nước quan trọng hàng đầu đối với học sinh tiểu học là gì?",
              visual: { kind: "emoji_scene", emojis: "🏊‍♂️🛟🚫", caption: "An toàn dưới nước" },
              options: [
                "Chỉ bơi ở bể bơi an toàn có người lớn giám sát và mặc áo phao khi đi thuyền",
                "Rủ bạn ra sông sâu tập bơi một mình",
                "Đùa nghịch dìm đầu bạn xuống nước cho vui",
                "Nhảy thẳng xuống ao hồ khi chưa biết độ sâu"
              ],
              answer: 0,
              explain: "Tuyệt đối không tự ý xuống sông, hồ, suối sâu và luôn tuân thủ mặc áo phao khi tham gia giao thông đường thủy."
            },
            {
              type: "story_choice",
              prompt: "Xử lí tình huống thông minh khi thấy bạn bị ngã xuống ao sâu!",
              sceneEmoji: "🛟",
              character: "Hùng",
              story: "Hùng đi qua bờ hồ cùng mấy bạn nhỏ thì thấy một em bé trượt chân ngã xuống nước gần bờ. Hùng mới tập bơi chưa vững.",
              choices: [
                {
                  text: "Hô hoán thật to gọi người lớn đến cứu, đồng thời tìm sào dài hoặc phao ném ra cho em bé bám vào.",
                  correct: true,
                  outcome: "Hành động dũng cảm và thông minh nhất! Cứu gián tiếp và gọi người lớn giúp bảo toàn tính mạng cả hai."
                },
                {
                  text: "Nhảy ùm xuống nước ngay lập tức dù không biết bơi giỏi.",
                  correct: false,
                  outcome: "Rất nguy hiểm! Người chưa bơi thành thạo nhảy xuống dễ gặp nạn cùng lúc."
                },
                {
                  text: "Đứng im nhìn không nói với ai.",
                  correct: false,
                  outcome: "Không gọi cứu giúp sẽ làm lỡ thời gian vàng cứu em bé."
                }
              ],
              explain: "Nguyên tắc cứu đuối cho trẻ em là 'Gọi to tìm người lớn - Ném vật nổi hoặc đưa sào dài', không tự ý nhảy xuống nước sâu."
            },
            {
              type: "drag_match",
              prompt: "Ghép môn thể thao quen thuộc với dụng cụ tập luyện tương ứng.",
              pairs: [
                { left: "Cầu lông", right: "Vợt và quả cầu" },
                { left: "Bóng đá", right: "Bóng tròn và giày thể thao" },
                { left: "Bóng rổ", right: "Bóng và bảng rổ" },
                { left: "Bơi lội", right: "Kính bơi và mũ bơi" }
              ],
              explain: "Chuẩn bị đúng trang phục và dụng cụ giúp việc tập luyện đạt hiệu quả cao và an toàn."
            }
          ]
        },
        {
          id: "g5_the_chat_s4",
          stageNum: 4,
          title: "Boss: Tinh Thần Đồng Đội & Dinh Dưỡng Thể Thao",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "sort_baskets",
              prompt: "Phân loại các hành vi trong trò chơi vận động đồng đội.",
              baskets: [
                { id: "a", label: "Tinh thần Fair-Play (Đẹp)", color: "#14B8A6", emoji: "🤝" },
                { id: "b", label: "Cần loại bỏ", color: "#EF4444", emoji: "🟨" }
              ],
              items: [
                { text: "Bắt tay chúc mừng đội thắng", bucket: "a" },
                { text: "Cố tình đẩy ngã đối thủ khi trọng tài không thấy", bucket: "b" },
                { text: "Động viên bạn khi bạn chuyền hỏng", bucket: "a" },
                { text: "Cãi cọ, đổ lỗi cho đồng đội", bucket: "b" }
              ],
              explain: "Thể thao chân chính đề cao sự trung thực, đoàn kết và tôn trọng đối thủ."
            },
            {
              type: "quick_math_play",
              prompt: "Mỗi ngày bạn Minh dành 30 phút buổi sáng và 30 phút buổi chiều để vận động thể thao. Trong 1 tuần (7 ngày), tổng thời gian Minh vận động là bao nhiêu phút?",
              expression: "(30 + 30) × 7 = ?",
              unit: "phút",
              answer: "420",
              explain: "Mỗi ngày vận động 60 phút, trong 7 ngày là 60 × 7 = 420 phút rất tốt cho sức khỏe!"
            },
            {
              type: "quiz_visual",
              prompt: "Thời điểm nào KHÔNG nên tập thể dục vận động mạnh ngay lập tức?",
              visual: { kind: "clock", hour: 12, minute: 30 },
              options: [
                "Ngay sau khi vừa ăn cơm quá no",
                "Vào buổi sáng sớm thoáng mát",
                "Vào buổi chiều sau giờ tan học",
                "Khi đã khởi động kỹ càng"
              ],
              answer: 0,
              explain: "Sau khi ăn no cần nghỉ ngơi ít nhất 30–60 phút để dạ dày tiêu hóa thức ăn trước khi vận động mạnh."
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
      description: "Khám phá bản thân, lập kế hoạch cá nhân, gắn kết gia đình - cộng đồng và chuẩn bị chuyển cấp.",
      stages: [
        {
          id: "g5_hdtn_s1",
          stageNum: 1,
          title: "Nhận Diện Bản Thân & Tự Chủ Cảm Xúc",
          semester: "Học kỳ I",
          isBoss: false,
          rewardStars: 30,
          questions: [
            {
              type: "story_choice",
              prompt: "Kiểm soát cơn tức giận cùng Rồng Con!",
              sceneEmoji: "😤",
              character: "Rồng Con",
              story: "Em trai vô tình làm đổ cốc nước lên bức tranh Rồng Con mất công vẽ suốt buổi chiều. Rồng Con cảm thấy rất bực bội.",
              choices: [
                {
                  text: "Hít thở sâu đếm từ 1 đến 5 để bình tĩnh, rồi cùng em lau dọn bàn và nhắc em cẩn thận hơn.",
                  correct: true,
                  outcome: "Bản lĩnh tuyệt vời! Làm chủ cảm xúc giúp tránh làm tổn thương người thân."
                },
                {
                  text: "Quát mắng và xé nát đồ chơi của em cho bõ tức.",
                  correct: false,
                  outcome: "Nóng giận làm mọi chuyện tệ hơn và khiến cả hai anh em buồn."
                },
                {
                  text: "Khóc lóc suốt buổi tối không nói chuyện với ai.",
                  correct: false,
                  outcome: "Buồn bực kéo dài không giúp bức tranh khô lại được."
                }
              ],
              explain: "Hít thở sâu và tạm dừng vài giây trước khi phản ứng là bí quyết quản lí cảm xúc hiệu quả."
            },
            {
              type: "drag_match",
              prompt: "Ghép điểm mạnh cá nhân với hoạt động câu lạc bộ phù hợp ở trường.",
              pairs: [
                { left: "Thích vẽ tranh và phối màu", right: "Câu lạc bộ Mĩ thuật" },
                { left: "Nói năng lưu loát, tự tin", right: "Câu lạc bộ MC / Hùng biện" },
                { left: "Thích lắp ghép và viết kịch bản game", right: "Câu lạc bộ Tin học - Robotics" },
                { left: "Yêu cây xanh và chăm sóc động vật", right: "Câu lạc bộ Em yêu thiên nhiên" }
              ],
              explain: "Hiểu điểm mạnh và sở thích giúp em chọn đúng hoạt động để phát huy tài năng."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các thói quen học tập hằng ngày của học sinh Lớp 5.",
              baskets: [
                { id: "a", label: "Thói quen tự lập tích cực", color: "#8B5CF6", emoji: "📅" },
                { id: "b", label: "Thói quen cần thay đổi", color: "#F97316", emoji: "⏳" }
              ],
              items: [
                { text: "Lập thời gian biểu học và nghỉ ngơi rõ ràng", bucket: "a" },
                { text: "Để dồn bài tập cuối tuần mới làm một lượt", bucket: "b" },
                { text: "Tự soạn sách vở từ tối hôm trước", bucket: "a" },
                { text: "Vừa học vừa xem ti vi hoặc chơi game", bucket: "b" }
              ],
              explain: "Tự lập và tập trung giúp hoàn thành việc học nhanh hơn, có thêm thời gian vui chơi."
            }
          ]
        },
        {
          id: "g5_hdtn_s2",
          stageNum: 2,
          title: "Kết Nối Gia Đình & Tiêu Dùng Thông Minh",
          semester: "Giữa năm",
          isBoss: false,
          rewardStars: 35,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Khi đi siêu thị mua một hộp sữa tươi cùng bố mẹ, điều đầu tiên em nên kiểm tra trên bao bì là gì?",
              visual: { kind: "emoji_scene", emojis: "🥛🛒🔍", caption: "Kiểm tra nhãn sản phẩm" },
              options: [
                "Hạn sử dụng, ngày sản xuất và nguồn gốc nhãn mác rõ ràng",
                "Chỉ nhìn xem vỏ hộp có màu hồng hay không",
                "Chọn hộp bị móp méo, rách vỏ",
                "Không cần nhìn gì hết"
              ],
              answer: 0,
              explain: "Người tiêu dùng thông minh luôn xem hạn sử dụng và tình trạng nguyên vẹn của bao bì thực phẩm."
            },
            {
              type: "word_builder",
              prompt: "Ghép 4 việc làm tạo nên bữa cơm gia đình ấm áp cuối tuần.",
              hint: "Từ khâu chuẩn bị đến khi ăn xong.",
              tokens: ["Rửa rau, phụ nấu ăn", "Dọn bát đũa mời cả nhà", "Thu dọn, rửa bát đĩa", "Cùng trò chuyện vui vẻ"],
              answerOrder: ["Rửa rau, phụ nấu ăn", "Dọn bát đũa mời cả nhà", "Cùng trò chuyện vui vẻ", "Thu dọn, rửa bát đĩa"],
              joinWith: " → ",
              explain: "Cùng chia sẻ việc nhà với bố mẹ là cách gắn kết tình cảm gia đình thiết thực nhất."
            },
            {
              type: "story_choice",
              prompt: "Giải quyết bất đồng ý kiến khi làm việc nhóm ở lớp!",
              sceneEmoji: "💡",
              character: "Nhóm Hoa Hướng Dương",
              story: "Nhóm 4 bạn chuẩn bị làm báo tường 20/11. Hai bạn thích vẽ phong cảnh, hai bạn khác thích trang trí chủ đề hoa phượng.",
              choices: [
                {
                  text: "Cùng lắng nghe ý kiến, thống nhất kết hợp nền phong cảnh trường học điểm thêm hoa phượng rực rỡ.",
                  correct: true,
                  outcome: "Ý tưởng kết hợp quá sáng tạo! Cả nhóm đều hài lòng và hào hứng bắt tay làm."
                },
                {
                  text: "Ai nói to hơn thì làm theo ý người đó.",
                  correct: false,
                  outcome: "Tranh cãi lớn tiếng sẽ làm mất đoàn kết nhóm."
                },
                {
                  text: "Chia đôi tờ báo làm hai phần hoàn toàn không liên quan nhau.",
                  correct: false,
                  outcome: "Tờ báo sẽ thiếu sự hài hòa về bố cục."
                }
              ],
              explain: "Hợp tác nhóm cần sự lắng nghe, tôn trọng và tìm điểm chung hài hòa."
            }
          ]
        },
        {
          id: "g5_hdtn_s3",
          stageNum: 3,
          title: "Trách Nhiệm Cộng Đồng & Hướng Nghiệp Sớm",
          semester: "Học kỳ II",
          isBoss: false,
          rewardStars: 40,
          questions: [
            {
              type: "drag_match",
              prompt: "Ghép các nghề nghiệp quen thuộc trong cộng đồng với đóng góp của nghề đó cho xã hội.",
              pairs: [
                { left: "Cô chú công nhân vệ sinh", right: "Giữ phố phường xanh, sạch, đẹp" },
                { left: "Bác sĩ và y tá", right: "Khám chữa bệnh, bảo vệ sức khỏe nhân dân" },
                { left: "Kỹ sư nông nghiệp", right: "Nghiên cứu giống cây trồng năng suất cao" },
                { left: "Lập trình viên", right: "Tạo ra phần mềm học tập, ứng dụng hữu ích" }
              ],
              explain: "Mọi nghề nghiệp lao động chân chính đều đáng quý và đóng góp cho cộng đồng."
            },
            {
              type: "quiz_visual",
              prompt: "Hoạt động thiện nguyện nào phù hợp nhất với khả năng của học sinh Lớp 5?",
              visual: { kind: "emoji_scene", emojis: "📚🧸❤️", caption: "Chia sẻ yêu thương" },
              options: [
                "Quyên góp sách truyện cũ, quần áo sạch tặng bạn nhỏ vùng khó khăn",
                "Tự ý đi xa hàng trăm cây số một mình không báo gia đình",
                "Lấy tiền của bố mẹ mà không xin phép",
                "Chỉ hứa suông rồi quên mất"
              ],
              answer: 0,
              explain: "Quyên góp sách vở, đồ dùng học tập sạch đẹp qua phong trào nhà trường là hoạt động thiện nguyện rất ý nghĩa."
            },
            {
              type: "sort_baskets",
              prompt: "Phân loại các hành động giữ gìn cảnh quan khu dân cư.",
              baskets: [
                { id: "a", label: "Xây dựng cộng đồng văn minh", color: "#10B981", emoji: "🏡" },
                { id: "b", label: "Ảnh hưởng xấu đến cộng đồng", color: "#EF4444", emoji: "🚫" }
              ],
              items: [
                { text: "Chăm sóc bồn hoa trước ngõ cùng hàng xóm", bucket: "a" },
                { text: "Vẽ bậy lên tường nhà văn hóa", bucket: "b" },
                { text: "Giữ trật tự không mở nhạc quá to vào giờ nghỉ trưa", bucket: "a" },
                { text: "Thả rông vật nuôi làm mất vệ sinh đường chung", bucket: "b" }
              ],
              explain: "Mỗi công dân nhỏ biết giữ trật tự và vệ sinh chung sẽ làm khu phố trở nên đáng sống hơn."
            }
          ]
        },
        {
          id: "g5_hdtn_s4",
          stageNum: 4,
          title: "Boss: Sẵn Sàng Bước Vào Lớp 6!",
          semester: "Tổng kết năm học",
          isBoss: true,
          rewardStars: 60,
          questions: [
            {
              type: "quiz_visual",
              prompt: "Khi chuyển từ bậc Tiểu học lên Trung học cơ sở (Lớp 6), điểm khác biệt lớn nhất về học tập mà em cần chuẩn bị tâm thế là gì?",
              visual: { kind: "emoji_scene", emojis: "🏫📘🧭", caption: "Hành trang vào Lớp 6" },
              options: [
                "Học nhiều môn tách riêng với nhiều thầy cô bộ môn hơn, cần tính tự giác cao",
                "Không cần làm bài tập ở nhà nữa",
                "Chỉ học đúng 1 môn duy nhất suốt cả tuần",
                "Không cần mang sách vở đến trường"
              ],
              answer: 0,
              explain: "Ở Lớp 6, mỗi môn học có thầy cô riêng và thời khóa biểu thay đổi linh hoạt, đòi hỏi em tự quản lí sách vở và thời gian tốt hơn."
            },
            {
              type: "word_builder",
              prompt: "Sắp xếp các từ thành câu khẩu hiệu tuyệt đẹp cho học sinh Lớp 5 tự tin chuyển cấp.",
              hint: "Tự tin, chủ động và tỏa sáng.",
              tokens: ["Tự tin", "tỏa sáng", "Vững bước", "tri thức,", "Lớp 6!"],
              answerOrder: ["Tự tin", "tri thức,", "Vững bước", "tỏa sáng", "Lớp 6!"],
              joinWith: " ",
              explain: "Chuẩn bị tâm thế vui vẻ, tự tin sẽ giúp em nhanh chóng hòa nhập môi trường mới ở trường THCS."
            },
            {
              type: "story_choice",
              prompt: "Lời khuyên cuối cùng từ Rồng Con dành cho tân học sinh Lớp 6!",
              sceneEmoji: "🐉",
              character: "Rồng Con",
              story: "Ngày khai giảng trường mới sắp tới, bạn hơi hồi hộp vì chưa quen nhiều bạn mới.",
              choices: [
                {
                  text: "Mỉm cười thân thiện, chủ động làm quen bạn bên cạnh và ghi chép rõ thời khóa biểu tuần đầu.",
                  correct: true,
                  outcome: "Tuyệt vời! Chúc mừng em đã hoàn thành xuất sắc Đảo Chinh Phục — Lớp 5!"
                },
                {
                  text: "Ngồi im thu mình một góc không nói chuyện với bất kì ai.",
                  correct: false,
                  outcome: "Mở lòng chào hỏi sẽ giúp em có thêm nhiều người bạn mới tuyệt vời."
                },
                {
                  text: "Quên hết các kỹ năng tốt đã học ở tiểu học.",
                  correct: false,
                  outcome: "Nền tảng tiểu học chính là đôi cánh giúp em bay cao ở bậc học mới."
                }
              ],
              explain: "Chúc mừng em đã hoàn tất hành trình Tiểu học! Hãy luôn giữ tinh thần ham học hỏi và trái tim nhân ái nhé."
            }
          ]
        }
      ]
    }
  ]
};
