window.DAO_DATA = window.DAO_DATA || {};
window.DAO_DATA.grades = window.DAO_DATA.grades || {};

window.DAO_DATA.lifeSkills = [
  {
    id: "giao_thong",
    name: "An Toàn Giao Thông",
    icon: "lifeskills",
    color: "#F59E0B",
    emoji: "🚦",
    description: "Quy tắc đi bộ, sang đường, đội mũ bảo hiểm, đi xe đạp và nhận biết biển báo giao thông.",
    levels: [
      {
        grade: 1,
        id: "kns_giao_thong_g1",
        title: "Bé Đi Bộ & Đèn Tín Hiệu",
        rewardStars: 40,
        questions: [
          {
            type: "quiz_visual",
            prompt: "Khi đến ngã tư có đèn tín hiệu dành cho người đi bộ, màu đèn nào báo hiệu bé được phép qua đường?",
            visual: { kind: "emoji_scene", emojis: "🚦🚶‍♂️🟢", caption: "Đèn tín hiệu giao thông" },
            options: ["Đèn đỏ", "Đèn xanh", "Đèn vàng nhấp nháy", "Khi đèn đang tắt"],
            answer: 1,
            explain: "Đèn xanh bật sáng (hình người màu xanh) báo hiệu an toàn để qua đường khi xe đã dừng hẳn."
          },
          {
            type: "story_choice",
            prompt: "Chọn cách đi bộ đúng khi đường có vỉa hè!",
            sceneEmoji: "🛣️",
            character: "Bé Bi",
            story: "Trên đường đi học cùng mẹ, Bé Bi thấy nhiều xe máy chạy dưới lòng đường và có vỉa hè rộng bên cạnh.",
            choices: [
              {
                text: "Đi gọn gàng trên vỉa hè và nắm tay mẹ khi chuẩn bị sang đường.",
                correct: true,
                outcome: "Tuyệt vời! Vỉa hè là phần đường an toàn dành riêng cho người đi bộ."
              },
              {
                text: "Chạy nhảy tung tăng dưới lòng đường cho rộng.",
                correct: false,
                outcome: "Chạy dưới lòng đường rất nguy hiểm vì xe cộ đi lại đông đúc."
              },
              {
                text: "Đuổi bắt nhau sát mép đường xe chạy.",
                correct: false,
                outcome: "Nô đùa sát lòng đường dễ bị vấp ngã ra trước đầu xe."
              }
            ],
            explain: "Người đi bộ phải đi trên vỉa hè; nếu đường không có vỉa hè thì đi sát mép đường bên phải."
          },
          {
            type: "sort_baskets",
            prompt: "Phân loại hành động khi đi bộ tham gia giao thông.",
            baskets: [
              { id: "a", label: "An toàn, đúng luật", color: "#10B981", emoji: "✅" },
              { id: "b", label: "Nguy hiểm, cần tránh", color: "#EF4444", emoji: "⚠️" }
            ],
            items: [
              { text: "Qua đường trên vạch kẻ trắng dành cho người đi bộ", bucket: "a" },
              { text: "Vừa qua đường vừa chơi đồ chơi không nhìn xe", bucket: "b" },
              { text: "Quan sát trái - phải - trái trước khi bước qua đường", bucket: "a" },
              { text: "Bất ngờ chạy băng ngang qua đường", bucket: "b" }
            ],
            explain: "Luôn đi qua vạch kẻ đường, không chạy bất ngờ và quan sát kỹ hai bên."
          }
        ]
      },
      {
        grade: 2,
        id: "kns_giao_thong_g2",
        title: "Đội Mũ Bảo Hiểm & Ngồi Sau Xe Máy",
        rewardStars: 40,
        questions: [
          {
            type: "word_builder",
            prompt: "Sắp xếp các bước đội mũ bảo hiểm đúng quy chuẩn khi ngồi xe máy.",
            hint: "Đặt mũ, chỉnh quai và cài khóa.",
            tokens: ["Cài chặt khóa dưới cằm", "Kiểm tra khe hở vừa 2 ngón tay", "Đặt mũ ngay ngắn lên đầu"],
            answerOrder: ["Đặt mũ ngay ngắn lên đầu", "Cài chặt khóa dưới cằm", "Kiểm tra khe hở vừa 2 ngón tay"],
            joinWith: " → ",
            explain: "Đội mũ không cài quai hoặc cài quá lỏng sẽ dễ bị văng mũ khi gặp sự cố."
          },
          {
            type: "story_choice",
            prompt: "Cách ngồi sau xe máy an toàn cùng bố mẹ!",
            sceneEmoji: "🛵",
            character: "Sóc Nâu",
            story: "Bố chở Sóc Nâu đi học bằng xe máy. Sóc Nâu đã đội mũ bảo hiểm vừa vặn và cài quai chắc chắn.",
            choices: [
              {
                text: "Ngồi ngay ngắn phía sau, hai tay ôm nhẹ eo bố và đặt chân đúng chỗ để chân.",
                correct: true,
                outcome: "Chuẩn an toàn! Tư thế này giúp giữ thăng bằng tốt suốt chặng đường."
              },
              {
                text: "Đứng hẳn lên yên xe để ngắm phố phường cho cao.",
                correct: false,
                outcome: "Đứng trên yên xe cực kỳ nguy hiểm, dễ ngã khi xe phanh hoặc rẽ."
              },
              {
                text: "Ngồi quay lưng lại và thả lỏng cả hai tay.",
                correct: false,
                outcome: "Không bám chắc sẽ rất dễ bị rơi khỏi xe khi xe tăng tốc."
              }
            ],
            explain: "Trẻ em từ 6 tuổi trở lên bắt buộc phải đội mũ bảo hiểm khi ngồi trên xe mô tô, xe gắn máy."
          },
          {
            type: "quiz_visual",
            prompt: "Khi xe ô tô hoặc xe buýt dừng lại ở cổng trường, bé nên lên xuống xe ở cửa phía nào?",
            visual: { kind: "emoji_scene", emojis: "🚌🏫🧒", caption: "Lên xuống xe buýt an toàn" },
            options: [
              "Cửa phía sát lề đường bên phải khi xe đã dừng hẳn",
              "Nhảy xuống khi xe vẫn đang lăn bánh chậm",
              "Mở cửa phía lòng đường có nhiều xe máy đang chạy",
              "Chạy ngay qua đầu xe buýt vừa đỗ"
            ],
            answer: 0,
            explain: "Chỉ xuống xe khi xe dừng hẳn ở phía lề đường an toàn và tránh đi ngay sát đầu hoặc đuôi xe lớn (điểm mù)."
          },
          {
            type: "drag_match",
            prompt: "Nối mỗi phương tiện giao thông với quy tắc an toàn phù hợp khi bé ngồi trên xe:",
            pairs: [
              {
                left: "Xe máy cùng bố mẹ",
                right: "Đội mũ bảo hiểm cài quai chắc chắn và ôm nhẹ eo người lái"
              },
              {
                left: "Xe ô tô gia đình",
                right: "Ngồi ghế sau và thắt dây an toàn suốt chuyến đi"
              },
              {
                left: "Xe buýt trường học",
                right: "Ngồi yên trên ghế, không thò đầu hay tay ra cửa sổ"
              },
              {
                left: "Thuyền, phà qua sông",
                right: "Mặc áo phao vừa vặn trước khi tàu rời bến"
              }
            ],
            explain: "Mỗi phương tiện đều có quy tắc an toàn riêng giúp bảo vệ bé suốt mọi hành trình."
          }
        ]
      },
      {
        grade: 3,
        id: "kns_giao_thong_g3",
        title: "Biển Báo Giao Thông Quen Thuộc",
        rewardStars: 40,
        questions: [
          {
            type: "sort_baskets",
            prompt: "Phân loại nhóm biển báo giao thông đường bộ theo hình dạng và màu sắc cơ bản.",
            baskets: [
              { id: "a", label: "Biển báo Cấm (Hình tròn, viền đỏ)", color: "#EF4444", emoji: "⛔" },
              { id: "b", label: "Biển báo Nguy hiểm (Tam giác, viền đỏ nền vàng)", color: "#F59E0B", emoji: "⚠️" }
            ],
            items: [
              { text: "Cấm đi ngược chiều", bucket: "a" },
              { text: "Cảnh báo có trẻ em qua đường gần trường học", bucket: "b" },
              { text: "Cấm rẽ trái", bucket: "a" },
              { text: "Đường giao nhau nguy hiểm", bucket: "b" }
            ],
            explain: "Biển báo cấm thường hình tròn viền đỏ; biển báo nguy hiểm hình tam giác đều viền đỏ nền vàng."
          },
          {
            type: "quiz_visual",
            prompt: "Biển báo hình tròn nền xanh lam, bên trong có hình vẽ màu trắng (ví dụ đường dành cho người đi bộ hoặc xe đạp) thuộc nhóm biển nào?",
            visual: { kind: "shapes", shape: "circle", color: "#2563EB", label: "Hình tròn nền xanh lam" },
            options: [
              "Biển hiệu lệnh (bắt buộc phải thi hành)",
              "Biển báo cấm tuyệt đối",
              "Biển quảng cáo cửa hàng",
              "Biển báo đường sắt"
            ],
            answer: 0,
            explain: "Biển hiệu lệnh có hình tròn nền xanh lam, hình vẽ màu trắng để báo các điều người đi đường phải chấp hành."
          },
          {
            type: "story_choice",
            prompt: "Ứng xử khi đi qua đường ngang giao cắt với đường sắt!",
            sceneEmoji: "🚂",
            character: "Cáo Cam",
            story: "Chuông cảnh báo ở chỗ giao nhau với đường sắt đang reo vang và thanh chắn barie bắt đầu hạ xuống.",
            choices: [
              {
                text: "Dừng lại ngay trước vạch dừng an toàn và chờ tàu hỏa đi qua, thanh chắn mở hoàn toàn.",
                correct: true,
                outcome: "An toàn tuyệt đối! Tàu hỏa chạy rất nhanh và không thể phanh gấp như xe nhỏ."
              },
              {
                text: "Cúi người chui qua thanh chắn để chạy nhanh sang bên kia.",
                correct: false,
                outcome: "Hành động cực kỳ nguy hiểm đến tính mạng!"
              },
              {
                text: "Đứng sát ngay đường ray để quay phim tàu chạy.",
                correct: false,
                outcome: "Sức gió và khoảng hở của tàu có thể cuốn ngã người đứng quá gần."
              }
            ],
            explain: "Khi đèn đỏ bật, chuông reo hoặc barie hạ tại đường ngang đường sắt, mọi phương tiện và người đi bộ phải dừng ngay."
          }
        ]
      },
      {
        grade: 4,
        id: "kns_giao_thong_g4",
        title: "Đi Xe Đạp An Toàn Trên Đường",
        rewardStars: 40,
        questions: [
          {
            type: "sort_baskets",
            prompt: "Phân loại các hành vi khi điều khiển xe đạp đến trường.",
            baskets: [
              { id: "a", label: "Đi xe đạp an toàn", color: "#10B981", emoji: "🚲" },
              { id: "b", label: "Vi phạm an toàn giao thông", color: "#EF4444", emoji: "🚫" }
            ],
            items: [
              { text: "Đi bên phải theo chiều đi của mình, đúng làn đường", bucket: "a" },
              { text: "Đi hàng ba, hàng tư dàn ngang nói chuyện", bucket: "b" },
              { text: "Ra tín hiệu xin đường và quan sát trước khi rẽ", bucket: "a" },
              { text: "Buông cả hai tay hoặc kéo đẩy xe khác", bucket: "b" }
            ],
            explain: "Đi xe đạp chỉ được đi một hàng dọc sát lề phải hoặc làn xe thô sơ, không dàn hàng ngang hay buông tay."
          },
          {
            type: "quiz_visual",
            prompt: "Trước khi đạp xe ra đường, bộ phận nào trên xe đạp cần được kiểm tra đầu tiên để bảo đảm an toàn?",
            visual: { kind: "emoji_scene", emojis: "🚲🔧🛞", caption: "Kiểm tra xe đạp" },
            options: [
              "Phanh xe (thắng), lốp xe, chuông và đèn phản quang",
              "Màu sơn trang trí của giỏ xe",
              "Miếng dán hình hoạt hình trên khung xe",
              "Độ bóng của yên xe"
            ],
            answer: 0,
            explain: "Phanh ăn và lốp căng đúng độ giúp xe đạp xử lí kịp thời các tình huống bất ngờ."
          },
          {
            type: "story_choice",
            prompt: "Xử lí điểm mù của xe tải lớn trên đường!",
            sceneEmoji: "🚛",
            character: "Gấu Trúc",
            story: "Gấu Trúc đang đạp xe tới ngã tư thì thấy một chiếc xe tải lớn bật đèn xi-nhan rẽ phải ngay phía trước.",
            choices: [
              {
                text: "Giảm tốc độ, dừng lùi lại nhường xe tải rẽ xong hẳn rồi mới đi tiếp.",
                correct: true,
                outcome: "Rất thông minh! Bạn đã tránh được vùng điểm mù nguy hiểm bên hông xe tải."
              },
              {
                text: "Đạp xe cố lách vào khe hẹp bên phải thân xe tải để vượt lên.",
                correct: false,
                outcome: "Tài xế xe tải không thể nhìn thấy người ở sát hông xe khi rẽ phải — cực kỳ nguy hiểm!"
              },
              {
                text: "Bám tay vào thùng xe tải cho đỡ tốn sức.",
                correct: false,
                outcome: "Bám vào xe đang chạy rất dễ ngã vào gầm xe."
              }
            ],
            explain: "Không bao giờ đi sát bên hông hoặc ngay sát đầu, đuôi xe tải lớn vì tài xế có những vùng điểm mù không quan sát được."
          },
          {
            type: "word_builder",
            prompt: "Sắp xếp 3 bước an toàn trước và trong khi rẽ hướng bằng xe đạp trên đường:",
            hint: "Nhìn kỹ trước, ra tín hiệu xin đường rồi mới chuyển hướng từ từ.",
            tokens: [
              "Giơ tay xin đường rõ ràng",
              "Chậm rãi rẽ khi đã an toàn",
              "Quan sát phía trước và phía sau"
            ],
            answerOrder: [
              "Quan sát phía trước và phía sau",
              "Giơ tay xin đường rõ ràng",
              "Chậm rãi rẽ khi đã an toàn"
            ],
            joinWith: " → ",
            explain: "Không bao giờ rẽ bất ngờ cắt ngang đầu xe khác; luôn quan sát và báo hiệu bằng tay trước khi chuyển hướng."
          }
        ]
      },
      {
        grade: 5,
        id: "kns_giao_thong_g5",
        title: "Văn Hóa Giao Thông & Tham Gia Giao Thông Văn Minh",
        rewardStars: 40,
        questions: [
          {
            type: "word_builder",
            prompt: "Sắp xếp các cụm từ để hoàn thành thông điệp Văn hóa giao thông học đường.",
            hint: "An toàn là trên hết.",
            tokens: ["hạnh phúc", "của mọi nhà.", "giao thông", "An toàn", "là"],
            answerOrder: ["An toàn", "giao thông", "là", "hạnh phúc", "của mọi nhà."],
            joinWith: " ",
            explain: "Chấp hành luật giao thông không chỉ bảo vệ bản thân mà còn giữ bình yên cho cả gia đình và cộng đồng."
          },
          {
            type: "story_choice",
            prompt: "Xử lí tình huống khi tham gia giao thông đường thủy hoặc trời mưa bão!",
            sceneEmoji: "⛵",
            character: "Rồng Con",
            story: "Lớp đi tham quan vùng sông nước bằng đò. Một bạn trong nhóm nói trời nóng quá nên không muốn mặc áo phao.",
            choices: [
              {
                text: "Khuyên bạn mặc áo phao đúng quy định suốt hành trình vì an toàn tính mạng là trên hết.",
                correct: true,
                outcome: "Rất trách nhiệm! Mặc áo phao là nguyên tắc vàng khi đi thuyền, đò, phà."
              },
              {
                text: "Đồng tình với bạn và cùng cởi áo phao ra cất.",
                correct: false,
                outcome: "Không mặc áo phao trên sông nước rất nguy hiểm nếu có sóng lớn."
              },
              {
                text: "Đứng nhún nhảy trên mạn thuyền trêu bạn.",
                correct: false,
                outcome: "Đùa nghịch trên thuyền có thể làm lật thuyền."
              }
            ],
            explain: "Khi đi trên phương tiện thủy, mọi hành khách bắt buộc mặc áo phao và ngồi ổn định vị trí."
          },
          {
            type: "quiz_visual",
            prompt: "Hành động nào thể hiện nét đẹp văn hóa giao thông khi đi xe buýt công cộng?",
            visual: { kind: "emoji_scene", emojis: "🚌👵🤝", caption: "Văn minh trên xe công cộng" },
            options: [
              "Nhường ghế cho người cao tuổi, phụ nữ mang thai và nói chuyện đủ nghe",
              "Bật loa điện thoại thật to và gác chân lên ghế trước",
              "Chen lấn xô đẩy khi lên xe",
              "Xả vỏ bánh kẹo xuống sàn xe"
            ],
            answer: 0,
            explain: "Nhường ghế cho người yếu thế và giữ trật tự vệ sinh là nét đẹp văn minh nơi công cộng."
          }
        ]
      }
    ]
  },

  {
    id: "phong_tranh_nguy_hiem",
    name: "Phòng Tránh Nguy Hiểm",
    icon: "lifeskills",
    color: "#EF4444",
    emoji: "🧯",
    description: "An toàn điện, phòng cháy chữa cháy, phòng tránh tai nạn thương tích, đuối nước và lạc đường.",
    levels: [
      {
        grade: 1,
        id: "kns_phong_tranh_nguy_hiem_g1",
        title: "Cảnh Giác Vật Sắc Nhọn & Ổ Điện",
        rewardStars: 40,
        questions: [
          {
            type: "sort_baskets",
            prompt: "Phân loại các đồ vật trong nhà vào giỏ An toàn cho bé và Nguy hiểm không tự ý nghịch.",
            baskets: [
              { id: "a", label: "Đồ dùng an toàn", color: "#10B981", emoji: "🧸" },
              { id: "b", label: "Nguy hiểm, không tự nghịch", color: "#EF4444", emoji: "⚡" }
            ],
            items: [
              { text: "Gấu bông, sách tranh", bucket: "a" },
              { text: "Ổ cắm điện, dao kéo sắc", bucket: "b" },
              { text: "Bút sáp màu học tập", bucket: "a" },
              { text: "Bật lửa, bình nước sôi", bucket: "b" }
            ],
            explain: "Trẻ nhỏ tuyệt đối không chạm vào ổ điện, dao kéo sắc, lửa hay phích nước nóng."
          },
          {
            type: "story_choice",
            prompt: "Làm gì khi bị lạc bố mẹ trong siêu thị đông người?",
            sceneEmoji: "🏬",
            character: "Thỏ Bông",
            story: "Thỏ Bông mải nhìn quầy đồ chơi nên quay lại không thấy bố mẹ đâu nữa.",
            choices: [
              {
                text: "Đứng yên tại chỗ hoặc tìm cô chú nhân viên mặc đồng phục thu ngân nhờ gọi loa tìm bố mẹ.",
                correct: true,
                outcome: "Rất bình tĩnh và thông minh! Bố mẹ sẽ tìm thấy Thỏ Bông nhanh chóng."
              },
              {
                text: "Đi theo một người lạ nói rằng sẽ dẫn đi tìm mẹ ở bãi xe tối.",
                correct: false,
                outcome: "Không bao giờ đi theo người lạ ra khỏi khu vực đông người."
              },
              {
                text: "Chạy ra ngoài đường lớn tự đi bộ tìm đường về.",
                correct: false,
                outcome: "Chạy lung tung ra đường sẽ càng khó gặp lại bố mẹ và gặp nguy hiểm."
              }
            ],
            explain: "Khi bị lạc, bé cần nhớ tên, số điện thoại của bố mẹ và chỉ nhờ nhân viên bảo vệ, thu ngân hoặc chú công an."
          },
          {
            type: "quiz_visual",
            prompt: "Nếu thấy một lọ nước có màu sắc đẹp nhưng không có nhãn dán hoặc đặt trong tủ hóa chất tẩy rửa, bé phải làm gì?",
            visual: { kind: "emoji_scene", emojis: "🧴🚫🧒", caption: "An toàn hóa chất" },
            options: [
              "Không uống, không ngửi thử và báo ngay cho người lớn",
              "Mở nắp uống thử một ngụm xem có ngọt không",
              "Rủ em nhỏ uống cùng",
              "Đổ ra cốc uống nước"
            ],
            answer: 0,
            explain: "Tuyệt đối không nếm hay uống bất cứ dung dịch lạ nào không rõ nguồn gốc để tránh ngộ độc."
          },
          {
            type: "drag_match",
            prompt: "Nối các mối nguy hiểm có thể gặp trong nhà với cách phòng tránh an toàn cho bé Lớp 1:",
            pairs: [
              {
                left: "Ấm nước vừa đun sôi",
                right: "Không lại gần chạm tay, tránh bị bỏng nóng"
              },
              {
                left: "Ban công hoặc cửa sổ cao",
                right: "Không kê ghế leo trèo, không thò người ra ngoài"
              },
              {
                left: "Ổ cắm điện ở tường",
                right: "Không dùng ngón tay hay que sắt chọc vào lỗ cắm"
              },
              {
                left: "Sàn nhà tắm có nước xà phòng",
                right: "Đi chậm từng bước nhỏ, mang dép chống trượt"
              }
            ],
            explain: "Nhận biết sớm các nguy cơ trong nhà giúp bé tự bảo vệ mình an toàn mỗi ngày."
          }
        ]
      },
      {
        grade: 2,
        id: "kns_phong_tranh_nguy_hiem_g2",
        title: "Quy Tắc Bàn Tay & Từ Chối Người Lạ",
        rewardStars: 40,
        questions: [
          {
            type: "story_choice",
            prompt: "Ứng xử khi người lạ đến cổng trường đón không đúng lịch hẹn!",
            sceneEmoji: "🏫",
            character: "Sóc Nâu",
            story: "Tan học, một người lạ mặt tiến tới nói: 'Mẹ cháu nhờ chú đón cháu về hộ vì mẹ bận đột xuất, lên xe nhanh đi!'",
            choices: [
              {
                text: "Từ chối dứt khoát, lùi vào sân trường nhờ cô giáo hoặc chú bảo vệ gọi điện xác nhận với mẹ.",
                correct: true,
                outcome: "Tuyệt vời! Luôn ở trong khu vực an toàn của trường và nhờ thầy cô xác minh."
              },
              {
                text: "Tin lời ngay và leo lên xe đi theo người lạ.",
                correct: false,
                outcome: "Không bao giờ lên xe đi cùng người lạ khi bố mẹ chưa dặn trước."
              },
              {
                text: "Ra ngoài cổng đứng nói chuyện riêng với người đó.",
                correct: false,
                outcome: "Nên giữ khoảng cách và quay vào gặp thầy cô ngay."
              }
            ],
            explain: "Chỉ đi về với người thân đã được bố mẹ thống nhất từ trước; nếu có người lạ nhận đón hộ, phải nhờ thầy cô kiểm chứng."
          },
          {
            type: "word_builder",
            prompt: "Sắp xếp 3 bước tự bảo vệ khi gặp người có hành vi khiến em khó chịu hoặc không an toàn.",
            hint: "Hành động dứt khoát: Nói - Đi - Kể.",
            tokens: ["Bỏ đi nhanh tới nơi đông người", "Kể ngay cho bố mẹ, thầy cô", "Nói KHÔNG thật to"],
            answerOrder: ["Nói KHÔNG thật to", "Bỏ đi nhanh tới nơi đông người", "Kể ngay cho bố mẹ, thầy cô"],
            joinWith: " → ",
            explain: "Quy tắc 3 bước bảo vệ bản thân: Nói Không - Rời Đi Ngay - Kể Cho Người Lớn Tin Cậy."
          },
          {
            type: "quiz_visual",
            prompt: "Khi ở nhà một mình, có người lạ gõ cửa nói cần vào kiểm tra đường ống nước nhưng bố mẹ không dặn trước, bé nên làm gì?",
            visual: { kind: "emoji_scene", emojis: "🚪🔒📞", caption: "Khi ở nhà một mình" },
            options: [
              "Không mở cửa, khóa chốt an toàn và gọi điện hỏi bố mẹ",
              "Mở cửa mời người lạ vào phòng khách ngồi đợi",
              "Nói cho người lạ biết nhà không có người lớn",
              "Chạy trốn mà không khóa cửa"
            ],
            answer: 0,
            explain: "Khi ở nhà một mình, không mở cửa cho bất kỳ người lạ nào và không tiết lộ rằng chỉ có mình ở nhà."
          }
        ]
      },
      {
        grade: 3,
        id: "kns_phong_tranh_nguy_hiem_g3",
        title: "Phòng Cháy Chữa Cháy & Số Khẩn Cấp",
        rewardStars: 40,
        questions: [
          {
            type: "quiz_visual",
            prompt: "Số điện thoại khẩn cấp gọi Cảnh sát Phòng cháy chữa cháy và Cứu nạn cứu hộ tại Việt Nam là số nào?",
            visual: { kind: "emoji_scene", emojis: "🚒🔥📞", caption: "Số khẩn cấp Việt Nam" },
            options: ["113", "114", "115", "111"],
            answer: 1,
            explain: "Ghi nhớ: 113 (Công an), 114 (Cứu hỏa - Cứu nạn), 115 (Cấp cứu y tế), 111 (Tổng đài bảo vệ trẻ em)."
          },
          {
            type: "story_choice",
            prompt: "Thoát hiểm an toàn khi phát hiện khói cháy trong tòa nhà!",
            sceneEmoji: "💨",
            character: "Cáo Cam",
            story: "Chuông báo cháy vang lên và hành lang bắt đầu có khói bay lơ lửng phía trên cao.",
            choices: [
              {
                text: "Lấy khăn ướt che mũi miệng, cúi thấp người đi theo lối cầu thang bộ thoát hiểm ra ngoài.",
                correct: true,
                outcome: "Chính xác! Khói độc bay lên cao nên cúi thấp và dùng khăn ướt giúp thở an toàn, tuyệt đối không đi thang máy."
              },
              {
                text: "Chạy vào thang máy bấm xuống tầng trệt cho nhanh.",
                correct: false,
                outcome: "Khi cháy có thể mất điện khiến thang máy kẹt cứng cực kỳ nguy hiểm."
              },
              {
                text: "Trốn vào trong tủ quần áo hoặc gầm giường.",
                correct: false,
                outcome: "Trốn trong góc kín làm lực lượng cứu hộ rất khó tìm thấy bạn."
              }
            ],
            explain: "Khi có cháy: dùng khăn ẩm che mũi miệng, cúi thấp men theo tường ra cầu thang bộ thoát hiểm, không dùng thang máy."
          },
          {
            type: "sort_baskets",
            prompt: "Phân loại các số điện thoại khẩn cấp quốc gia cần nhớ thuộc lòng.",
            baskets: [
              { id: "a", label: "An ninh & Cứu hỏa (113, 114)", color: "#EF4444", emoji: "🚒" },
              { id: "b", label: "Cấp cứu & Bảo vệ trẻ em (115, 111)", color: "#0EA5E9", emoji: "🚑" }
            ],
            items: [
              { text: "114 - Gọi khi có cháy nổ, mắc kẹt", bucket: "a" },
              { text: "115 - Gọi xe cứu thương y tế", bucket: "b" },
              { text: "113 - Gọi Công an khi mất an ninh", bucket: "a" },
              { text: "111 - Tổng đài quốc gia bảo vệ trẻ em", bucket: "b" }
            ],
            explain: "Chỉ gọi các số khẩn cấp khi thật sự gặp nguy hiểm hoặc cần cứu giúp, tuyệt đối không gọi trêu đùa."
          }
        ]
      },
      {
        grade: 4,
        id: "kns_phong_tranh_nguy_hiem_g4",
        title: "Phòng Tránh Đuối Nước & Thiên Tai",
        rewardStars: 40,
        questions: [
          {
            type: "quiz_visual",
            prompt: "Khi đang chơi ở sân bóng ngoài trời mà thấy mây đen kéo đến kèm sấm sét ầm ầm, việc làm an toàn nhất là gì?",
            visual: { kind: "emoji_scene", emojis: "⛈️⚡🏠", caption: "Phòng tránh sét đánh" },
            options: [
              "Nhanh chóng di chuyển vào trong nhà kín có mái che an toàn",
              "Chạy lại trú mưa dưới gốc cây cao to đứng lẻ loi giữa sân",
              "Cầm ô có cán kim loại đứng giữa bãi trống",
              "Tiếp tục đá bóng dưới mưa sấm"
            ],
            answer: 0,
            explain: "Sét dễ đánh vào vật cao đơn độc và vật dẫn điện như cây cao giữa đồng hay ô cán kim loại; hãy vào nhà kín ngay."
          },
          {
            type: "story_choice",
            prompt: "Xử lí khi bị chuột rút nhẹ lúc đang tập bơi ở bể bơi!",
            sceneEmoji: "🏊",
            character: "Gấu Trúc",
            story: "Đang bơi gần thành bể bơi có thầy giáo quan sát, Gấu Trúc bỗng thấy bắp chân hơi căng cứng.",
            choices: [
              {
                text: "Bình tĩnh giữ nổi ngửa hoặc bám ngay vào thành bể, giơ tay gọi thầy huấn luyện viên hỗ trợ.",
                correct: true,
                outcome: "Rất bình tĩnh! Không hoảng loạn vùng vẫy sẽ giúp bạn giữ sức và được giúp ngay."
              },
              {
                text: "Hoảng hốt quẫy mạnh chân tay và cố bơi ra giữa bể.",
                correct: false,
                outcome: "Vùng vẫy hoảng loạn khiến nhanh kiệt sức và dễ sặc nước."
              },
              {
                text: "Nhịn nói vì sợ các bạn cười.",
                correct: false,
                outcome: "An toàn sức khỏe quan trọng nhất, phải báo ngay cho thầy cô."
              }
            ],
            explain: "Luôn bơi ở nơi có người cứu hộ và bình tĩnh bám phao/thành bể kêu cứu khi thấy mỏi hoặc chuột rút."
          },
          {
            type: "sort_baskets",
            prompt: "Phân loại các hành động chuẩn bị ứng phó bão lũ hoặc ngập lụt.",
            baskets: [
              { id: "a", label: "Nên làm để giữ an toàn", color: "#10B981", emoji: "🛡️" },
              { id: "b", label: "Tuyệt đối tránh", color: "#EF4444", emoji: "⛔" }
            ],
            items: [
              { text: "Nghe dự báo thời tiết và ở trong nhà kiên cố", bucket: "a" },
              { text: "Lội qua dòng nước chảy xiết hoặc gần cột điện đổ", bucket: "b" },
              { text: "Chuẩn bị đèn pin, nước uống sạch và bộ sơ cứu", bucket: "a" },
              { text: "Ra bờ sông vớt củi khi nước lũ đang lên", bucket: "b" }
            ],
            explain: "Không lội nước ngập sâu chảy xiết hay lại gần dây điện bị đứt rơi xuống nước."
          }
        ]
      },
      {
        grade: 5,
        id: "kns_phong_tranh_nguy_hiem_g5",
        title: "Kỹ Năng Sơ Cứu Cơ Bản & Tự Bảo Vệ",
        rewardStars: 40,
        questions: [
          {
            type: "word_builder",
            prompt: "Sắp xếp đúng các bước xử lí khi chẳng may bị bỏng nhẹ ở tay do chạm phải nước nóng.",
            hint: "Làm mát vết bỏng trước tiên.",
            tokens: ["Che phủ bằng gạc sạch", "Rửa dưới vòi nước mát sạch 15 phút", "Báo cho người lớn kiểm tra"],
            answerOrder: ["Rửa dưới vòi nước mát sạch 15 phút", "Che phủ bằng gạc sạch", "Báo cho người lớn kiểm tra"],
            joinWith: " → ",
            explain: "Làm mát ngay bằng nước sạch mát (không dùng nước đá lạnh buốt hay bôi kem đánh răng) giúp giảm tổn thương da."
          },
          {
            type: "quiz_visual",
            prompt: "Khi bị chảy máu cam, tư thế sơ cứu đúng nhất là gì?",
            visual: { kind: "emoji_scene", emojis: "🩹👃🪑", caption: "Sơ cứu chảy máu cam" },
            options: [
              "Ngồi hơi cúi đầu về phía trước, dùng ngón tay bóp nhẹ hai cánh mũi khoảng 5–10 phút và thở bằng miệng",
              "Ngửa cổ thật cao ra phía sau cho máu chảy ngược vào họng",
              "Nằm ngửa đặt gối thật thấp",
              "Xì mũi thật mạnh liên tục"
            ],
            answer: 0,
            explain: "Hơi cúi đầu về trước và bóp nhẹ cánh mũi giúp máu đông lại tự nhiên mà không chảy ngược vào đường thở."
          },
          {
            type: "story_choice",
            prompt: "Xử lí khi ngửi thấy mùi khí gas nồng nặc trong bếp!",
            sceneEmoji: "🍳",
            character: "Rồng Con",
            story: "Vừa bước vào bếp, Rồng Con ngửi thấy mùi khí gas rất hắc bốc ra từ gần bình gas.",
            choices: [
              {
                text: "Tuyệt đối không bật công tắc đèn hay bật lửa, mở rộng cửa sổ cho thoáng khí, chạy ra ngoài báo ngay cho người lớn.",
                correct: true,
                outcome: "Xử lí quá chuẩn xác! Tia lửa điện từ công tắc đèn có thể gây cháy nổ khí gas."
              },
              {
                text: "Bật công tắc đèn bếp lên cho sáng để tìm chỗ rò rỉ.",
                correct: false,
                outcome: "Bật công tắc điện tạo tia lửa nhỏ có thể kích nổ khí gas tích tụ!"
              },
              {
                text: "Đóng kín hết cửa lại và đứng trong bếp ngửi thử.",
                correct: false,
                outcome: "Đóng cửa làm khí gas đặc lại và hít phải rất độc hại."
              }
            ],
            explain: "Khi nghi ngờ rò rỉ gas: không tạo tia lửa (không bật/tắt thiết bị điện), mở cửa thông gió và thoát ra ngoài báo người lớn."
          },
          {
            type: "sort_baskets",
            prompt: "Ứng phó thiên tai: Phân loại việc NÊN làm và KHÔNG nên làm khi có cảnh báo lũ quét hoặc dông sét:",
            baskets: [
              {
                id: "a",
                label: "Nên làm để an toàn",
                color: "#10B981",
                emoji: "🛡️"
              },
              {
                id: "b",
                label: "Nguy hiểm, tuyệt đối tránh",
                color: "#EF4444",
                emoji: "⚠️"
              }
            ],
            items: [
              {
                text: "Tìm nơi trú ẩn kiên cố trong nhà, tránh xa cửa kính khi có sét",
                bucket: "a"
              },
              {
                text: "Di chuyển lên khu vực cao ráo và nghe hướng dẫn của người lớn khi nước dâng",
                bucket: "a"
              },
              {
                text: "Đứng trú mưa dưới gốc cây cao giữa đồng trống",
                bucket: "b"
              },
              {
                text: "Lội qua suối hoặc dòng nước chảy xiết để về nhà",
                bucket: "b"
              }
            ],
            explain: "Không trú mưa dưới cây cao khi có sấm sét và không lội qua dòng nước chảy xiết khi mưa lũ."
          }
        ]
      }
    ]
  },

  {
    id: "suc_khoe",
    name: "Sức Khỏe & Dinh Dưỡng",
    icon: "lifeskills",
    color: "#10B981",
    emoji: "🥗",
    description: "Vệ sinh cá nhân, ăn uống cân bằng, giấc ngủ đủ giấc, bảo vệ mắt và phòng chống dịch bệnh.",
    levels: [
      {
        grade: 1,
        id: "kns_suc_khoe_g1",
        title: "Rửa Tay Sạch & Chải Răng Đúng Cách",
        rewardStars: 40,
        questions: [
          {
            type: "word_builder",
            prompt: "Sắp xếp các thời điểm quan trọng cần rửa tay bằng xà phòng trong ngày.",
            hint: "Trước khi ăn và sau khi đi vệ sinh.",
            tokens: ["với xà phòng", "Rửa tay", "khi ăn", "trước", "và sau khi đi vệ sinh."],
            answerOrder: ["Rửa tay", "với xà phòng", "trước", "khi ăn", "và sau khi đi vệ sinh."],
            joinWith: " ",
            explain: "Rửa tay với xà phòng đúng 6 bước giúp loại bỏ vi khuẩn gây bệnh tay chân miệng và tiêu chảy."
          },
          {
            type: "quiz_visual",
            prompt: "Mỗi ngày bé cần đánh răng ít nhất mấy lần để giữ hàm răng trắng khỏe không bị sâu?",
            visual: { kind: "emoji_scene", emojis: "🪥🦷✨", caption: "Chăm sóc răng miệng" },
            options: [
              "Ít nhất 2 lần: buổi sáng sau khi thức dậy và buổi tối trước khi đi ngủ",
              "Chỉ đánh răng 1 lần vào Chủ nhật",
              "Đánh răng trước khi ăn kẹo rồi thôi",
              "Không cần đánh răng nếu súc nước ngọt"
            ],
            answer: 0,
            explain: "Đánh răng ít nhất 2 lần mỗi ngày, đặc biệt tối trước khi ngủ giúp loại bỏ mảng bám gây sâu răng."
          },
          {
            type: "sort_baskets",
            prompt: "Phân loại các món ăn thức uống hằng ngày tốt cho sức khỏe răng miệng và cơ thể.",
            baskets: [
              { id: "a", label: "Tốt cho sức khỏe", color: "#10B981", emoji: "🥦" },
              { id: "b", label: "Nên hạn chế ăn nhiều", color: "#F59E0B", emoji: "🍭" }
            ],
            items: [
              { text: "Sữa tươi, trái cây chín, rau xanh", bucket: "a" },
              { text: "Kẹo dẻo, nước ngọt có ga trước giờ ngủ", bucket: "b" },
              { text: "Nước lọc sạch, cơm, cá, thịt", bucket: "a" },
              { text: "Snack bim bim quá mặn", bucket: "b" }
            ],
            explain: "Hạn chế đồ ngọt và nước có ga giúp bảo vệ men răng và giữ cân nặng hợp lí."
          }
        ]
      },
      {
        grade: 2,
        id: "kns_suc_khoe_g2",
        title: "Tư Thế Ngồi Học & Bảo Vệ Đôi Mắt",
        rewardStars: 40,
        questions: [
          {
            type: "quiz_visual",
            prompt: "Khoảng cách hợp lí từ mắt đến trang sách khi đọc hoặc viết bài để phòng tránh cận thị là bao nhiêu?",
            visual: { kind: "emoji_scene", emojis: "👀📖📏", caption: "Tư thế ngồi học chuẩn" },
            options: ["Khoảng 25–30 cm", "Sát mặt 5 cm", "Xa 2 mét", "Nằm sấp trên giường đọc"],
            answer: 0,
            explain: "Ngồi thẳng lưng, không tì ngực vào cạnh bàn và giữ mắt cách vở 25–30 cm giúp phòng cận thị và cong vẹo cột sống."
          },
          {
            type: "story_choice",
            prompt: "Áp dụng quy tắc 20-20-20 bảo vệ mắt khi học trên máy tính hoặc xem màn hình!",
            sceneEmoji: "💻",
            character: "Bác Cú",
            story: "Bé đã học bài trên máy tính bảng được 20 phút liên tục.",
            choices: [
              {
                text: "Cho mắt nghỉ ngơi ít nhất 20 giây bằng cách nhìn ra xa khoảng 6 mét hoặc nhìn cây xanh ngoài cửa sổ.",
                correct: true,
                outcome: "Tuyệt vời! Quy tắc 20-20-20 giúp mắt thư giãn và không bị khô mỏi."
              },
              {
                text: "Nhìn dí sát màn hình hơn nữa trong phòng tắt hết đèn.",
                correct: false,
                outcome: "Xem màn hình trong bóng tối rất có hại cho thị lực."
              },
              {
                text: "Cố nhìn liên tục 3 tiếng không chớp mắt.",
                correct: false,
                outcome: "Mắt sẽ bị khô rát và nhanh tăng độ cận."
              }
            ],
            explain: "Cứ sau mỗi 20 phút nhìn màn hình, hãy nhìn ra xa 20 feet (khoảng 6 mét) trong 20 giây để mắt được nghỉ ngơi."
          },
          {
            type: "sort_baskets",
            prompt: "Phân loại các thói quen giúp bảo vệ cột sống và đôi mắt học đường.",
            baskets: [
              { id: "a", label: "Thói quen tốt", color: "#10B981", emoji: "🌟" },
              { id: "b", label: "Thói quen gây hại", color: "#EF4444", emoji: "💢" }
            ],
            items: [
              { text: "Đeo cặp sách đều bằng cả hai quai trên hai vai", bucket: "a" },
              { text: "Nằm nghiêng đọc truyện trong bóng tối", bucket: "b" },
              { text: "Học ở nơi đủ ánh sáng tự nhiên hoặc đèn bàn chuẩn", bucket: "a" },
              { text: "Gục mặt sát xuống vở khi viết", bucket: "b" }
            ],
            explain: "Đeo balo hai quai cân đối và ngồi học đủ sáng giúp phát triển vóc dáng khỏe đẹp."
          },
          {
            type: "word_builder",
            prompt: "Sắp xếp các cụm từ thành quy tắc ngồi học đúng tư thế bảo vệ cột sống và đôi mắt:",
            hint: "Lưng thẳng, đầu không cúi sát mặt bàn.",
            tokens: [
              "cách vở 25–30 cm.",
              "Ngồi học lưng thẳng,",
              "mắt nhìn xuống",
              "hai chân đặt thoải mái,"
            ],
            answerOrder: [
              "Ngồi học lưng thẳng,",
              "hai chân đặt thoải mái,",
              "mắt nhìn xuống",
              "cách vở 25–30 cm."
            ],
            joinWith: " ",
            explain: "Tư thế ngồi học ngay ngắn cùng ánh sáng đầy đủ giúp phòng tránh cận thị và cong vẹo cột sống."
          }
        ]
      },
      {
        grade: 3,
        id: "kns_suc_khoe_g3",
        title: "Bốn Nhóm Chất Dinh Dưỡng & Uống Đủ Nước",
        rewardStars: 40,
        questions: [
          {
            type: "sort_baskets",
            prompt: "Phân loại thực phẩm theo nhóm cung cấp Năng lượng (Tinh bột - Đạm) và Vitamin - Chất khoáng.",
            baskets: [
              { id: "a", label: "Tinh bột & Chất đạm", color: "#F59E0B", emoji: "🍚" },
              { id: "b", label: "Vitamin & Chất xơ", color: "#10B981", emoji: "🥕" }
            ],
            items: [
              { text: "Cơm, bánh mì, trứng, thịt cá", bucket: "a" },
              { text: "Rau cải xanh, cà rốt, cam", bucket: "b" },
              { text: "Khoai lang, đậu phụ, sữa", bucket: "a" },
              { text: "Bí đỏ, bưởi, chuối", bucket: "b" }
            ],
            explain: "Bữa ăn hằng ngày cần kết hợp đủ 4 nhóm: chất bột đường, chất đạm, chất béo, vitamin và chất khoáng."
          },
          {
            type: "quiz_visual",
            prompt: "Bữa ăn nào trong ngày quan trọng giúp cung cấp năng lượng khởi đầu cho buổi học sáng tập trung hiệu quả?",
            visual: { kind: "clock", hour: 7, minute: 0 },
            options: ["Bữa sáng đầy đủ dinh dưỡng", "Nhịn đói đến trưa", "Chỉ ăn một viên kẹo", "Uống nước đá thay cơm"],
            answer: 0,
            explain: "Bữa sáng giúp não bộ tỉnh táo, tiếp thu bài giảng tốt và tránh hạ đường huyết."
          },
          {
            type: "story_choice",
            prompt: "Chọn đồ uống lành mạnh sau giờ ra chơi vận động!",
            sceneEmoji: "💧",
            character: "Cáo Cam",
            story: "Sau khi chạy nhảy trên sân trường, Cáo Cam thấy rất khát nước.",
            choices: [
              {
                text: "Uống nước lọc sạch trong bình cá nhân mang từ nhà theo từng ngụm vừa phải.",
                correct: true,
                outcome: "Tuyệt nhất! Nước lọc giải khát tự nhiên và tốt nhất cho cơ thể."
              },
              {
                text: "Uống liền 2 chai nước ngọt có ga nhiều đường.",
                correct: false,
                outcome: "Nước ngọt chứa nhiều đường làm tăng khát hơn và không tốt cho sức khỏe."
              },
              {
                text: "Uống nước chưa đun sôi từ vòi rửa sân trường.",
                correct: false,
                outcome: "Nước chưa qua xử lí có thể chứa vi khuẩn gây đau bụng."
              }
            ],
            explain: "Trẻ em tiểu học nên uống đủ nước lọc sạch mỗi ngày thay vì lạm dụng nước ngọt đóng chai."
          }
        ]
      },
      {
        grade: 4,
        id: "kns_suc_khoe_g4",
        title: "Giấc Ngủ Đủ Giấc & Phòng Tránh Dịch Bệnh",
        rewardStars: 40,
        questions: [
          {
            type: "quiz_visual",
            prompt: "Học sinh tiểu học (6–11 tuổi) nên ngủ trung bình khoảng mấy tiếng mỗi đêm để cơ thể phát triển chiều cao và trí nhớ tốt nhất?",
            visual: { kind: "clock", hour: 21, minute: 30 },
            options: ["Khoảng 9–11 tiếng mỗi đêm", "Chỉ cần ngủ 4 tiếng", "Thức đến 1 giờ sáng mỗi ngày", "Ngủ 2 tiếng buổi trưa rồi thức suốt đêm"],
            answer: 0,
            explain: "Đi ngủ sớm trước 21h30–22h và ngủ đủ 9–11 tiếng giúp não ghi nhớ kiến thức và cơ thể tiết hormone tăng trưởng."
          },
          {
            type: "word_builder",
            prompt: "Ghép thành nguyên tắc vệ sinh phòng bệnh truyền nhiễm qua đường hô hấp khi bị ho hoặc hắt hơi.",
            hint: "Che miệng bằng khuỷu tay hoặc khăn giấy.",
            tokens: ["ho", "Che miệng", "khi", "giấy", "bằng khăn", "hắt hơi."],
            answerOrder: ["Che miệng", "bằng khăn", "giấy", "khi", "ho", "hắt hơi."],
            joinWith: " ",
            explain: "Che miệng bằng khăn giấy (hoặc mặt trong khuỷu tay) và đeo khẩu trang nơi đông người giúp ngăn phát tán giọt bắn."
          },
          {
            type: "story_choice",
            prompt: "Phòng tránh bệnh sốt xuất huyết quanh nhà!",
            sceneEmoji: "🦟",
            character: "Gấu Trúc",
            story: "Sau đợt mưa, quanh sân nhà có vài chiếc lốp xe cũ và chậu cảnh đọng nước mưa.",
            choices: [
              {
                text: "Cùng bố mẹ đổ bỏ nước đọng, úp gọn vật chứa nước và dọn sạch bụi rậm để muỗi không đẻ trứng.",
                correct: true,
                outcome: "Chính xác! Không có loăng quăng, bọ gậy thì không có sốt xuất huyết."
              },
              {
                text: "Để nguyên vũng nước đó cho ếch vào ở.",
                correct: false,
                outcome: "Nước tù đọng là nơi muỗi vằn sinh sản rất nhanh."
              },
              {
                text: "Không mắc màn khi ngủ vào ban đêm.",
                correct: false,
                outcome: "Nên ngủ màn cả ban ngày lẫn ban đêm ở vùng có nhiều muỗi."
              }
            ],
            explain: "Diệt loăng quăng/bọ gậy, đậy kín dụng cụ chứa nước và ngủ màn là biện pháp phòng sốt xuất huyết hiệu quả."
          },
          {
            type: "drag_match",
            prompt: "Nối thói quen sinh hoạt khoa học với lợi ích cụ thể cho sức khỏe học sinh Lớp 4:",
            pairs: [
              {
                left: "Ngủ đủ 9–10 tiếng mỗi đêm",
                right: "Não bộ ghi nhớ tốt và phát triển chiều cao"
              },
              {
                left: "Ăn sáng đầy đủ trước khi đến trường",
                right: "Cung cấp năng lượng tập trung cho buổi học sáng"
              },
              {
                left: "Uống đủ nước lọc hằng ngày",
                right: "Giúp cơ thể giải nhiệt và trao đổi chất nhịp nhàng"
              },
              {
                left: "Vận động ngoài trời 30–60 phút",
                right: "Tăng sức bền, dẻo dai và tinh thần sảng khoái"
              }
            ],
            explain: "Kết hợp dinh dưỡng cân bằng, giấc ngủ ngon và vận động đều đặn giúp em học giỏi và khỏe mạnh."
          }
        ]
      },
      {
        grade: 5,
        id: "kns_suc_khoe_g5",
        title: "Chăm Sóc Sức Khỏe Tuổi Tiền Dậy Thì & Nói Không Với Chất Gây Hại",
        rewardStars: 40,
        questions: [
          {
            type: "sort_baskets",
            prompt: "Phân loại các thói quen chăm sóc bản thân cho học sinh cuối cấp Tiểu học.",
            baskets: [
              { id: "a", label: "Lành mạnh, khoa học", color: "#10B981", emoji: "💪" },
              { id: "b", label: "Gây hại, cần tránh xa", color: "#EF4444", emoji: "🚭" }
            ],
            items: [
              { text: "Tắm rửa sạch sẽ hằng ngày, thay quần áo thoáng mát", bucket: "a" },
              { text: "Thử thuốc lá điện tử theo lời rủ rê của người xấu", bucket: "b" },
              { text: "Chia sẻ thắc mắc tuổi lớn với bố mẹ hoặc thầy cô", bucket: "a" },
              { text: "Thức khuya chơi điện thoại liên tục", bucket: "b" }
            ],
            explain: "Thuốc lá truyền thống hay thuốc lá điện tử đều chứa chất độc hại gây nghiện; tuyệt đối nói Không với lời rủ rê."
          },
          {
            type: "story_choice",
            prompt: "Kỹ năng từ chối khéo léo và kiên quyết trước món đồ lạ không rõ nguồn gốc!",
            sceneEmoji: "🍬",
            character: "Rồng Con",
            story: "Ngoài cổng trường có người lạ phát miễn phí những gói kẹo nhiều màu sắc lạ không có nhãn mác tiếng Việt và rủ ăn thử.",
            choices: [
              {
                text: "Kiên quyết từ chối không nhận, khuyên các bạn không ăn và báo ngay cho thầy cô bảo vệ trường.",
                correct: true,
                outcome: "Bản lĩnh tuyệt vời! Thực phẩm trôi nổi có thể chứa chất độc hoặc chất gây nghiện ngụy trang."
              },
              {
                text: "Nhận vài gói chia cho cả lớp ăn thử cho vui.",
                correct: false,
                outcome: "Rất nguy hiểm vì có thể gây ngộ độc thực phẩm hoặc nguy hại sức khỏe."
              },
              {
                text: "Cầm về nhà giấu trong cặp ăn một mình.",
                correct: false,
                outcome: "Tuyệt đối không nhận đồ ăn lạ từ người không quen biết."
              }
            ],
            explain: "Chỉ sử dụng đồ ăn có nguồn gốc rõ ràng, hạn sử dụng đầy đủ và không nhận quà ăn uống từ người lạ."
          },
          {
            type: "quiz_visual",
            prompt: "Khi thấy cơ thể có biểu hiện mệt mỏi, sốt cao hoặc đau bụng kéo dài, việc đầu tiên học sinh cần làm là gì?",
            visual: { kind: "emoji_scene", emojis: "🩺🤒👨‍👩‍👧", caption: "Chăm sóc y tế kịp thời" },
            options: [
              "Báo ngay cho bố mẹ hoặc thầy cô để đi khám bác sĩ",
              "Tự ý lấy thuốc của người lớn uống thử",
              "Giấu bệnh để không phải nghỉ học",
              "Chạy nhảy ngoài nắng cho ra mồ hôi"
            ],
            answer: 0,
            explain: "Không tự ý dùng thuốc khi chưa có chỉ định của bác sĩ; luôn báo ngay cho người lớn khi thấy dấu hiệu bất thường."
          }
        ]
      }
    ]
  },

  {
    id: "cam_xuc_ung_xu",
    name: "Cảm Xúc & Ứng Xử",
    icon: "lifeskills",
    color: "#EC4899",
    emoji: "💖",
    description: "Lễ phép, kết bạn thân thiện, quản lí cơn giận, phòng chống bắt nạt và lắng nghe thấu cảm.",
    levels: [
      {
        grade: 1,
        id: "kns_cam_xuc_ung_xu_g1",
        title: "Lời Chào Lễ Phép & Biết Nói Xin Lỗi, Cảm Ơn",
        rewardStars: 40,
        questions: [
          {
            type: "word_builder",
            prompt: "Sắp xếp các từ để tạo lời nói lịch sự khi vô tình làm rơi bút của bạn.",
            hint: "Thể hiện sự hối lỗi chân thành.",
            tokens: ["bạn,", "Mình", "xin lỗi", "nhặt giúp bạn nhé!"],
            answerOrder: ["Mình", "xin lỗi", "bạn,", "nhặt giúp bạn nhé!"],
            joinWith: " ",
            explain: "Nói 'Xin lỗi' chân thành và sửa sai ngay giúp bạn bè luôn quý mến nhau."
          },
          {
            type: "story_choice",
            prompt: "Thể hiện sự lễ phép khi gặp thầy cô giáo trong sân trường!",
            sceneEmoji: "👩‍🏫",
            character: "Thỏ Bông",
            story: "Buổi sáng đến lớp, Thỏ Bông gặp cô giáo đang đi từ cổng trường vào.",
            choices: [
              {
                text: "Đứng lại khoanh tay hoặc cúi đầu nhẹ mỉm cười chào: 'Em chào cô ạ!'",
                correct: true,
                outcome: "Cô giáo mỉm cười khen Thỏ Bông thật ngoan và lễ phép!"
              },
              {
                text: "Cúi mặt chạy vụt qua coi như không thấy cô.",
                correct: false,
                outcome: "Gặp người lớn, thầy cô mà không chào là chưa lễ phép."
              },
              {
                text: "Hét thật to trêu chọc sau lưng cô.",
                correct: false,
                outcome: "Hành động này rất thiếu tôn trọng thầy cô."
              }
            ],
            explain: "Lời chào buổi sáng thân thiện mang lại niềm vui cho cả người chào và người được chào."
          },
          {
            type: "sort_baskets",
            prompt: "Phân loại các câu nói hằng ngày vào đúng giỏ Lời nói ngọt ngào lễ phép và Lời nói chưa lịch sự.",
            baskets: [
              { id: "a", label: "Lời nói lễ phép, thân thiện", color: "#EC4899", emoji: "🌸" },
              { id: "b", label: "Lời nói chưa hay", color: "#64748B", emoji: "🌩️" }
            ],
            items: [
              { text: "Con cảm ơn bà đã mua quà cho con ạ!", bucket: "a" },
              { text: "Đưa cái bút đây mau lên!", bucket: "b" },
              { text: "Cho tớ mượn cục tẩy một lát được không?", bucket: "a" },
              { text: "Kệ bạn, tớ không quan tâm!", bucket: "b" }
            ],
            explain: "Dùng từ 'làm ơn', 'cảm ơn', 'xin lỗi', 'dạ/thưa/ạ' giúp giao tiếp trở nên ấm áp."
          }
        ]
      },
      {
        grade: 2,
        id: "kns_cam_xuc_ung_xu_g2",
        title: "Chia Sẻ Đồ Chơi & Hòa Đồng Với Bạn",
        rewardStars: 40,
        questions: [
          {
            type: "story_choice",
            prompt: "Ứng xử vui vẻ khi hai bạn cùng thích một cuốn truyện tranh trong thư viện!",
            sceneEmoji: "📚",
            character: "Sóc Nâu",
            story: "Giờ đọc sách, Sóc Nâu và bạn Tí đều cùng lúc cầm lấy quyển truyện cổ tích duy nhất trên kệ.",
            choices: [
              {
                text: "Đề nghị hai bạn cùng ngồi đọc chung hoặc oẳn tù tì vui vẻ để luân phiên đọc trước sau.",
                correct: true,
                outcome: "Quá tuyệt vời! Cùng đọc chung lại còn có bạn bàn luận truyện vui hơn nữa."
              },
              {
                text: "Giằng thật mạnh về phía mình đến khi rách bìa sách.",
                correct: false,
                outcome: "Giằng co làm hỏng sách thư viện và dễ gây cãi vã."
              },
              {
                text: "Giấu quyển sách đi để không ai đọc được.",
                correct: false,
                outcome: "Ích kỷ sẽ làm mất niềm vui chung của cả hai."
              }
            ],
            explain: "Biết chia sẻ và thỏa thuận công bằng giúp tình bạn bền chặt hơn."
          },
          {
            type: "quiz_visual",
            prompt: "Khi thấy một bạn mới ngồi thu mình một góc trong giờ ra chơi vì chưa quen ai, em nên làm gì?",
            visual: { kind: "emoji_scene", emojis: "🧒🤝🎈", caption: "Kết bạn mới" },
            options: [
              "Chủ động lại hỏi thăm tên và rủ bạn cùng chơi trò chơi nhẹ nhàng",
              "Chỉ trỏ bàn tán từ xa",
              "Không cho bạn vào nhóm vì chưa quen",
              "Trêu bạn vì bạn nhút nhát"
            ],
            answer: 0,
            explain: "Một nụ cười và lời mời kết bạn chân thành sẽ giúp bạn mới hết rụt rè ngay lập tức."
          },
          {
            type: "sort_baskets",
            prompt: "Phân loại các cảm xúc của chúng ta và cách thể hiện phù hợp.",
            baskets: [
              { id: "a", label: "Cách giải tỏa cảm xúc tích cực", color: "#10B981", emoji: "🌈" },
              { id: "b", label: "Phản ứng gây tổn thương", color: "#EF4444", emoji: "💥" }
            ],
            items: [
              { text: "Hít thở sâu và tâm sự với mẹ khi thấy buồn", bucket: "a" },
              { text: "Đập phá đồ dùng học tập khi làm sai bài", bucket: "b" },
              { text: "Vẽ tranh hoặc nghe nhạc nhẹ để bình tĩnh lại", bucket: "a" },
              { text: "Nói lời thô lỗ với bạn khi đang bực", bucket: "b" }
            ],
            explain: "Mọi cảm xúc buồn, giận đều bình thường, nhưng cách chúng ta hành động mới quan trọng."
          },
          {
            type: "drag_match",
            prompt: "Nối trạng thái cảm xúc của bạn với lời động viên ấm áp, tinh tế nhất:",
            pairs: [
              {
                left: "Bạn buồn vì làm bài kiểm tra chưa tốt",
                right: "\"Không sao đâu, mình cùng ôn lại phần này nhé!\""
              },
              {
                left: "Bạn lo lắng trước giờ lên hát văn nghệ",
                right: "\"Hít thở sâu nào, cậu tập rất tốt rồi, mình cổ vũ cậu!\""
              },
              {
                left: "Bạn vui mừng vì được cô giáo khen",
                right: "\"Chúc mừng cậu nhé, cậu xứng đáng lắm!\""
              },
              {
                left: "Bạn đang tức giận vì bị đổ hộp màu",
                right: "\"Mình giúp cậu nhặt lại nhé, bình tĩnh nào.\""
              }
            ],
            explain: "Lời nói chân thành và sự thấu cảm sẽ giúp tình bạn thêm bền chặt và xoa dịu những cảm xúc tiêu cực."
          }
        ]
      },
      {
        grade: 3,
        id: "kns_cam_xuc_ung_xu_g3",
        title: "Hạ Nhiệt Cơn Giận & Lắng Nghe Tích Cực",
        rewardStars: 40,
        questions: [
          {
            type: "word_builder",
            prompt: "Ghép 3 bước của kỹ thuật 'Đèn giao thông cảm xúc' khi em sắp nổi giận.",
            hint: "Đỏ (Dừng) - Vàng (Nghĩ) - Xanh (Làm).",
            tokens: ["Đèn Đỏ: Dừng lại hít thở sâu", "Đèn Xanh: Chọn cách giải quyết ôn hòa", "Đèn Vàng: Suy nghĩ hậu quả"],
            answerOrder: ["Đèn Đỏ: Dừng lại hít thở sâu", "Đèn Vàng: Suy nghĩ hậu quả", "Đèn Xanh: Chọn cách giải quyết ôn hòa"],
            joinWith: " → ",
            explain: "Mô hình Đèn giao thông giúp em không hành động bốc đồng lúc nóng nảy."
          },
          {
            type: "story_choice",
            prompt: "Lắng nghe thấu cảm khi bạn buồn!",
            sceneEmoji: "😢",
            character: "Cáo Cam",
            story: "Bạn thân của Cáo Cam đang rơm rớm nước mắt vì bị mất chiếc bút máy bố mới tặng.",
            choices: [
              {
                text: "Ngồi bên cạnh lắng nghe, an ủi bạn đừng quá lo lắng rồi cùng bạn đi tìm lại quanh lớp.",
                correct: true,
                outcome: "Cáo Cam thật là người bạn biết lắng nghe và chia sẻ!"
              },
              {
                text: "Mắng bạn: 'Ai bảo hậu đậu cho đáng đời!'",
                correct: false,
                outcome: "Lời trách móc lúc này làm bạn buồn tủi hơn rất nhiều."
              },
              {
                text: "Khoe ngay chiếc bút mới của mình trước mặt bạn.",
                correct: false,
                outcome: "Khoe khoang lúc bạn đang buồn là thiếu tinh tế."
              }
            ],
            explain: "Lắng nghe chân thành và đồng cảm giúp xoa dịu nỗi buồn của người khác."
          },
          {
            type: "quiz_visual",
            prompt: "Khi đang tranh luận một bài toán nhóm mà ý kiến hai bạn khác nhau, cách ứng xử nào giúp cả hai hiểu nhau nhất?",
            visual: { kind: "emoji_scene", emojis: "🗣️👂💡", caption: "Giao tiếp tôn trọng" },
            options: [
              "Lần lượt từng bạn trình bày hết lí do rồi cùng kiểm tra lại kết quả",
              "Ngắt lời bạn ngay giữa câu không cho nói tiếp",
              "Nói to át tiếng bạn để giành phần thắng",
              "Dỗi bỏ đi không làm bài nữa"
            ],
            answer: 0,
            explain: "Chờ bạn nói hết câu và lắng nghe bằng mắt, bằng tai là nguyên tắc giao tiếp tôn trọng."
          }
        ]
      },
      {
        grade: 4,
        id: "kns_cam_xuc_ung_xu_g4",
        title: "Phòng Chống Bắt Nạt Học Đường",
        rewardStars: 40,
        questions: [
          {
            type: "sort_baskets",
            prompt: "Nhận diện hành vi Đùa vui thân thiện và Hành vi Bắt nạt học đường cần ngăn chặn.",
            baskets: [
              { id: "a", label: "Đùa vui lành mạnh (ai cũng vui)", color: "#10B981", emoji: "😄" },
              { id: "b", label: "Bắt nạt (gây tổn thương lặp lại)", color: "#EF4444", emoji: "🛑" }
            ],
            items: [
              { text: "Kể chuyện cười vui vẻ cả nhóm cùng bật cười", bucket: "a" },
              { text: "Đặt biệt danh xấu trêu chọc ngoại hình bạn nhiều ngày", bucket: "b" },
              { text: "Chơi trò chơi đuổi bắt đồng thuận công bằng", bucket: "a" },
              { text: "Cô lập, không cho ai nói chuyện với một bạn trong lớp", bucket: "b" }
            ],
            explain: "Trêu chọc gây buồn bã, cô lập hoặc xâm phạm thân thể lặp đi lặp lại đều là hành vi bắt nạt."
          },
          {
            type: "story_choice",
            prompt: "Ứng xử thông minh khi chứng kiến bạn bị bắt nạt!",
            sceneEmoji: "🛡️",
            character: "Gấu Trúc",
            story: "Gấu Trúc thấy hai bạn khóa trên đang vây quanh trêu chọc và giật mũ của một em nhỏ ở hành lang vắng.",
            choices: [
              {
                text: "Báo ngay cho thầy cô giáo gần nhất hoặc gọi thêm bạn lớn đến can ngăn, an ủi em nhỏ.",
                correct: true,
                outcome: "Hành động đúng đắn! Không cổ vũ, không quay phim hùa theo và tìm sự giúp đỡ kịp thời."
              },
              {
                text: "Lấy điện thoại quay video lại rồi đăng lên mạng cười cợt.",
                correct: false,
                outcome: "Quay và phát tán clip bắt nạt là tiếp tay cho hành vi xấu và vi phạm quyền riêng tư."
              },
              {
                text: "Đứng vỗ tay cổ vũ cho ồn ào hơn.",
                correct: false,
                outcome: "Cổ vũ khiến người bị bắt nạt càng sợ hãi và tổn thương."
              }
            ],
            explain: "Nếu thấy bắt nạt: hãy lên tiếng tìm sự hỗ trợ từ người lớn và đứng về phía bạn bị hại, không quay clip phát tán."
          },
          {
            type: "quiz_visual",
            prompt: "Khi bản thân không may bị người khác bắt nạt hoặc đe dọa, điều quan trọng nhất cần làm là gì?",
            visual: { kind: "emoji_scene", emojis: "💬👨‍👩‍👧👩‍🏫", caption: "Chia sẻ để được bảo vệ" },
            options: [
              "Dũng cảm kể ngay với bố mẹ, thầy cô hoặc người lớn tin cậy để được bảo vệ",
              "Giữ im lặng chịu đựng một mình vì sợ hãi",
              "Nghỉ học ở nhà không lý do",
              "Đem đồ nguy hiểm đến trường để trả thù"
            ],
            answer: 0,
            explain: "Im lặng không làm kẻ bắt nạt dừng lại; chia sẻ với thầy cô và gia đình là cách an toàn nhất để chấm dứt."
          }
        ]
      },
      {
        grade: 5,
        id: "kns_cam_xuc_ung_xu_g5",
        title: "Tự Tin Thuyết Trình & Đối Mặt Áp Lực Thi Cử",
        rewardStars: 40,
        questions: [
          {
            type: "story_choice",
            prompt: "Vượt qua nỗi lo lắng trước kỳ kiểm tra hoặc cuộc thi!",
            sceneEmoji: "📝",
            character: "Rồng Con",
            story: "Ngày mai thi cuối kỳ, Rồng Con thấy tim đập nhanh và hơi lo lắng dù đã ôn bài suốt tuần.",
            choices: [
              {
                text: "Xem lại dàn ý kiến thức chính một lượt nhẹ nhàng, chuẩn bị đồ dùng rồi đi ngủ sớm đúng giờ.",
                correct: true,
                outcome: "Rất khoa học! Giấc ngủ đủ giúp trí não minh mẫn khi làm bài sáng hôm sau."
              },
              {
                text: "Thức trắng cả đêm uống cà phê học nhồi nhét đến sáng.",
                correct: false,
                outcome: "Thiếu ngủ khiến đầu óc mệt mỏi, dễ quên bài ngay trong phòng thi."
              },
              {
                text: "Vứt sách vở đi và tự nhủ mình chắc chắn trượt.",
                correct: false,
                outcome: "Suy nghĩ tiêu cực làm giảm sự tự tin không cần thiết."
              }
            ],
            explain: "Chuẩn bị bài đều đặn từ trước và giữ tinh thần thoải mái, ngủ đủ giấc trước ngày thi mang lại kết quả tốt nhất."
          },
          {
            type: "word_builder",
            prompt: "Sắp xếp các bước giúp em tự tin nói trước đám đông khi thuyết trình.",
            hint: "Chuẩn bị tốt -> Hít thở -> Giao tiếp mắt.",
            tokens: ["Chuẩn bị kỹ nội dung", "Hít thở sâu và mỉm cười", "Nói rõ ràng, nhìn vào khán giả"],
            answerOrder: ["Chuẩn bị kỹ nội dung", "Hít thở sâu và mỉm cười", "Nói rõ ràng, nhìn vào khán giả"],
            joinWith: " → ",
            explain: "Nắm chắc nội dung, mỉm cười và giao tiếp bằng ánh mắt giúp bài thuyết trình cuốn hút tự nhiên."
          },
          {
            type: "quiz_visual",
            prompt: "Khi nhận được lời góp ý chân thành từ thầy cô hoặc bạn bè về bài làm còn thiếu sót, phản ứng nào giúp em tiến bộ nhanh nhất?",
            visual: { kind: "emoji_scene", emojis: "🌱💡✨", caption: "Tư duy cầu tiến" },
            options: [
              "Cảm ơn người góp ý, suy nghĩ xem điểm nào hợp lí để sửa tốt hơn",
              "Tức giận cãi lại ngay lập tức",
              "Cho rằng mình hoàn hảo không cần nghe ai",
              "Chán nản bỏ cuộc không làm tiếp nữa"
            ],
            answer: 0,
            explain: "Lắng nghe góp ý với tinh thần cầu thị là chìa khóa giúp học sinh trưởng thành mỗi ngày."
          },
          {
            type: "sort_baskets",
            prompt: "Xử lí mâu thuẫn tuổi học trò: Phân loại cách giải quyết Tích cực xây dựng và cách ứng xử Làm căng thẳng thêm:",
            baskets: [
              {
                id: "a",
                label: "Giải quyết tích cực, văn minh",
                color: "#0EA5E9",
                emoji: "🤝"
              },
              {
                id: "b",
                label: "Làm mâu thuẫn căng thẳng hơn",
                color: "#EF4444",
                emoji: "🔥"
              }
            ],
            items: [
              {
                text: "Bình tĩnh lắng nghe hết góc nhìn của bạn trước khi góp ý",
                bucket: "a"
              },
              {
                text: "Dùng lời nói nhẹ nhàng nêu cảm nhận của mình thay vì đổ lỗi",
                bucket: "a"
              },
              {
                text: "Nói xấu sau lưng hoặc kéo bè phái cô lập bạn",
                bucket: "b"
              },
              {
                text: "Quát mắng to tiếng hoặc xô đẩy nhau giữa lớp",
                bucket: "b"
              }
            ],
            explain: "Lắng nghe tôn trọng và đối thoại bình tĩnh là chìa khóa hóa giải mọi hiểu lầm ở trường học."
          }
        ]
      }
    ]
  },

  {
    id: "moi_truong",
    name: "Bảo Vệ Môi Trường",
    icon: "lifeskills",
    color: "#14B8A6",
    emoji: "🌍",
    description: "Phân loại rác thải, tiết kiệm điện nước, hạn chế rác nhựa 3R và yêu thiên nhiên xanh.",
    levels: [
      {
        grade: 1,
        id: "kns_moi_truong_g1",
        title: "Bỏ Rác Đúng Nơi Quy Định & Yêu Cây Xanh",
        rewardStars: 40,
        questions: [
          {
            type: "story_choice",
            prompt: "Giữ công viên sạch đẹp sau buổi dã ngoại!",
            sceneEmoji: "🏞️",
            character: "Thỏ Bông",
            story: "Thỏ Bông vừa ăn xong chiếc bánh quy trong công viên nhưng nhìn quanh chưa thấy thùng rác ngay cạnh ghế đá.",
            choices: [
              {
                text: "Cầm vỏ bánh theo hoặc bỏ tạm vào túi áo/balo đến khi gặp thùng rác thì bỏ vào.",
                correct: true,
                outcome: "Hoan hô Thỏ Bông! Công viên xanh sạch đẹp nhờ những bàn tay nhỏ có ý thức."
              },
              {
                text: "Nhét vỏ bánh vào khe ghế đá cho đỡ mất công cầm.",
                correct: false,
                outcome: "Rác giấu trong khe ghế sẽ bay ra làm bẩn công viên."
              },
              {
                text: "Ném xuống hồ nước gần đó.",
                correct: false,
                outcome: "Rác rơi xuống hồ làm ô nhiễm nước và hại cá."
              }
            ],
            explain: "Không có thùng rác ngay trước mặt không có nghĩa là được xả rác ra đất; hãy giữ lại bỏ vào thùng đúng chỗ."
          },
          {
            type: "sort_baskets",
            prompt: "Phân loại hành động chăm sóc cây xanh sân trường.",
            baskets: [
              { id: "a", label: "Giúp cây lớn khỏe", color: "#10B981", emoji: "🌱" },
              { id: "b", label: "Làm hại cây xanh", color: "#EF4444", emoji: "🥀" }
            ],
            items: [
              { text: "Tưới nước nhẹ vào gốc cây buổi sáng", bucket: "a" },
              { text: "Bẻ cành, vặt lá non để nghịch", bucket: "b" },
              { text: "Nhặt lá rụng và rác quanh bồn cây", bucket: "a" },
              { text: "Khắc tên lên thân cây", bucket: "b" }
            ],
            explain: "Cây xanh giúp lọc không khí và tạo bóng mát, cần được nâng niu bảo vệ."
          },
          {
            type: "quiz_visual",
            prompt: "Khi rửa tay xong ở bồn rửa mặt, bé cần làm gì ngay với vòi nước?",
            visual: { kind: "emoji_scene", emojis: "🚰💧✋", caption: "Tiết kiệm từng giọt nước" },
            options: [
              "Vặn khóa vòi nước thật chặt để nước không nhỏ giọt",
              "Để nguyên cho nước chảy tiếp cho mát",
              "Chạy đi chơi mặc kệ vòi đang mở",
              "Lấy nước xịt ướt hết sàn nhà"
            ],
            answer: 0,
            explain: "Khóa chặt vòi nước sau mỗi lần dùng giúp tiết kiệm nguồn nước sạch quý giá."
          },
          {
            type: "word_builder",
            prompt: "Ghép câu nhắc nhở cùng bạn chăm sóc và bảo vệ vườn cây xanh ở trường:",
            hint: "Không bẻ cành hái hoa, nhớ tưới cây đều đặn.",
            tokens: [
              "tưới nước",
              "và không bẻ cành",
              "Chúng mình cùng",
              "cho cây xanh",
              "hái hoa nhé!"
            ],
            answerOrder: [
              "Chúng mình cùng",
              "tưới nước",
              "cho cây xanh",
              "và không bẻ cành",
              "hái hoa nhé!"
            ],
            joinWith: " ",
            explain: "Mỗi hành động nhỏ như tưới cây và không ngắt hoa giúp sân trường luôn xanh mát tươi vui."
          }
        ]
      },
      {
        grade: 2,
        id: "kns_moi_truong_g2",
        title: "Tiết Kiệm Điện Nước Trong Gia Đình",
        rewardStars: 40,
        questions: [
          {
            type: "quiz_visual",
            prompt: "Khi ra khỏi phòng học hoặc phòng ngủ mà không còn ai ở trong phòng, việc làm đúng là gì?",
            visual: { kind: "emoji_scene", emojis: "💡🌀🚪", caption: "Tắt thiết bị khi ra ngoài" },
            options: [
              "Tắt đèn, tắt quạt và đóng cửa nhẹ nhàng",
              "Bật cả đèn lẫn điều hòa cho phòng mát sẵn",
              "Mở hết đèn cho vui mắt",
              "Để ti vi chạy suốt buổi trưa không ai xem"
            ],
            answer: 0,
            explain: "Tắt các thiết bị điện khi không sử dụng giúp tiết kiệm điện năng và phòng chống cháy nổ."
          },
          {
            type: "word_builder",
            prompt: "Sắp xếp các từ để hoàn thành khẩu hiệu tiết kiệm năng lượng quen thuộc.",
            hint: "Tắt khi không sử dụng.",
            tokens: ["dùng.", "không", "điện", "Tắt", "khi"],
            answerOrder: ["Tắt", "điện", "khi", "không", "dùng."],
            joinWith: " ",
            explain: "'Tắt điện khi không dùng' là thói quen đơn giản nhưng mang lại lợi ích lớn cho gia đình và Trái Đất."
          },
          {
            type: "story_choice",
            prompt: "Tận dụng nước sinh hoạt thông minh cùng Sóc Nâu!",
            sceneEmoji: "🪴",
            character: "Sóc Nâu",
            story: "Mẹ vừa vo gạo và rửa rau sạch xong, còn một chậu nước trong chưa có xà phòng.",
            choices: [
              {
                text: "Dùng chậu nước vo gạo, rửa rau đó tưới cho các chậu hoa và cây cảnh ngoài ban công.",
                correct: true,
                outcome: "Tuyệt vời! Nước vo gạo còn cung cấp thêm dưỡng chất cho cây nữa đấy."
              },
              {
                text: "Đổ hết đi rồi xả nước sạch mới tinh từ vòi ra tưới cây.",
                correct: false,
                outcome: "Làm vậy lãng phí một lượt nước sạch."
              },
              {
                text: "Đổ nước bẩn có xà phòng vào chậu cây.",
                correct: false,
                outcome: "Nước xà phòng có thể làm héo úa cây trồng."
              }
            ],
            explain: "Tái sử dụng nước vo gạo, nước rửa rau để tưới cây là cách tiết kiệm nước rất hay."
          }
        ]
      },
      {
        grade: 3,
        id: "kns_moi_truong_g3",
        title: "Phân Loại Rác Tại Nguồn",
        rewardStars: 40,
        questions: [
          {
            type: "sort_baskets",
            prompt: "Phân loại các loại rác sau vào giỏ Rác hữu cơ (dễ phân hủy) và Rác tái chế.",
            baskets: [
              { id: "a", label: "Rác hữu cơ (Vỏ rau quả, thức ăn thừa)", color: "#10B981", emoji: "🍌" },
              { id: "b", label: "Rác tái chế (Giấy, nhựa, kim loại)", color: "#0EA5E9", emoji: "♻️" }
            ],
            items: [
              { text: "Vỏ chuối, lá cây rụng", bucket: "a" },
              { text: "Chai nhựa sạch, lon nhôm", bucket: "b" },
              { text: "Cơm thừa, bã trà", bucket: "a" },
              { text: "Bìa các-tông, sách báo cũ", bucket: "b" }
            ],
            explain: "Phân loại rác tại nguồn giúp biến rác hữu cơ thành phân bón và tái chế giấy, nhựa, kim loại dễ dàng."
          },
          {
            type: "quiz_visual",
            prompt: "Pin cũ đã hết điện (pin đồng hồ, pin đồ chơi) nên được xử lí như thế nào?",
            visual: { kind: "emoji_scene", emojis: "🔋☣️📦", caption: "Thu gom pin đúng cách" },
            options: [
              "Bỏ riêng vào hộp thu gom pin thải hoặc điểm thu hồi rác nguy hại",
              "Ném thẳng vào thùng rác sinh hoạt hằng ngày hoặc đốt",
              "Đập vỡ vỏ pin để chơi",
              "Chôn xuống đất trong vườn rau"
            ],
            answer: 0,
            explain: "Pin chứa kim loại nặng độc hại có thể ngấm vào đất và nguồn nước, cần thu gom riêng tại điểm xử lí."
          },
          {
            type: "story_choice",
            prompt: "Giảm rác thải nhựa từ những việc làm nhỏ ở lớp học!",
            sceneEmoji: "🥤",
            character: "Cáo Cam",
            story: "Cả lớp chuẩn bị đi dã ngoại. Một bạn đề nghị mỗi người mua 3 chai nước nhựa dùng một lần rồi vứt đi cho gọn.",
            choices: [
              {
                text: "Khuyên cả lớp mang theo bình nước cá nhân dùng nhiều lần để hạn chế rác nhựa thải ra thiên nhiên.",
                correct: true,
                outcome: "Ý tưởng Xanh xuất sắc! Giảm hàng chục chai nhựa dùng một lần cho một chuyến đi."
              },
              {
                text: "Mua thêm thật nhiều túi nilon và ống hút nhựa dùng một lần.",
                correct: false,
                outcome: "Túi nilon và ống hút nhựa mất hàng trăm năm mới phân hủy."
              },
              {
                text: "Uống xong bỏ luôn chai nhựa lại bãi cỏ.",
                correct: false,
                outcome: "Xả chai nhựa làm xấu cảnh quan và gây hại động vật."
              }
            ],
            explain: "Dùng bình nước cá nhân, hộp cơm nhiều lần là cách thiết thực chống ô nhiễm trắng."
          },
          {
            type: "drag_match",
            prompt: "Nối những đồ dùng đã qua sử dụng với cách tái sử dụng sáng tạo, thân thiện môi trường:",
            pairs: [
              {
                left: "Lọ thủy tinh đựng mứt sạch",
                right: "Rửa sạch làm lọ cắm bút hoặc trồng cây thủy sinh"
              },
              {
                left: "Thùng bìa các-tông cũ",
                right: "Cắt ghép làm hộp phân loại sách vở hoặc đồ chơi"
              },
              {
                left: "Giấy in một mặt còn sạch mặt sau",
                right: "Đóng thành tập giấy nháp tính toán hằng ngày"
              },
              {
                left: "Áo phông cũ bị chật sạch sẽ",
                right: "May thành túi vải nhỏ hoặc khăn lau bàn học"
              }
            ],
            explain: "Tái sử dụng đồ cũ giúp giảm lượng rác thải ra môi trường và phát huy trí sáng tạo."
          }
        ]
      },
      {
        grade: 4,
        id: "kns_moi_truong_g4",
        title: "Thực Hành Nguyên Tắc 3R: Tiết Giảm - Tái Sử Dụng - Tái Chế",
        rewardStars: 40,
        questions: [
          {
            type: "quiz_visual",
            prompt: "Trong nguyên tắc 3R bảo vệ môi trường (Reduce - Reuse - Recycle), hành động mang túi vải đi chợ thay túi nilon thuộc chữ R nào?",
            visual: { kind: "emoji_scene", emojis: "🛍️🌿♻️", caption: "Nguyên tắc 3R Xanh" },
            options: [
              "Reduce (Tiết giảm) và Reuse (Tái sử dụng nhiều lần)",
              "Đốt cháy rác thải",
              "Mua thêm nhiều túi nilon hơn",
              "Chôn lấp rác nhựa"
            ],
            answer: 0,
            explain: "Dùng túi vải nhiều lần giúp Tiết giảm (Reduce) túi nilon mới và phát huy Tái sử dụng (Reuse)."
          },
          {
            type: "sort_baskets",
            prompt: "Phân loại các việc làm theo đúng ý nghĩa Tái sử dụng (Reuse) và Tái chế sáng tạo (Recycle).",
            baskets: [
              { id: "a", label: "Tái sử dụng nguyên trạng (Reuse)", color: "#14B8A6", emoji: "🔄" },
              { id: "b", label: "Tái chế biến đổi sản phẩm (Recycle)", color: "#3B82F6", emoji: "✂️" }
            ],
            items: [
              { text: "Dùng mặt sau của giấy in một mặt làm giấy nháp", bucket: "a" },
              { text: "Cắt chai nhựa thành chậu trồng hoa treo tường", bucket: "b" },
              { text: "Quyên góp quần áo cũ còn sạch đẹp cho em nhỏ", bucket: "a" },
              { text: "Gom giấy vụn đưa nhà máy nghiền làm giấy mới", bucket: "b" }
            ],
            explain: "Reuse là dùng lại món đồ cho mục đích tương tự; Recycle là biến vật liệu cũ thành sản phẩm mới."
          },
          {
            type: "story_choice",
            prompt: "Bảo vệ động vật hoang dã và hệ sinh thái tự nhiên!",
            sceneEmoji: "🐢",
            character: "Gấu Trúc",
            story: "Trong chuyến tham quan vườn quốc gia, một du khách lén rải thức ăn thừa và vứt túi nilon gần khu vực thú rừng sinh sống.",
            choices: [
              {
                text: "Lịch sự nhắc hoặc báo kiểm lâm viên thu dọn ngay vì động vật có thể ăn nhầm túi nilon gây nguy hiểm.",
                correct: true,
                outcome: "Tuyệt vời! Thức ăn lạ và túi nilon có thể làm động vật hoang dã mắc bệnh hoặc tử vong."
              },
              {
                text: "Ném thêm bánh kẹo vào cho động vật ăn cho vui.",
                correct: false,
                outcome: "Không tự ý cho động vật hoang dã hoặc thú trong vườn thú ăn thức ăn lạ."
              },
              {
                text: "Lấy đá ném cho con vật chạy lại gần chụp ảnh.",
                correct: false,
                outcome: "Hành vi làm hoảng sợ và tổn thương động vật."
              }
            ],
            explain: "Tôn trọng môi trường sống tự nhiên và không xả rác, không tự ý cho thú rừng ăn thức ăn lạ."
          }
        ]
      },
      {
        grade: 5,
        id: "kns_moi_truong_g5",
        title: "Hành Động Vì Khí Hậu & Đổi Mới Xanh",
        rewardStars: 40,
        questions: [
          {
            type: "quiz_visual",
            prompt: "Biến đổi khí hậu làm Trái Đất nóng lên dẫn đến hiện tượng nào ngày càng gia tăng?",
            visual: { kind: "emoji_scene", emojis: "🌡️🌊🌪️", caption: "Tác động biến đổi khí hậu" },
            options: [
              "Bão lũ thất thường, hạn hán kéo dài và nước biển dâng",
              "Mùa hè trở nên lạnh giá có tuyết rơi khắp mọi nơi",
              "Cây cối tự mọc nhanh gấp 10 lần không cần nước",
              "Trái Đất ngừng quay"
            ],
            answer: 0,
            explain: "Khí thải nhà kính làm Trái Đất ấm lên, gây ra thời tiết cực đoan như nắng nóng, hạn hán và bão lũ."
          },
          {
            type: "word_builder",
            prompt: "Ghép 4 hành động giảm dấu chân các-bon (Carbon Footprint) của học sinh Lớp 5.",
            hint: "Di chuyển xanh, năng lượng sạch, trồng cây.",
            tokens: ["Trồng thêm cây xanh", "Ưu tiên đi bộ, xe đạp", "Tắt thiết bị điện thừa", "Giảm rác thải nhựa"],
            answerOrder: ["Ưu tiên đi bộ, xe đạp", "Tắt thiết bị điện thừa", "Giảm rác thải nhựa", "Trồng thêm cây xanh"],
            joinWith: " + ",
            explain: "Mỗi thói quen xanh hằng ngày của hàng triệu học sinh sẽ tạo nên sức mạnh bảo vệ hành tinh."
          },
          {
            type: "story_choice",
            prompt: "Khởi xướng dự án 'Lớp học Xanh' cùng Rồng Con!",
            sceneEmoji: "🌿",
            character: "Rồng Con",
            story: "Rồng Con muốn đề xuất một hoạt động bảo vệ môi trường thiết thực kéo dài cả học kỳ cho lớp 5A.",
            choices: [
              {
                text: "Lập 'Góc Đổi Giấy Vụn Lấy Cây Xanh' và phân công trực nhật theo dõi tắt điện, phân loại rác mỗi ngày.",
                correct: true,
                outcome: "Sáng kiến quá thiết thực và bền vững! Cả lớp nhiệt tình hưởng ứng ngay."
              },
              {
                text: "Chỉ vẽ một khẩu hiệu treo lên tường rồi không ai thực hiện gì thêm.",
                correct: false,
                outcome: "Bảo vệ môi trường cần hành động cụ thể hằng ngày chứ không chỉ khẩu hiệu."
              },
              {
                text: "Mua thật nhiều hoa nhựa giả đặt kín phòng học.",
                correct: false,
                outcome: "Hoa nhựa không lọc được không khí và tạo thêm rác nhựa sau này."
              }
            ],
            explain: "Một dự án xanh hiệu quả cần cụ thể, dễ duy trì hằng ngày và thu hút mọi người cùng tham gia."
          }
        ]
      }
    ]
  },

  {
    id: "cong_dan_so",
    name: "Công Dân Số (TT 02/2025)",
    icon: "lifeskills",
    color: "#6366F1",
    emoji: "🛡️",
    description: "Khung năng lực số theo Thông tư 02/2025/TT-BGDĐT: bảo vệ thông tin, ứng xử văn minh, chống tin giả và an toàn AI.",
    levels: [
      {
        grade: 1,
        id: "kns_cong_dan_so_g1",
        title: "Cân Bằng Thời Gian Dùng Màn Hình",
        rewardStars: 40,
        questions: [
          {
            type: "story_choice",
            prompt: "Học cách sử dụng máy tính bảng đúng giờ cùng bố mẹ!",
            sceneEmoji: "📱",
            character: "Thỏ Bông",
            story: "Bố cho phép Thỏ Bông xem video học hát trên máy tính bảng trong 20 phút. Khi đồng hồ báo hết giờ, video tiếp theo vừa hiện lên rất hấp dẫn.",
            choices: [
              {
                text: "Tắt màn hình đúng hẹn, cất thiết bị gọn gàng và ra ngoài vận động cùng bố.",
                correct: true,
                outcome: "Rất giữ lời hứa! Cân bằng thời gian giúp đôi mắt khỏe và cơ thể nhanh nhẹn."
              },
              {
                text: "Khóc ăn vạ đòi xem thêm 2 tiếng nữa.",
                correct: false,
                outcome: "Xem quá lâu sẽ làm mỏi mắt và giảm thời gian vui chơi ngoài trời."
              },
              {
                text: "Lén mang máy vào góc tối xem tiếp.",
                correct: false,
                outcome: "Xem lén trong bóng tối rất hại mắt và không trung thực."
              }
            ],
            explain: "Trẻ em chỉ dùng thiết bị số khi được bố mẹ cho phép và tuân thủ đúng thời gian quy định."
          },
          {
            type: "sort_baskets",
            prompt: "Phân loại hoạt động trên máy tính bảng hoặc điện thoại.",
            baskets: [
              { id: "a", label: "An toàn, cần bố mẹ đồng hành", color: "#10B981", emoji: "👨‍👩‍👧" },
              { id: "b", label: "Không nên tự ý bấm vào", color: "#EF4444", emoji: "🚫" }
            ],
            items: [
              { text: "Học đánh vần trên ứng dụng học tập của bé", bucket: "a" },
              { text: "Bấm vào quảng cáo nhấp nháy lạ hiện ra đột ngột", bucket: "b" },
              { text: "Gọi video nói chuyện với ông bà cùng mẹ", bucket: "a" },
              { text: "Tự tải trò chơi lạ không hỏi người lớn", bucket: "b" }
            ],
            explain: "Luôn hỏi bố mẹ trước khi bấm vào các liên kết lạ hoặc tải ứng dụng mới."
          },
          {
            type: "quiz_visual",
            prompt: "Khi thấy cửa sổ lạ bật lên trên màn hình đòi bấm 'Đồng ý' hoặc nhập số điện thoại, bé Lớp 1 cần làm gì?",
            visual: { kind: "emoji_scene", emojis: "⚠️💻🙋", caption: "Gặp cửa sổ lạ trên màn hình" },
            options: [
              "Dừng lại ngay và gọi bố mẹ hoặc thầy cô kiểm tra giúp",
              "Bấm bừa nút màu xanh cho nhanh biến mất",
              "Gõ số điện thoại của mẹ vào ngay",
              "Tắt nguồn bằng cách rút phích cắm mạnh"
            ],
            answer: 0,
            explain: "Không bấm bừa vào các thông báo lạ để tránh cài nhầm phần mềm xấu hoặc mất an toàn."
          }
        ]
      },
      {
        grade: 2,
        id: "kns_cong_dan_so_g2",
        title: "Bảo Vệ Bí Mật Cá Nhân Của Em",
        rewardStars: 40,
        questions: [
          {
            type: "sort_baskets",
            prompt: "Phân loại thông tin nào được chia sẻ vui vẻ khi làm quen và thông tin nào là Bí mật cần giữ kín trên mạng.",
            baskets: [
              { id: "a", label: "Thông tin công khai nhẹ nhàng", color: "#0EA5E9", emoji: "🎨" },
              { id: "b", label: "Thông tin bí mật không đăng công khai", color: "#EF4444", emoji: "🔐" }
            ],
            items: [
              { text: "Sở thích vẽ tranh hoặc màu sắc yêu thích", bucket: "a" },
              { text: "Địa chỉ nhà riêng, số điện thoại bố mẹ", bucket: "b" },
              { text: "Tên nhân vật hoạt hình em quý mến", bucket: "a" },
              { text: "Mật khẩu tài khoản học tập và ảnh thẻ học sinh", bucket: "b" }
            ],
            explain: "Địa chỉ nhà, trường học cụ thể, số điện thoại gia đình và mật khẩu là dữ liệu cá nhân cần bảo vệ tuyệt đối."
          },
          {
            type: "story_choice",
            prompt: "Ứng xử khi người lạ nhắn tin xin ảnh cá nhân!",
            sceneEmoji: "💬",
            character: "Sóc Nâu",
            story: "Trong phần bình luận một trò chơi trực tuyến, một tài khoản lạ nhắn cho Sóc Nâu: 'Gửi ảnh mặc đồng phục trường em cho anh xem đi, anh tặng kim cương cho!'",
            choices: [
              {
                text: "Không trả lời, không gửi ảnh, chặn tài khoản lạ và báo ngay cho bố mẹ biết.",
                correct: true,
                outcome: "Rất cảnh giác! Phần thưởng miễn phí thường là cái bẫy để lấy thông tin hoặc làm hại trẻ em."
              },
              {
                text: "Chụp ảnh trước cổng trường có biển tên gửi cho người lạ.",
                correct: false,
                outcome: "Gửi ảnh đồng phục hay cổng trường làm lộ nơi em học rất nguy hiểm!"
              },
              {
                text: "Nhắn địa chỉ nhà để người ta mang quà tới.",
                correct: false,
                outcome: "Tuyệt đối không tiết lộ địa chỉ nhà cho người quen qua mạng."
              }
            ],
            explain: "Không gửi ảnh thật, thông tin trường lớp hay địa chỉ nhà cho người quen qua mạng."
          },
          {
            type: "word_builder",
            prompt: "Sắp xếp thành nguyên tắc vàng bảo vệ thông tin trên Internet.",
            hint: "Giữ kín điều riêng tư.",
            tokens: ["riêng tư", "trên", "chia sẻ", "thông tin", "Không", "mạng."],
            answerOrder: ["Không", "chia sẻ", "thông tin", "riêng tư", "trên", "mạng."],
            joinWith: " ",
            explain: "Một khi thông tin và hình ảnh đã đăng lên mạng, chúng ta rất khó xóa bỏ hoàn toàn."
          }
        ]
      },
      {
        grade: 3,
        id: "kns_cong_dan_so_g3",
        title: "Mật Khẩu Mạnh & Giao Tiếp Lịch Sự Trên Mạng",
        rewardStars: 40,
        questions: [
          {
            type: "quiz_visual",
            prompt: "Mật khẩu nào dưới đây an toàn và khó bị người khác đoán trúng nhất cho tài khoản học tập?",
            visual: { kind: "emoji_scene", emojis: "🔑🛡️💻", caption: "Tạo mật khẩu mạnh" },
            options: [
              "123456",
              "tenminh2017",
              "RongXanh@79#Hoc",
              "password"
            ],
            answer: 2,
            explain: "Mật khẩu mạnh cần đủ dài (từ 8 ký tự trở lên), kết hợp chữ hoa, chữ thường, chữ số và ký tự đặc biệt; không dùng ngày sinh hay 123456."
          },
          {
            type: "story_choice",
            prompt: "Văn minh giao tiếp khi học trực tuyến hoặc nhắn tin nhóm lớp!",
            sceneEmoji: "💬",
            character: "Cáo Cam",
            story: "Trong nhóm chat học tập của lớp, một bạn hỏi lại bài tập về nhà mà cô giáo vừa dặn xong.",
            choices: [
              {
                text: "Nhắn lại nhẹ nhàng bằng chữ viết rõ ràng, có dấu đầy đủ để giúp bạn hiểu đúng trang bài tập.",
                correct: true,
                outcome: "Rất văn minh và thân thiện! Nhắn tin có dấu giúp mọi người đọc dễ và tránh hiểu nhầm."
              },
              {
                text: "BẬT CHỮ IN HOA TOÀN BỘ VÀ NHẮN 'SAO HỎI MÃI THẾ!!!'",
                correct: false,
                outcome: "Viết toàn chữ in hoa kèm nhiều dấu chấm than tạo cảm giác như đang quát mắng bạn."
              },
              {
                text: "Thả hàng chục nhãn dán liên tục làm trôi hết tin nhắn của cô giáo.",
                correct: false,
                outcome: "Gửi tin nhắn rác làm mọi người bỏ lỡ thông báo quan trọng."
              }
            ],
            explain: "Quy tắc Netiquette (Ứng xử văn minh trên mạng): viết có dấu, lịch sự, không spam và tôn trọng người khác."
          },
          {
            type: "sort_baskets",
            prompt: "Phân loại thói quen bảo mật tài khoản số.",
            baskets: [
              { id: "a", label: "An toàn bảo mật", color: "#6366F1", emoji: "🔒" },
              { id: "b", label: "Dễ bị mất tài khoản", color: "#EF4444", emoji: "🔓" }
            ],
            items: [
              { text: "Đăng xuất tài khoản sau khi dùng máy tính ở phòng tin học", bucket: "a" },
              { text: "Chia sẻ mật khẩu cho bạn thân dùng chung", bucket: "b" },
              { text: "Dùng mật khẩu khác nhau cho các tài khoản quan trọng", bucket: "a" },
              { text: "Đặt mật khẩu là số điện thoại của mình", bucket: "b" }
            ],
            explain: "Luôn đăng xuất khi dùng máy tính dùng chung ở trường hoặc thư viện và không tiết lộ mật khẩu cho bạn bè."
          },
          {
            type: "word_builder",
            prompt: "Sắp xếp 3 bước an toàn trước khi bấm chia sẻ một tin tức hoặc đường link lạ trên mạng (TT 02/2025):",
            hint: "Dừng lại kiểm chứng rồi mới quyết định.",
            tokens: [
              "Hỏi người lớn hoặc kiểm tra nguồn tin chính thống",
              "Không chia sẻ nếu thấy dấu hiệu đáng ngờ",
              "Dừng lại đọc kỹ, không vội bấm ngay"
            ],
            answerOrder: [
              "Dừng lại đọc kỹ, không vội bấm ngay",
              "Hỏi người lớn hoặc kiểm tra nguồn tin chính thống",
              "Không chia sẻ nếu thấy dấu hiệu đáng ngờ"
            ],
            joinWith: " → ",
            explain: "Kiểm chứng thông tin trước khi nhấn chia sẻ giúp ngăn chặn tin giả và bảo vệ thiết bị khỏi mã độc."
          }
        ]
      },
      {
        grade: 4,
        id: "kns_cong_dan_so_g4",
        title: "Nhận Biết Tin Giả & Lừa Đảo Trực Tuyến",
        rewardStars: 40,
        questions: [
          {
            type: "quiz_visual",
            prompt: "Khi đọc thấy một tin tức gây sốc trên mạng như 'Uống nước chanh chữa khỏi mọi bệnh trong 1 giờ', dấu hiệu nào giúp em kiểm chứng tin thật hay tin giả?",
            visual: { kind: "emoji_scene", emojis: "📰🔍🤔", caption: "Kiểm chứng thông tin" },
            options: [
              "Kiểm tra tác giả, nguồn trang uy tín (bộ y tế, báo chính thống) và hỏi lại bố mẹ/thầy cô",
              "Thấy tiêu đề viết chữ to giật gân là tin ngay",
              "Thấy có nhiều lượt thích là chắc chắn đúng 100%",
              "Chia sẻ ngay cho cả lớp cùng đọc trước khi kiểm tra"
            ],
            answer: 0,
            explain: "Tin giả thường dùng tiêu đề giật gân đánh vào tâm lý tò mò hoặc sợ hãi; luôn kiểm chứng nguồn chính thống trước khi tin hoặc chia sẻ."
          },
          {
            type: "story_choice",
            prompt: "Phát hiện bẫy lừa đảo trúng thưởng trên mạng!",
            sceneEmoji: "🎁",
            character: "Gấu Trúc",
            story: "Một tin nhắn gửi tới điện thoại ghi: 'Chúc mừng bạn trúng thưởng điện thoại mới nhất! Hãy bấm ngay vào đường link bên dưới và nhập mã OTP ngân hàng của bố mẹ để nhận quà.'",
            choices: [
              {
                text: "Nhận ra ngay đây là tin nhắn lừa đảo (Phishing), tuyệt đối không bấm link và báo bố mẹ xóa chặn.",
                correct: true,
                outcome: "Cực kỳ tỉnh táo! Mã OTP và đường link lạ là chiêu trò đánh cắp tiền và dữ liệu."
              },
              {
                text: "Bấm nhanh vào link để xem chiếc điện thoại màu gì.",
                correct: false,
                outcome: "Chỉ cần bấm vào đường link giả mạo cũng có thể khiến thiết bị nhiễm mã độc."
              },
              {
                text: "Lén xem điện thoại bố đọc mã OTP gửi đi.",
                correct: false,
                outcome: "Không bao giờ chia sẻ mã OTP cho bất kỳ ai."
              }
            ],
            explain: "Nguyên tắc vàng: Không có phần thưởng nào tự nhiên rơi xuống đòi bấm link lạ hay cung cấp mã OTP!"
          },
          {
            type: "sort_baskets",
            prompt: "Phân loại các dấu hiệu thông tin trên không gian mạng.",
            baskets: [
              { id: "a", label: "Đáng tin cậy để tham khảo", color: "#10B981", emoji: "✔️" },
              { id: "b", label: "Dấu hiệu lừa đảo / Tin giả", color: "#EF4444", emoji: "🚨" }
            ],
            items: [
              { text: "Cổng thông tin chính thức của Bộ GD&ĐT hoặc nhà trường", bucket: "a" },
              { text: "Đường link lạ viết sai chính tả tên thương hiệu quen thuộc", bucket: "b" },
              { text: "Tài liệu học tập có tên tác giả, nhà xuất bản rõ ràng", bucket: "a" },
              { text: "Tin nhắn thúc ép 'Làm ngay trong 5 phút kẻo mất quà'", bucket: "b" }
            ],
            explain: "Kẻ xấu thường tạo địa chỉ web gần giống thật và dùng lời lẽ thúc ép để nạn nhân mất bình tĩnh."
          }
        ]
      },
      {
        grade: 5,
        id: "kns_cong_dan_so_g5",
        title: "Bản Quyền Số, Đạo Đức Số & Sử Dụng AI Có Trách Nhiệm",
        rewardStars: 40,
        questions: [
          {
            type: "story_choice",
            prompt: "Sử dụng trí tuệ nhân tạo (AI) hỗ trợ học tập trung thực và thông minh!",
            sceneEmoji: "🤖",
            character: "Rồng Con",
            story: "Rồng Con dùng trợ lý AI để tìm hiểu cách viết đoạn văn miêu tả cảnh bình minh trên biển cho bài tập Tiếng Việt.",
            choices: [
              {
                text: "Tham khảo gợi ý từ vựng, cách quan sát từ AI, rồi tự viết bằng cảm xúc và trải nghiệm thật của bản thân.",
                correct: true,
                outcome: "Chuẩn Công dân số thông minh! Dùng công nghệ làm trợ lý học tập chứ không sao chép y nguyên để nộp."
              },
              {
                text: "Chép nguyên văn từng chữ AI viết vào vở và nhận đó là do mình tự nghĩ.",
                correct: false,
                outcome: "Sao chép hoàn toàn khiến em không rèn được kỹ năng viết và thiếu trung thực."
              },
              {
                text: "Nhập tên đầy đủ, địa chỉ nhà và mật khẩu của bố mẹ vào khung chat AI công cộng.",
                correct: false,
                outcome: "Không đưa thông tin cá nhân nhạy cảm của gia đình vào các công cụ trực tuyến công cộng."
              }
            ],
            explain: "Theo Khung năng lực số (TT 02/2025), học sinh cần biết khai thác công cụ số hiệu quả nhưng giữ trung thực học thuật và bảo mật dữ liệu."
          },
          {
            type: "quiz_visual",
            prompt: "Hành vi nào dưới đây vi phạm đạo đức số và có thể gây tổn thương nghiêm trọng cho người khác?",
            visual: { kind: "emoji_scene", emojis: "📵💔🛡️", caption: "Phòng chống bắt nạt trực tuyến" },
            options: [
              "Ghép ảnh chế giễu bạn bè hoặc bình luận chê bai ác ý trên mạng xã hội",
              "Ghi nguồn tác giả khi trích dẫn một bài thơ hay",
              "Hỏi xin phép bạn trước khi đăng ảnh chụp chung của hai đứa",
              "Báo cáo tài khoản xấu với quản trị viên và bố mẹ"
            ],
            answer: 0,
            explain: "Bắt nạt trực tuyến (Cyberbullying) và xâm phạm hình ảnh cá nhân không xin phép là hành vi vi phạm đạo đức số và pháp luật."
          },
          {
            type: "word_builder",
            prompt: "Ghép 4 trụ cột của một Công dân số Tiểu học văn minh theo chuẩn Thông tư 02/2025.",
            hint: "An toàn - Văn minh - Trung thực - Thông minh.",
            tokens: ["Bảo mật thông tin", "Ứng xử văn minh", "Tôn trọng bản quyền", "Kiểm chứng tin giả"],
            answerOrder: ["Bảo mật thông tin", "Kiểm chứng tin giả", "Ứng xử văn minh", "Tôn trọng bản quyền"],
            joinWith: " • ",
            explain: "Chúc mừng em đã nắm vững 4 nguyên tắc cốt lõi của Công dân số thế hệ mới!"
          },
          {
            type: "drag_match",
            prompt: "Nối tình huống sử dụng công nghệ hằng ngày với chuẩn mực Đạo đức số (TT 02/2025):",
            pairs: [
              {
                left: "Dùng công cụ AI giải thích bài toán khó",
                right: "Đọc hiểu cách giải và tự làm lại, không chép y nguyên"
              },
              {
                left: "Đăng ảnh tập thể lớp lên mạng",
                right: "Hỏi ý kiến bạn bè và thầy cô trước khi chia sẻ công khai"
              },
              {
                left: "Gặp bình luận ác ý trêu chọc bạn",
                right: "Không hùa theo, chụp bằng chứng và báo ngay người lớn"
              },
              {
                left: "Sử dụng tranh ảnh từ website khác",
                right: "Ghi rõ tên tác giả hoặc đường dẫn nguồn gốc"
              }
            ],
            explain: "Công dân số tiểu học văn minh biết dùng AI trung thực, tôn trọng quyền riêng tư, bản quyền và bảo vệ nhau trên mạng."
          }
        ]
      }
    ]
  }
];
