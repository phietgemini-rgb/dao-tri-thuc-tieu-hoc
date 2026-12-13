window.DAO_DATA = window.DAO_DATA || {};
window.DAO_DATA.grades = window.DAO_DATA.grades || {};

window.DAO_DATA.meta = {
  badges: [
    {
      id: "badge_first_stage",
      name: "Bước Chân Đầu Tiên",
      desc: "Hoàn thành chặng học đầu tiên trên Đảo Tri Thức.",
      emoji: "🌱",
      color: "#10B981",
      rule: { type: "stages", target: 1 }
    },
    {
      id: "badge_explorer_5",
      name: "Nhà Thám Hiểm Nhí",
      desc: "Hoàn thành 5 chặng học ở bất kỳ môn học nào.",
      emoji: "🧭",
      color: "#0EA5E9",
      rule: { type: "stages", target: 5 }
    },
    {
      id: "badge_adventurer_15",
      name: "Chiến Binh Chăm Chỉ",
      desc: "Chinh phục thành công 15 chặng học thử thách.",
      emoji: "⚔️",
      color: "#3B82F6",
      rule: { type: "stages", target: 15 }
    },
    {
      id: "badge_master_35",
      name: "Kiện Tướng Tri Thức",
      desc: "Hoàn thành xuất sắc 35 chặng học trên các đảo.",
      emoji: "🏅",
      color: "#8B5CF6",
      rule: { type: "stages", target: 35 }
    },
    {
      id: "badge_legend_70",
      name: "Huyền Thoại Đại Dương",
      desc: "Vượt qua 70 chặng học với tinh thần bền bỉ.",
      emoji: "👑",
      color: "#F59E0B",
      rule: { type: "stages", target: 70 }
    },
    {
      id: "badge_star_100",
      name: "Bầu Trời Ngàn Sao",
      desc: "Tích lũy được từ 100 Sao Tri Thức trở lên.",
      emoji: "⭐",
      color: "#FBBF24",
      rule: { type: "stars", target: 100 }
    },
    {
      id: "badge_star_300",
      name: "Thủ Lĩnh Ánh Sao",
      desc: "Sở hữu kho báu 300 Sao Tri Thức lấp lánh.",
      emoji: "🌟",
      color: "#F59E0B",
      rule: { type: "stars", target: 300 }
    },
    {
      id: "badge_star_700",
      name: "Tỷ Phú Tri Thức",
      desc: "Tích lũy 700 Sao Tri Thức từ các chặng và kỹ năng sống.",
      emoji: "💎",
      color: "#06B6D4",
      rule: { type: "stars", target: 700 }
    },
    {
      id: "badge_star_1500",
      name: "Vương Miện Ngân Hà",
      desc: "Chạm mốc 1.500 Sao Tri Thức rực rỡ.",
      emoji: "🌌",
      color: "#6366F1",
      rule: { type: "stars", target: 1500 }
    },
    {
      id: "badge_streak_3",
      name: "Ngọn Lửa Nhỏ",
      desc: "Duy trì thói quen học tập 3 ngày liên tiếp.",
      emoji: "🔥",
      color: "#F97316",
      rule: { type: "streak", target: 3 }
    },
    {
      id: "badge_streak_7",
      name: "Tuần Lễ Siêu Phàm",
      desc: "Giữ chuỗi học tập đều đặn suốt 7 ngày không nghỉ.",
      emoji: "🚀",
      color: "#EF4444",
      rule: { type: "streak", target: 7 }
    },
    {
      id: "badge_streak_14",
      name: "Kỷ Luật Thép",
      desc: "Chinh phục chuỗi học 14 ngày liên tục đáng nể.",
      emoji: "🏆",
      color: "#DC2626",
      rule: { type: "streak", target: 14 }
    },
    {
      id: "badge_grade_1",
      name: "Chủ Nhân Đảo Khởi Đầu",
      desc: "Hoàn thành toàn bộ các chặng học của Lớp 1.",
      emoji: "🐰",
      color: "#FF6B8B",
      rule: { type: "grade_complete", target: 1, filter: 1 }
    },
    {
      id: "badge_grade_2",
      name: "Chủ Nhân Đảo Khám Phá",
      desc: "Hoàn thành toàn bộ các chặng học của Lớp 2.",
      emoji: "🐿️",
      color: "#F59E0B",
      rule: { type: "grade_complete", target: 1, filter: 2 }
    },
    {
      id: "badge_grade_3",
      name: "Chủ Nhân Đảo Sáng Tạo",
      desc: "Hoàn thành toàn bộ các chặng học của Lớp 3.",
      emoji: "🦊",
      color: "#10B981",
      rule: { type: "grade_complete", target: 1, filter: 3 }
    },
    {
      id: "badge_grade_4",
      name: "Chủ Nhân Đảo Khoa Học",
      desc: "Hoàn thành toàn bộ các chặng học của Lớp 4.",
      emoji: "🐼",
      color: "#8B5CF6",
      rule: { type: "grade_complete", target: 1, filter: 4 }
    },
    {
      id: "badge_grade_5",
      name: "Chủ Nhân Đảo Chinh Phục",
      desc: "Hoàn thành toàn bộ các chặng học của Lớp 5.",
      emoji: "🐉",
      color: "#0EA5E9",
      rule: { type: "grade_complete", target: 1, filter: 5 }
    },
    {
      id: "badge_math_wizard",
      name: "Phù Thủy Toán Học",
      desc: "Hoàn thành 4 chặng môn Toán học ở bất kỳ lớp nào.",
      emoji: "🧮",
      color: "#3B82F6",
      rule: { type: "subject_stages", target: 4, filter: "toan" }
    },
    {
      id: "badge_vietnamese_poet",
      name: "Cây Bút Vàng",
      desc: "Hoàn thành 4 chặng môn Tiếng Việt đầy cảm hứng.",
      emoji: "📖",
      color: "#EF4444",
      rule: { type: "subject_stages", target: 4, filter: "tieng_viet" }
    },
    {
      id: "badge_digital_citizen",
      name: "Công Dân Số An Toàn",
      desc: "Hoàn thành 4 chặng Tin học & Công nghệ chuẩn Thông tư 02/2025.",
      emoji: "💻",
      color: "#6366F1",
      rule: { type: "subject_stages", target: 4, filter: "tin_hoc_cong_nghe" }
    },
    {
      id: "badge_kns_hero",
      name: "Siêu Anh Hùng Kỹ Năng",
      desc: "Vượt qua 6 cấp độ Kỹ năng sống & Công dân số.",
      emoji: "🛡️",
      color: "#14B8A6",
      rule: { type: "kns_levels", target: 6 }
    },
    {
      id: "badge_pet_partner",
      name: "Người Bạn Đồng Hành",
      desc: "Nuôi dưỡng thú cưng tiến hóa lên Cấp 3 trở lên.",
      emoji: "🐾",
      color: "#EC4899",
      rule: { type: "pet_level", target: 3 }
    }
  ],

  pets: [
    {
      id: "dragon",
      name: "Rồng Tri Thức",
      emoji: "🐉",
      color: "#0EA5E9",
      desc: "Chú rồng thông minh, mạnh mẽ, luôn đồng hành cùng bé chinh phục mọi đỉnh cao.",
      levels: [
        {
          level: 1,
          name: "Trứng Rồng Ánh Sao",
          desc: "Quả trứng xanh biếc đang ấm dần lên nhờ những ngôi sao tri thức đầu tiên của bé.",
          minStars: 0
        },
        {
          level: 2,
          name: "Rồng Con Hiếu Kỳ",
          desc: "Chú rồng nhỏ đã nở, đôi cánh bé xíu luôn háo hức khám phá điều mới lạ.",
          minStars: 80
        },
        {
          level: 3,
          name: "Rồng Thiếu Niên Dũng Cảm",
          desc: "Sải cánh bay cao qua những hòn đảo khó, thổi ra ngọn lửa nhiệt huyết.",
          minStars: 220
        },
        {
          level: 4,
          name: "Thần Long Hộ Mệnh",
          desc: "Rồng trưởng thành uy nghiêm với vương miện ánh sáng, bảo vệ kho tàng tri thức.",
          minStars: 450
        }
      ]
    },
    {
      id: "fox",
      name: "Cáo Nhanh Nhẹn",
      emoji: "🦊",
      color: "#F97316",
      desc: "Bạn cáo lanh lợi, nhanh trí, rất giỏi giải đố và phát hiện chi tiết tinh tế.",
      levels: [
        {
          level: 1,
          name: "Cáo Nhỏ Ngái Ngủ",
          desc: "Chú cáo con cuộn tròn chiếc đuôi bông mềm, sẵn sàng thức dậy cùng bé học bài.",
          minStars: 0
        },
        {
          level: 2,
          name: "Cáo Cam Tinh Nghịch",
          desc: "Đôi tai dựng đứng lắng nghe từng câu đố, chạy nhảy khắp khu rừng chữ cái.",
          minStars: 80
        },
        {
          level: 3,
          name: "Cáo Thám Tử Lanh Lợi",
          desc: "Đeo kính lúp truy tìm đáp án chuẩn xác chỉ trong chớp mắt.",
          minStars: 220
        },
        {
          level: 4,
          name: "Hồ Ly Ánh Dương",
          desc: "Bộ lông rực rỡ sắc vàng cam, dẫn đầu mọi cuộc đua trí tuệ trên đảo.",
          minStars: 450
        }
      ]
    },
    {
      id: "owl",
      name: "Cú Thông Thái",
      emoji: "🦉",
      color: "#8B5CF6",
      desc: "Người bạn điềm tĩnh, đọc nhiều sách hay và luôn có lời khuyên hữu ích.",
      levels: [
        {
          level: 1,
          name: "Cú Non Chớp Mắt",
          desc: "Chú cú bông tròn xoe mắt nhìn thế giới rộng lớn đầy tò mò.",
          minStars: 0
        },
        {
          level: 2,
          name: "Cú Học Trò Chăm Chỉ",
          desc: "Luôn mang theo quyển sổ nhỏ ghi chép những kiến thức thú vị mỗi ngày.",
          minStars: 80
        },
        {
          level: 3,
          name: "Cú Thủ Thư Uyên Bác",
          desc: "Am hiểu từ Toán học, Khoa học đến Lịch sử và Công dân số an toàn.",
          minStars: 220
        },
        {
          level: 4,
          name: "Hiền Triết Rừng Xanh",
          desc: "Đội mũ tốt nghiệp lấp lánh, truyền cảm hứng học tập cho cả hòn đảo.",
          minStars: 450
        }
      ]
    }
  ],

  shopItems: [
    {
      id: "item_star_cookie",
      name: "Bánh Quy Ngôi Sao",
      emoji: "🍪",
      price: 15,
      bonusExp: 20,
      desc: "Món ăn vặt giòn tan giúp thú cưng vui vẻ và tăng thêm 20 điểm trưởng thành."
    },
    {
      id: "item_dew_milk",
      name: "Sữa Sương Mai",
      emoji: "🥛",
      price: 25,
      bonusExp: 35,
      desc: "Ly sữa thơm mát tiếp năng lượng học tập, cộng ngay 35 điểm trưởng thành."
    },
    {
      id: "item_wisdom_apple",
      name: "Táo Tri Thức",
      emoji: "🍎",
      price: 40,
      bonusExp: 60,
      desc: "Trái táo đỏ mọng từ vườn cổ tích, tăng nhanh 60 điểm trưởng thành."
    },
    {
      id: "item_magic_book",
      name: "Sách Phép Thuật",
      emoji: "📘",
      price: 60,
      bonusExp: 95,
      desc: "Cuốn sách phát sáng giúp thú cưng thông minh vượt bậc (+95 điểm trưởng thành)."
    },
    {
      id: "item_star_cape",
      name: "Áo Choàng Ánh Sao",
      emoji: "🦸",
      price: 90,
      bonusExp: 150,
      desc: "Trang phục dũng sĩ lấp lánh giúp thú cưng bứt phá (+150 điểm trưởng thành)."
    },
    {
      id: "item_golden_crown",
      name: "Vương Miện Hoàng Kim",
      emoji: "👑",
      price: 140,
      bonusExp: 240,
      desc: "Bảo vật quý giá nhất Đảo Tri Thức, cộng tới 240 điểm trưởng thành!"
    }
  ],

  roadmap: [
    {
      phase: "Giai đoạn 1",
      version: "v1.0",
      status: "done",
      title: "Nền tảng Đảo Tri Thức & Chương trình GDPT 2018",
      items: [
        "Hoàn thiện 5 đảo học tập từ Lớp 1 đến Lớp 5 bám sát Thông tư 32/2018/TT-BGDĐT.",
        "Xây dựng hơn 540 câu hỏi tương tác thuộc 6 dạng trò chơi trực quan sinh động.",
        "Tích hợp 6 chuyên đề Kỹ năng sống & Khung năng lực Công dân số theo Thông tư 02/2025/TT-BGDĐT.",
        "Trang bị hệ thống Vườn Thú Cưng tiến hóa 4 cấp, 22 huy hiệu thành tích, giọng đọc song ngữ và Góc Phụ Huynh."
      ]
    },
    {
      phase: "Giai đoạn 2",
      version: "v1.5",
      status: "next",
      title: "Mở rộng Thử thách & Cá nhân hóa lộ trình",
      items: [
        "Bổ sung kho đề ôn tập giữa kỳ, cuối kỳ và các bài luyện tư duy Toán - Tiếng Việt nâng cao.",
        "Thêm tính năng nhật ký học tập theo tuần và gợi ý chặng ôn tập dựa trên câu bé hay nhầm.",
        "Nâng cấp bộ sưu tập phụ kiện trang trí cho thú cưng và phòng học trên đảo.",
        "Mở rộng kho phát âm mẫu Tiếng Anh theo từng chủ đề giao tiếp tiểu học."
      ]
    },
    {
      phase: "Giai đoạn 3",
      version: "v2.0",
      status: "future",
      title: "Hệ sinh thái Học tập Kết nối & Sáng tạo",
      items: [
        "Thử thách tuần an toàn cùng bạn bè với bảng thi đua khích lệ lành mạnh.",
        "Phòng thực hành lập trình kéo-thả trực quan mô phỏng khối lệnh cho học sinh Lớp 3–5.",
        "Báo cáo tiến bộ chi tiết cho phụ huynh và đồng bộ dữ liệu đa thiết bị tiện lợi.",
        "Kho truyện tranh tương tác về an toàn số, môi trường và lịch sử Việt Nam."
      ]
    }
  ],

  curriculumStandard: {
    legalBasis: [
      {
        code: "Thông tư 32/2018/TT-BGDĐT",
        title: "Chương trình Giáo dục phổ thông cấp Tiểu học",
        summary: "Áp dụng chung kiến thức cốt lõi của cả 3 bộ SGK (Kết nối tri thức, Chân trời sáng tạo, Cánh diều), phát triển phẩm chất và năng lực toàn diện từ Lớp 1 đến Lớp 5."
      },
      {
        code: "Thông tư 02/2025/TT-BGDĐT",
        title: "Khung năng lực số cho người học",
        summary: "Hình thành kỹ năng khai thác thông tin, giao tiếp lịch sự, bảo vệ dữ liệu cá nhân, nhận biết lừa đảo và sử dụng công nghệ an toàn, lành mạnh cho học sinh tiểu học."
      }
    ],
    gradeSubjects: [
      {
        grades: "Lớp 1 & Lớp 2",
        mandatory: [
          "Tiếng Việt",
          "Toán",
          "Tự nhiên và Xã hội",
          "Đạo đức",
          "Nghệ thuật (Âm nhạc, Mĩ thuật)",
          "Giáo dục thể chất",
          "Hoạt động trải nghiệm"
        ],
        optional: ["Tiếng Anh (Làm quen)"]
      },
      {
        grades: "Lớp 3",
        mandatory: [
          "Tiếng Việt",
          "Toán",
          "Ngoại ngữ 1 (Tiếng Anh)",
          "Tự nhiên và Xã hội",
          "Tin học và Công nghệ",
          "Đạo đức",
          "Nghệ thuật (Âm nhạc, Mĩ thuật)",
          "Giáo dục thể chất",
          "Hoạt động trải nghiệm"
        ],
        optional: []
      },
      {
        grades: "Lớp 4 & Lớp 5",
        mandatory: [
          "Tiếng Việt",
          "Toán",
          "Ngoại ngữ 1 (Tiếng Anh)",
          "Khoa học",
          "Lịch sử và Địa lí",
          "Tin học và Công nghệ",
          "Đạo đức",
          "Nghệ thuật (Âm nhạc, Mĩ thuật)",
          "Giáo dục thể chất",
          "Hoạt động trải nghiệm"
        ],
        optional: []
      }
    ],
    digitalCompetencyPillars: [
      "Khai thác dữ liệu và thông tin an toàn, kiểm chứng nguồn tin phù hợp lứa tuổi.",
      "Giao tiếp và hợp tác lịch sự, tôn trọng người khác trên môi trường số.",
      "Sáng tạo nội dung số lành mạnh và tôn trọng bản quyền tác giả.",
      "An toàn số: bảo vệ mật khẩu, thông tin cá nhân, tránh đường link lạ và cân bằng thời gian dùng màn hình.",
      "Giải quyết vấn đề bằng tư duy thuật toán trực quan và công cụ học tập số."
    ]
  },

  placementQuiz: [
    {
      gradeLevel: 1,
      prompt: "Ở Lớp 1, phép tính nào dưới đây cho kết quả đúng: 12 + 5 = ?",
      options: ["16", "17", "18", "15"],
      answer: 1,
      explain: "12 cộng thêm 5 bằng 17. Nếu trả lời đúng câu này, bé đã sẵn sàng từ Lớp 1 trở lên!"
    },
    {
      gradeLevel: 2,
      prompt: "Tính nhanh kết quả phép tính Lớp 2: 5 × 6 + 15 = ?",
      options: ["40", "45", "50", "35"],
      answer: 1,
      explain: "5 × 6 = 30, sau đó 30 + 15 = 45. Tuyệt vời lắm!"
    },
    {
      gradeLevel: 3,
      prompt: "Một mảnh vườn hình vuông có cạnh dài 8 cm. Chu vi hình vuông đó là bao nhiêu?",
      options: ["16 cm", "24 cm", "32 cm", "64 cm"],
      answer: 2,
      explain: "Chu vi hình vuông bằng độ dài một cạnh nhân với 4: 8 × 4 = 32 cm."
    },
    {
      gradeLevel: 4,
      prompt: "Trung bình cộng của ba số 18, 24 và 30 là số nào?",
      options: ["22", "24", "26", "72"],
      answer: 1,
      explain: "Tổng ba số là 18 + 24 + 30 = 72. Trung bình cộng là 72 : 3 = 24."
    },
    {
      gradeLevel: 5,
      prompt: "Lớp 5A có 40 học sinh, trong đó 25% là học sinh tham gia câu lạc bộ Cờ vua. Hỏi có bao nhiêu bạn tham gia?",
      options: ["8 bạn", "10 bạn", "12 bạn", "15 bạn"],
      answer: 1,
      explain: "25% của 40 là 40 × 25 : 100 = 10 bạn. Rất xuất sắc!"
    }
  ]
};
