// Gói mở rộng 50 màn chơi (thêm các màn 21..50, Chặng 3-4-5) cho:
// - Đảo 00: Vịnh Rái Cá (G00_L21..L50)
// - Đảo 01: Vườn Cà Rốt (G01_L21..L50)
// - Đảo 02: Xưởng Bóng Bay (G02_L21..L50)
(() => {
 const EXTRA_00_50 = [
 {
  "code": "G00_L21",
  "num": 21,
  "stage": 3,
  "isSafeIntro": true,
  "origin": "new",
  "title": "Vịnh Hải Lưu Ấm",
  "goal": "Đưa toàn bộ 36 rái cá (6 bè) về bến bằng tàu 12 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 8+4, 7+5, 6+6 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S3_L21",
  "skillLabel": "Mở đầu Chặng 3 mở rộng: ghép cặp tròn 12 chỗ qua dòng hải lưu ấm",
  "novelty": "Chặng 3: 6 bè trên tàu 12 chỗ (8+4, 7+5, 6+6), 2 xoáy & 1 bãi cạn",
  "winRule": "Đưa toàn bộ 36 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (8+4, 7+5, 6+6) và giữ đủ 3 tim",
  "seed": 1021,
  "signature": "G00_SIG_21_CAP12_R6_H2",
  "config": {
   "cap": 12,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 245,
     "name": "BẾN HẢI ĐĂNG",
     "tideRule": "any"
    }
   ],
   "rafts": [
    [
     205,
     185,
     5
    ],
    [
     455,
     180,
     7
    ],
    [
     745,
     185,
     4
    ],
    [
     225,
     540,
     8
    ],
    [
     535,
     545,
     6
    ],
    [
     875,
     495,
     6
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 82,
     "vy": 8,
     "label": "Hải lưu Bắc"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 20,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 0
   }
  }
 },
 {
  "code": "G00_L22",
  "num": 22,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Kênh Bãi Đá Nhỏ",
  "goal": "Đưa toàn bộ 39 rái cá (6 bè) về bến bằng tàu 13 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 9+4, 8+5, 7+6 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S3_L22",
  "skillLabel": "Ghép cặp tròn 13 chỗ (6+7, 5+8, 4+9) phối hợp 2 bến đón",
  "novelty": "Chặng 3: 6 bè trên tàu 13 chỗ (9+4, 8+5, 7+6), 2 xoáy & 1 bãi cạn",
  "winRule": "Đưa toàn bộ 39 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (9+4, 8+5, 7+6) và giữ đủ 3 tim",
  "seed": 1022,
  "signature": "G00_SIG_22_CAP13_R6_H2",
  "config": {
   "cap": 13,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     205,
     185,
     6
    ],
    [
     455,
     180,
     7
    ],
    [
     745,
     185,
     5
    ],
    [
     225,
     540,
     8
    ],
    [
     535,
     545,
     4
    ],
    [
     875,
     495,
     9
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 82,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -82,
     "vy": -8,
     "label": "Hải lưu Nam"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 20,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 2
   }
  }
 },
 {
  "code": "G00_L23",
  "num": 23,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Eo Biển Nắng Sớm",
  "goal": "Đưa toàn bộ 42 rái cá (7 bè) về bến bằng tàu 14 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 9+5, 8+6, 7+4+3 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S3_L23",
  "skillLabel": "Kết hợp cặp đôi và bộ ba tròn 14 chỗ (5+9, 6+8, 3+4+7)",
  "novelty": "Chặng 3: 7 bè trên tàu 14 chỗ (9+5, 8+6, 7+4+3), 3 xoáy & 1 bãi cạn",
  "winRule": "Đưa toàn bộ 42 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (9+5, 8+6, 7+4+3) và giữ đủ 3 tim",
  "seed": 1023,
  "signature": "G00_SIG_23_CAP14_R7_H3",
  "config": {
   "cap": 14,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     180,
     5
    ],
    [
     445,
     180,
     9
    ],
    [
     735,
     185,
     6
    ],
    [
     220,
     545,
     8
    ],
    [
     520,
     545,
     3
    ],
    [
     835,
     535,
     4
    ],
    [
     945,
     355,
     7
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 82,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 82,
     "vy": -8,
     "label": "Hải lưu Nam"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 20,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 4
   }
  }
 },
 {
  "code": "G00_L24",
  "num": 24,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Luồng Cá Chuồn",
  "goal": "Đưa toàn bộ 42 rái cá (7 bè) về bến bằng tàu 14 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 10+4, 8+6, 5+5+4 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S3_L24",
  "skillLabel": "Né 2 bãi cạn luân phiên với bộ ba 4+5+5 và cặp 6+8, 4+10",
  "novelty": "Chặng 3: 7 bè trên tàu 14 chỗ (10+4, 8+6, 5+5+4), 3 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 42 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (10+4, 8+6, 5+5+4) và giữ đủ 3 tim",
  "seed": 1024,
  "signature": "G00_SIG_24_CAP14_R7_H3",
  "config": {
   "cap": 14,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     180,
     4
    ],
    [
     445,
     180,
     5
    ],
    [
     735,
     185,
     5
    ],
    [
     220,
     545,
     6
    ],
    [
     520,
     545,
     8
    ],
    [
     835,
     535,
     4
    ],
    [
     945,
     355,
     10
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 82,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -82,
     "vy": -8,
     "label": "Hải lưu Nam"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 20,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 0
   }
  }
 },
 {
  "code": "G00_L25",
  "num": 25,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vũng Tàu Thuyền Buồm",
  "goal": "Đưa toàn bộ 45 rái cá (7 bè) về bến bằng tàu 15 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 9+6, 8+7, 7+5+3 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S3_L25",
  "skillLabel": "Tổ hợp 15 chỗ (7+8, 6+9, 3+5+7) giữa 3 xoáy và 2 đá ngầm",
  "novelty": "Chặng 3: 7 bè trên tàu 15 chỗ (9+6, 8+7, 7+5+3), 3 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 45 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (9+6, 8+7, 7+5+3) và giữ đủ 3 tim",
  "seed": 1025,
  "signature": "G00_SIG_25_CAP15_R7_H3",
  "config": {
   "cap": 15,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     180,
     7
    ],
    [
     445,
     180,
     8
    ],
    [
     735,
     185,
     6
    ],
    [
     220,
     545,
     9
    ],
    [
     520,
     545,
     3
    ],
    [
     835,
     535,
     5
    ],
    [
     945,
     355,
     7
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 82,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 82,
     "vy": -8,
     "label": "Hải lưu Nam"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 20,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 2
   }
  }
 },
 {
  "code": "G00_L26",
  "num": 26,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hải Trình Ba Bè",
  "goal": "Đưa toàn bộ 45 rái cá (8 bè) về bến bằng tàu 15 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 13+2, 8+4+3, 6+5+4 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S3_L26",
  "skillLabel": "Xử lý bè lớn 13 bạn cùng 2 cụm ba bè tròn 15 (4+5+6, 3+4+8)",
  "novelty": "Chặng 3: 8 bè trên tàu 15 chỗ (13+2, 8+4+3, 6+5+4), 3 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 45 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (13+2, 8+4+3, 6+5+4) và giữ đủ 3 tim",
  "seed": 1026,
  "signature": "G00_SIG_26_CAP15_R8_H3",
  "config": {
   "cap": 15,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     4
    ],
    [
     435,
     175,
     5
    ],
    [
     685,
     175,
     6
    ],
    [
     905,
     185,
     3
    ],
    [
     215,
     545,
     4
    ],
    [
     475,
     545,
     8
    ],
    [
     755,
     540,
     2
    ],
    [
     945,
     360,
     13
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 82,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -82,
     "vy": -8,
     "label": "Hải lưu Nam"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 20,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 4
   }
  }
 },
 {
  "code": "G00_L27",
  "num": 27,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bãi Cạn Đổi Pha",
  "goal": "Đưa toàn bộ 48 rái cá (7 bè) về bến bằng tàu 16 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 11+5, 9+7, 6+6+4 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S3_L27",
  "skillLabel": "Ghép 16 chỗ (7+9, 5+11, 4+6+6) qua 2 bãi cạn đổi pha triều",
  "novelty": "Chặng 3: 7 bè trên tàu 16 chỗ (11+5, 9+7, 6+6+4), 3 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 48 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (11+5, 9+7, 6+6+4) và giữ đủ 3 tim",
  "seed": 1027,
  "signature": "G00_SIG_27_CAP16_R7_H3",
  "config": {
   "cap": 16,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     180,
     7
    ],
    [
     445,
     180,
     9
    ],
    [
     735,
     185,
     5
    ],
    [
     220,
     545,
     11
    ],
    [
     520,
     545,
     4
    ],
    [
     835,
     535,
     6
    ],
    [
     945,
     355,
     6
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 82,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 82,
     "vy": -8,
     "label": "Hải lưu Nam"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 20,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 0
   }
  }
 },
 {
  "code": "G00_L28",
  "num": 28,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cửa Vịnh Ngọc Trai",
  "goal": "Đưa toàn bộ 48 rái cá (8 bè) về bến bằng tàu 16 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 9+4+3, 8+8, 6+5+5 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S3_L28",
  "skillLabel": "8 bè rái cá gom tròn 3 chuyến 16 (5+5+6, 8+8, 3+4+9)",
  "novelty": "Chặng 3: 8 bè trên tàu 16 chỗ (9+4+3, 8+8, 6+5+5), 3 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 48 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (9+4+3, 8+8, 6+5+5) và giữ đủ 3 tim",
  "seed": 1028,
  "signature": "G00_SIG_28_CAP16_R8_H3",
  "config": {
   "cap": 16,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     5
    ],
    [
     435,
     175,
     5
    ],
    [
     685,
     175,
     6
    ],
    [
     905,
     185,
     8
    ],
    [
     215,
     545,
     8
    ],
    [
     475,
     545,
     3
    ],
    [
     755,
     540,
     4
    ],
    [
     945,
     360,
     9
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 82,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -82,
     "vy": -8,
     "label": "Hải lưu Nam"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 20,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 2
   }
  }
 },
 {
  "code": "G00_L29",
  "num": 29,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Sóng Lừng Bến Bắc",
  "goal": "Đưa toàn bộ 51 rái cá (7 bè) về bến bằng tàu 17 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 11+6, 9+8, 8+5+4 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S3_L29",
  "skillLabel": "Phối hợp dòng chảy mạnh với tổ hợp 17 chỗ (8+9, 6+11, 4+5+8)",
  "novelty": "Chặng 3: 7 bè trên tàu 17 chỗ (11+6, 9+8, 8+5+4), 3 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 51 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (11+6, 9+8, 8+5+4) và giữ đủ 3 tim",
  "seed": 1029,
  "signature": "G00_SIG_29_CAP17_R7_H3",
  "config": {
   "cap": 17,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     180,
     8
    ],
    [
     445,
     180,
     9
    ],
    [
     735,
     185,
     6
    ],
    [
     220,
     545,
     11
    ],
    [
     520,
     545,
     4
    ],
    [
     835,
     535,
     5
    ],
    [
     945,
     355,
     8
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 82,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 82,
     "vy": -8,
     "label": "Hải lưu Nam"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 20,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 4
   }
  }
 },
 {
  "code": "G00_L30",
  "num": 30,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đảo Rái Cá Xanh",
  "goal": "Đưa toàn bộ 54 rái cá (7 bè) về bến bằng tàu 18 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 11+7, 9+9, 7+6+5 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S3_L30",
  "skillLabel": "Chốt Chặng 3: đại tàu 18 chỗ cứu 54 bạn trong 3 chuyến tròn",
  "novelty": "Chặng 3: 7 bè trên tàu 18 chỗ (11+7, 9+9, 7+6+5), 3 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 54 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (11+7, 9+9, 7+6+5) và giữ đủ 3 tim",
  "seed": 1030,
  "signature": "G00_SIG_30_CAP18_R7_H3",
  "config": {
   "cap": 18,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     180,
     9
    ],
    [
     445,
     180,
     9
    ],
    [
     735,
     185,
     7
    ],
    [
     220,
     545,
     11
    ],
    [
     520,
     545,
     5
    ],
    [
     835,
     535,
     6
    ],
    [
     945,
     355,
     7
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 82,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -82,
     "vy": -8,
     "label": "Hải lưu Nam"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 20,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 0
   }
  }
 },
 {
  "code": "G00_L31",
  "num": 31,
  "stage": 4,
  "isSafeIntro": true,
  "origin": "new",
  "title": "Khởi Hành Triều Cường",
  "goal": "Đưa toàn bộ 56 rái cá (8 bè) về bến bằng tàu 14 chỗ trong 4 chuyến",
  "hint": "Gợi ý ghép nhóm: 10+4, 9+5, 8+6, 7+7 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S4_L31",
  "skillLabel": "Mở đầu Chặng 4: 8 bè 56 bạn chia 4 chuyến tròn 14 chỗ qua triều cường",
  "novelty": "Chặng 4: 8 bè trên tàu 14 chỗ (10+4, 9+5, 8+6, 7+7), 2 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 56 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu (10+4, 9+5, 8+6, 7+7) và giữ đủ 3 tim",
  "seed": 1031,
  "signature": "G00_SIG_31_CAP14_R8_H2",
  "config": {
   "cap": 14,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     6
    ],
    [
     435,
     175,
     8
    ],
    [
     685,
     175,
     5
    ],
    [
     905,
     185,
     9
    ],
    [
     215,
     545,
     4
    ],
    [
     475,
     545,
     10
    ],
    [
     755,
     540,
     7
    ],
    [
     945,
     360,
     7
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 90,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 90,
     "vy": -8,
     "label": "Hải lưu Nam"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 19,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 2
   }
  }
 },
 {
  "code": "G00_L32",
  "num": 32,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vòng Xoáy Đôi Đảo",
  "goal": "Đưa toàn bộ 60 rái cá (8 bè) về bến bằng tàu 15 chỗ trong 4 chuyến",
  "hint": "Gợi ý ghép nhóm: 11+4, 10+5, 9+6, 8+7 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S4_L32",
  "skillLabel": "8 bè chia 4 cặp tròn 15 (7+8, 6+9, 5+10, 4+11) qua 3 xoáy",
  "novelty": "Chặng 4: 8 bè trên tàu 15 chỗ (11+4, 10+5, 9+6, 8+7), 3 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 60 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu (11+4, 10+5, 9+6, 8+7) và giữ đủ 3 tim",
  "seed": 1032,
  "signature": "G00_SIG_32_CAP15_R8_H3",
  "config": {
   "cap": 15,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     7
    ],
    [
     435,
     175,
     8
    ],
    [
     685,
     175,
     6
    ],
    [
     905,
     185,
     9
    ],
    [
     215,
     545,
     5
    ],
    [
     475,
     545,
     10
    ],
    [
     755,
     540,
     4
    ],
    [
     945,
     360,
     11
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 90,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -90,
     "vy": -8,
     "label": "Hải lưu Nam"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 19,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 4
   }
  }
 },
 {
  "code": "G00_L33",
  "num": 33,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Kênh Đá Ngầm Kép",
  "goal": "Đưa toàn bộ 45 rái cá (8 bè) về bến bằng tàu 15 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 9+6, 7+5+3, 6+5+4 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S4_L33",
  "skillLabel": "8 bè chia 3 chuyến tròn 15 (4+5+6, 3+5+7, 6+9) qua kênh đá ngầm",
  "novelty": "Chặng 4: 8 bè trên tàu 15 chỗ (9+6, 7+5+3, 6+5+4), 3 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 45 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (9+6, 7+5+3, 6+5+4) và giữ đủ 3 tim",
  "seed": 1033,
  "signature": "G00_SIG_33_CAP15_R8_H3",
  "config": {
   "cap": 15,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     4
    ],
    [
     435,
     175,
     5
    ],
    [
     685,
     175,
     6
    ],
    [
     905,
     185,
     3
    ],
    [
     215,
     545,
     5
    ],
    [
     475,
     545,
     7
    ],
    [
     755,
     540,
     6
    ],
    [
     945,
     360,
     9
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 90,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 90,
     "vy": -8,
     "label": "Hải lưu Nam"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 19,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 0
   }
  }
 },
 {
  "code": "G00_L34",
  "num": 34,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Dòng Xoáy Ngược Chiều",
  "goal": "Đưa toàn bộ 64 rái cá (8 bè) về bến bằng tàu 16 chỗ trong 4 chuyến",
  "hint": "Gợi ý ghép nhóm: 12+4, 11+5, 10+6, 9+7 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S4_L34",
  "skillLabel": "Vượt 3 dòng hải lưu chéo gom 4 cặp tròn 16 chỗ",
  "novelty": "Chặng 4: 8 bè trên tàu 16 chỗ (12+4, 11+5, 10+6, 9+7), 3 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 64 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu (12+4, 11+5, 10+6, 9+7) và giữ đủ 3 tim",
  "seed": 1034,
  "signature": "G00_SIG_34_CAP16_R8_H3",
  "config": {
   "cap": 16,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     7
    ],
    [
     435,
     175,
     9
    ],
    [
     685,
     175,
     5
    ],
    [
     905,
     185,
     11
    ],
    [
     215,
     545,
     6
    ],
    [
     475,
     545,
     10
    ],
    [
     755,
     540,
     4
    ],
    [
     945,
     360,
     12
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 90,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -90,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 84,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 19,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 2
   }
  }
 },
 {
  "code": "G00_L35",
  "num": 35,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bến Cảng Mùa Gió",
  "goal": "Đưa toàn bộ 48 rái cá (8 bè) về bến bằng tàu 16 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 8+8, 7+6+3, 7+5+4 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S4_L35",
  "skillLabel": "Tổ hợp 16 chỗ (4+5+7, 3+6+7, 8+8) giữa gió mạnh và 2 bãi cạn",
  "novelty": "Chặng 4: 8 bè trên tàu 16 chỗ (8+8, 7+6+3, 7+5+4), 3 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 48 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (8+8, 7+6+3, 7+5+4) và giữ đủ 3 tim",
  "seed": 1035,
  "signature": "G00_SIG_35_CAP16_R8_H3",
  "config": {
   "cap": 16,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     4
    ],
    [
     435,
     175,
     5
    ],
    [
     685,
     175,
     7
    ],
    [
     905,
     185,
     3
    ],
    [
     215,
     545,
     6
    ],
    [
     475,
     545,
     7
    ],
    [
     755,
     540,
     8
    ],
    [
     945,
     360,
     8
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 90,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 90,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 84,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 830,
     "y": 410,
     "w": 72,
     "h": 68,
     "blockAt": "low",
     "name": "Bãi cạn Nam"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 19,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 4
   }
  }
 },
 {
  "code": "G00_L36",
  "num": 36,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Eo Biển Sương Mù",
  "goal": "Đưa toàn bộ 68 rái cá (9 bè) về bến bằng tàu 17 chỗ trong 4 chuyến",
  "hint": "Gợi ý ghép nhóm: 12+5, 11+6, 9+8, 7+6+4 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S4_L36",
  "skillLabel": "9 bè rái cá (68 bạn) vượt 4 xoáy nước trong 4 chuyến tròn 17",
  "novelty": "Chặng 4: 9 bè trên tàu 17 chỗ (12+5, 11+6, 9+8, 7+6+4), 4 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 68 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu (12+5, 11+6, 9+8, 7+6+4) và giữ đủ 3 tim",
  "seed": 1036,
  "signature": "G00_SIG_36_CAP17_R9_H4",
  "config": {
   "cap": 17,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     8
    ],
    [
     430,
     175,
     9
    ],
    [
     670,
     175,
     6
    ],
    [
     900,
     180,
     11
    ],
    [
     215,
     550,
     5
    ],
    [
     465,
     550,
     12
    ],
    [
     730,
     545,
     4
    ],
    [
     945,
     360,
     6
    ],
    [
     160,
     270,
     7
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ],
    [
     640,
     420,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 90,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -90,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 84,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 19,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 0
   }
  }
 },
 {
  "code": "G00_L37",
  "num": 37,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cảng San Hô Đỏ",
  "goal": "Đưa toàn bộ 51 rái cá (8 bè) về bến bằng tàu 17 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 9+8, 7+6+4, 7+5+5 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S4_L37",
  "skillLabel": "8 bè 51 bạn ghép 3 chuyến tròn 17 (5+5+7, 4+6+7, 8+9)",
  "novelty": "Chặng 4: 8 bè trên tàu 17 chỗ (9+8, 7+6+4, 7+5+5), 4 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 51 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (9+8, 7+6+4, 7+5+5) và giữ đủ 3 tim",
  "seed": 1037,
  "signature": "G00_SIG_37_CAP17_R8_H4",
  "config": {
   "cap": 17,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     5
    ],
    [
     435,
     175,
     5
    ],
    [
     685,
     175,
     7
    ],
    [
     905,
     185,
     4
    ],
    [
     215,
     545,
     6
    ],
    [
     475,
     545,
     7
    ],
    [
     755,
     540,
     8
    ],
    [
     945,
     360,
     9
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 90,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 90,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 84,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 830,
     "y": 410,
     "w": 72,
     "h": 68,
     "blockAt": "low",
     "name": "Bãi cạn Nam"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 19,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 2
   }
  }
 },
 {
  "code": "G00_L38",
  "num": 38,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vùng Biển Hải Cẩu",
  "goal": "Đưa toàn bộ 72 rái cá (9 bè) về bến bằng tàu 18 chỗ trong 4 chuyến",
  "hint": "Gợi ý ghép nhóm: 12+6, 11+7, 10+8, 7+6+5 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S4_L38",
  "skillLabel": "9 bè 72 bạn vượt 3 bãi cạn và 4 xoáy trong 4 chuyến tròn 18",
  "novelty": "Chặng 4: 9 bè trên tàu 18 chỗ (12+6, 11+7, 10+8, 7+6+5), 4 xoáy & 3 bãi cạn",
  "winRule": "Đưa toàn bộ 72 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu (12+6, 11+7, 10+8, 7+6+5) và giữ đủ 3 tim",
  "seed": 1038,
  "signature": "G00_SIG_38_CAP18_R9_H4",
  "config": {
   "cap": 18,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     7
    ],
    [
     430,
     175,
     11
    ],
    [
     670,
     175,
     8
    ],
    [
     900,
     180,
     10
    ],
    [
     215,
     550,
     6
    ],
    [
     465,
     550,
     12
    ],
    [
     730,
     545,
     5
    ],
    [
     945,
     360,
     6
    ],
    [
     160,
     270,
     7
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ],
    [
     640,
     420,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 90,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -90,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 84,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    },
    {
     "x": 605,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Đá nổi Giữa"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 19,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 4
   }
  }
 },
 {
  "code": "G00_L39",
  "num": 39,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hành Lang Sóng Ngầm",
  "goal": "Đưa toàn bộ 54 rái cá (8 bè) về bến bằng tàu 18 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 9+9, 8+6+4, 7+6+5 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S4_L39",
  "skillLabel": "8 bè 54 bạn vượt 4 xoáy và 3 bãi cạn trong 3 chuyến tròn 18",
  "novelty": "Chặng 4: 8 bè trên tàu 18 chỗ (9+9, 8+6+4, 7+6+5), 4 xoáy & 3 bãi cạn",
  "winRule": "Đưa toàn bộ 54 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (9+9, 8+6+4, 7+6+5) và giữ đủ 3 tim",
  "seed": 1039,
  "signature": "G00_SIG_39_CAP18_R8_H4",
  "config": {
   "cap": 18,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     4
    ],
    [
     435,
     175,
     6
    ],
    [
     685,
     175,
     8
    ],
    [
     905,
     185,
     5
    ],
    [
     215,
     545,
     6
    ],
    [
     475,
     545,
     7
    ],
    [
     755,
     540,
     9
    ],
    [
     945,
     360,
     9
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 90,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 90,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 84,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 830,
     "y": 410,
     "w": 72,
     "h": 68,
     "blockAt": "low",
     "name": "Bãi cạn Nam"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 19,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 0
   }
  }
 },
 {
  "code": "G00_L40",
  "num": 40,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đại Hải Trình Bốn",
  "goal": "Đưa toàn bộ 76 rái cá (9 bè) về bến bằng tàu 19 chỗ trong 4 chuyến",
  "hint": "Gợi ý ghép nhóm: 13+6, 12+7, 11+8, 8+6+5 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S4_L40",
  "skillLabel": "Chốt Chặng 4: đại tàu 19 chỗ cứu 76 bạn trong 4 chuyến vừa khít",
  "novelty": "Chặng 4: 9 bè trên tàu 19 chỗ (13+6, 12+7, 11+8, 8+6+5), 4 xoáy & 3 bãi cạn",
  "winRule": "Đưa toàn bộ 76 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu (13+6, 12+7, 11+8, 8+6+5) và giữ đủ 3 tim",
  "seed": 1040,
  "signature": "G00_SIG_40_CAP19_R9_H4",
  "config": {
   "cap": 19,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     8
    ],
    [
     430,
     175,
     11
    ],
    [
     670,
     175,
     7
    ],
    [
     900,
     180,
     12
    ],
    [
     215,
     550,
     6
    ],
    [
     465,
     550,
     13
    ],
    [
     730,
     545,
     5
    ],
    [
     945,
     360,
     6
    ],
    [
     160,
     270,
     8
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 90,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -90,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 84,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 830,
     "y": 410,
     "w": 72,
     "h": 68,
     "blockAt": "low",
     "name": "Bãi cạn Nam"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 19,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 2
   }
  }
 },
 {
  "code": "G00_L41",
  "num": 41,
  "stage": 5,
  "isSafeIntro": true,
  "origin": "new",
  "title": "Cửa Biển Huyền Thoại",
  "goal": "Đưa toàn bộ 64 rái cá (9 bè) về bến bằng tàu 16 chỗ trong 4 chuyến",
  "hint": "Gợi ý ghép nhóm: 11+5, 10+6, 9+7, 7+5+4 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S5_L41",
  "skillLabel": "Mở đầu Chặng 5: 9 bè 64 bạn chia 4 chuyến tròn 16 chỗ",
  "novelty": "Chặng 5: 9 bè trên tàu 16 chỗ (11+5, 10+6, 9+7, 7+5+4), 3 xoáy & 2 bãi cạn",
  "winRule": "Đưa toàn bộ 64 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu (11+5, 10+6, 9+7, 7+5+4) và giữ đủ 3 tim",
  "seed": 1041,
  "signature": "G00_SIG_41_CAP16_R9_H3",
  "config": {
   "cap": 16,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     6
    ],
    [
     430,
     175,
     10
    ],
    [
     670,
     175,
     7
    ],
    [
     900,
     180,
     9
    ],
    [
     215,
     550,
     5
    ],
    [
     465,
     550,
     11
    ],
    [
     730,
     545,
     4
    ],
    [
     945,
     360,
     5
    ],
    [
     160,
     270,
     7
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 98,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 98,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 90,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 18,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 4
   }
  }
 },
 {
  "code": "G00_L42",
  "num": 42,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vịnh Xoáy Ngũ Hành",
  "goal": "Đưa toàn bộ 68 rái cá (9 bè) về bến bằng tàu 17 chỗ trong 4 chuyến",
  "hint": "Gợi ý ghép nhóm: 12+5, 11+6, 10+7, 7+6+4 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S5_L42",
  "skillLabel": "Vượt 4 xoáy và 3 đá ngầm gom 4 chuyến tròn 17 chỗ",
  "novelty": "Chặng 5: 9 bè trên tàu 17 chỗ (12+5, 11+6, 10+7, 7+6+4), 4 xoáy & 3 bãi cạn",
  "winRule": "Đưa toàn bộ 68 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu (12+5, 11+6, 10+7, 7+6+4) và giữ đủ 3 tim",
  "seed": 1042,
  "signature": "G00_SIG_42_CAP17_R9_H4",
  "config": {
   "cap": 17,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     7
    ],
    [
     430,
     175,
     10
    ],
    [
     670,
     175,
     6
    ],
    [
     900,
     180,
     11
    ],
    [
     215,
     550,
     5
    ],
    [
     465,
     550,
     12
    ],
    [
     730,
     545,
     4
    ],
    [
     945,
     360,
     6
    ],
    [
     160,
     270,
     7
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ],
    [
     640,
     420,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 98,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -98,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 90,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    },
    {
     "x": 605,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Đá nổi Giữa"
    }
   ],
   "pearls": [
    [
     285,
     270
    ],
    [
     800,
     440
    ]
   ],
   "tide": {
    "cycle": 18,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 0
   }
  }
 },
 {
  "code": "G00_L43",
  "num": 43,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Lạch Thủy Triều Đêm",
  "goal": "Đưa toàn bộ 54 rái cá (8 bè) về bến bằng tàu 18 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 10+8, 8+6+4, 7+6+5 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S5_L43",
  "skillLabel": "8 bè 54 bạn ghép chuẩn 3 chuyến 18 (5+6+7, 8+10, 4+6+8)",
  "novelty": "Chặng 5: 8 bè trên tàu 18 chỗ (10+8, 8+6+4, 7+6+5), 4 xoáy & 3 bãi cạn",
  "winRule": "Đưa toàn bộ 54 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (10+8, 8+6+4, 7+6+5) và giữ đủ 3 tim",
  "seed": 1043,
  "signature": "G00_SIG_43_CAP18_R8_H4",
  "config": {
   "cap": 18,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     5
    ],
    [
     435,
     175,
     6
    ],
    [
     685,
     175,
     7
    ],
    [
     905,
     185,
     8
    ],
    [
     215,
     545,
     10
    ],
    [
     475,
     545,
     4
    ],
    [
     755,
     540,
     6
    ],
    [
     945,
     360,
     8
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 98,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 98,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 90,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 830,
     "y": 410,
     "w": 72,
     "h": 68,
     "blockAt": "low",
     "name": "Bãi cạn Nam"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 18,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 2
   }
  }
 },
 {
  "code": "G00_L44",
  "num": 44,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Sóng Cồn Bến Đông",
  "goal": "Đưa toàn bộ 72 rái cá (9 bè) về bến bằng tàu 18 chỗ trong 4 chuyến",
  "hint": "Gợi ý ghép nhóm: 13+5, 12+6, 11+7, 8+6+4 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S5_L44",
  "skillLabel": "9 bè 72 bạn: ghép cặp đôi 7+11, 5+13, 6+12 và bộ ba 4+6+8",
  "novelty": "Chặng 5: 9 bè trên tàu 18 chỗ (13+5, 12+6, 11+7, 8+6+4), 4 xoáy & 3 bãi cạn",
  "winRule": "Đưa toàn bộ 72 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu (13+5, 12+6, 11+7, 8+6+4) và giữ đủ 3 tim",
  "seed": 1044,
  "signature": "G00_SIG_44_CAP18_R9_H4",
  "config": {
   "cap": 18,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     7
    ],
    [
     430,
     175,
     11
    ],
    [
     670,
     175,
     5
    ],
    [
     900,
     180,
     13
    ],
    [
     215,
     550,
     6
    ],
    [
     465,
     550,
     12
    ],
    [
     730,
     545,
     4
    ],
    [
     945,
     360,
     6
    ],
    [
     160,
     270,
     8
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 98,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -98,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 90,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 830,
     "y": 410,
     "w": 72,
     "h": 68,
     "blockAt": "low",
     "name": "Bãi cạn Nam"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 18,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 4
   }
  }
 },
 {
  "code": "G00_L45",
  "num": 45,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bão Biển Phương Nam",
  "goal": "Đưa toàn bộ 76 rái cá (9 bè) về bến bằng tàu 19 chỗ trong 4 chuyến",
  "hint": "Gợi ý ghép nhóm: 14+5, 13+6, 11+8, 8+7+4 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S5_L45",
  "skillLabel": "9 bè 76 bạn vượt bão biển với 1 Ngọc khiên duy nhất",
  "novelty": "Chặng 5: 9 bè trên tàu 19 chỗ (14+5, 13+6, 11+8, 8+7+4), 4 xoáy & 3 bãi cạn",
  "winRule": "Đưa toàn bộ 76 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu (14+5, 13+6, 11+8, 8+7+4) và giữ đủ 3 tim",
  "seed": 1045,
  "signature": "G00_SIG_45_CAP19_R9_H4",
  "config": {
   "cap": 19,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     8
    ],
    [
     430,
     175,
     11
    ],
    [
     670,
     175,
     6
    ],
    [
     900,
     180,
     13
    ],
    [
     215,
     550,
     5
    ],
    [
     465,
     550,
     14
    ],
    [
     730,
     545,
     4
    ],
    [
     945,
     360,
     7
    ],
    [
     160,
     270,
     8
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 98,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 98,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 90,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 830,
     "y": 410,
     "w": 72,
     "h": 68,
     "blockAt": "low",
     "name": "Bãi cạn Nam"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 18,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 0
   }
  }
 },
 {
  "code": "G00_L46",
  "num": 46,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mê Cung Đá San Hô",
  "goal": "Đưa toàn bộ 57 rái cá (8 bè) về bến bằng tàu 19 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 10+9, 7+7+5, 7+6+6 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S5_L46",
  "skillLabel": "8 bè 57 bạn vượt mê cung san hô với 3 chuyến tròn 19",
  "novelty": "Chặng 5: 8 bè trên tàu 19 chỗ (10+9, 7+7+5, 7+6+6), 4 xoáy & 3 bãi cạn",
  "winRule": "Đưa toàn bộ 57 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (10+9, 7+7+5, 7+6+6) và giữ đủ 3 tim",
  "seed": 1046,
  "signature": "G00_SIG_46_CAP19_R8_H4",
  "config": {
   "cap": 19,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     5
    ],
    [
     435,
     175,
     7
    ],
    [
     685,
     175,
     7
    ],
    [
     905,
     185,
     6
    ],
    [
     215,
     545,
     6
    ],
    [
     475,
     545,
     7
    ],
    [
     755,
     540,
     9
    ],
    [
     945,
     360,
     10
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 98,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -98,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 90,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 830,
     "y": 410,
     "w": 72,
     "h": 68,
     "blockAt": "low",
     "name": "Bãi cạn Nam"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 18,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 2
   }
  }
 },
 {
  "code": "G00_L47",
  "num": 47,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hải Lưu Cuồng Phong",
  "goal": "Đưa toàn bộ 80 rái cá (9 bè) về bến bằng tàu 20 chỗ trong 4 chuyến",
  "hint": "Gợi ý ghép nhóm: 14+6, 13+7, 11+9, 8+7+5 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S5_L47",
  "skillLabel": "Đại tàu 20 chỗ cứu 80 rái cá qua 3 hải lưu cuồng phong",
  "novelty": "Chặng 5: 9 bè trên tàu 20 chỗ (14+6, 13+7, 11+9, 8+7+5), 4 xoáy & 3 bãi cạn",
  "winRule": "Đưa toàn bộ 80 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu (14+6, 13+7, 11+9, 8+7+5) và giữ đủ 3 tim",
  "seed": 1047,
  "signature": "G00_SIG_47_CAP20_R9_H4",
  "config": {
   "cap": 20,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     9
    ],
    [
     430,
     175,
     11
    ],
    [
     670,
     175,
     7
    ],
    [
     900,
     180,
     13
    ],
    [
     215,
     550,
     6
    ],
    [
     465,
     550,
     14
    ],
    [
     730,
     545,
     5
    ],
    [
     945,
     360,
     7
    ],
    [
     160,
     270,
     8
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 98,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 98,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 90,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 830,
     "y": 410,
     "w": 72,
     "h": 68,
     "blockAt": "low",
     "name": "Bãi cạn Nam"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 18,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 4
   }
  }
 },
 {
  "code": "G00_L48",
  "num": 48,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cảng Lớn Hoàng Hôn",
  "goal": "Đưa toàn bộ 60 rái cá (8 bè) về bến bằng tàu 20 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 12+8, 9+6+5, 7+7+6 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S5_L48",
  "skillLabel": "Đại tàu 20 chỗ đưa 60 bạn về cảng lớn trong 3 chuyến tròn",
  "novelty": "Chặng 5: 8 bè trên tàu 20 chỗ (12+8, 9+6+5, 7+7+6), 4 xoáy & 3 bãi cạn",
  "winRule": "Đưa toàn bộ 60 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (12+8, 9+6+5, 7+7+6) và giữ đủ 3 tim",
  "seed": 1048,
  "signature": "G00_SIG_48_CAP20_R8_H4",
  "config": {
   "cap": 20,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     6
    ],
    [
     435,
     175,
     7
    ],
    [
     685,
     175,
     7
    ],
    [
     905,
     185,
     5
    ],
    [
     215,
     545,
     6
    ],
    [
     475,
     545,
     9
    ],
    [
     755,
     540,
     8
    ],
    [
     945,
     360,
     12
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 98,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -98,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 90,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 830,
     "y": 410,
     "w": 72,
     "h": 68,
     "blockAt": "low",
     "name": "Bãi cạn Nam"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 18,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 0
   }
  }
 },
 {
  "code": "G00_L49",
  "num": 49,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Thử Thách Vịnh Rồng",
  "goal": "Đưa toàn bộ 60 rái cá (8 bè) về bến bằng tàu 20 chỗ trong 3 chuyến",
  "hint": "Gợi ý ghép nhóm: 12+8, 9+7+4, 9+6+5 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S5_L49",
  "skillLabel": "Tổ hợp 20 chỗ đa dạng (4+7+9, 5+6+9, 8+12) trước thềm chung kết",
  "novelty": "Chặng 5: 8 bè trên tàu 20 chỗ (12+8, 9+7+4, 9+6+5), 4 xoáy & 3 bãi cạn",
  "winRule": "Đưa toàn bộ 60 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu (12+8, 9+7+4, 9+6+5) và giữ đủ 3 tim",
  "seed": 1049,
  "signature": "G00_SIG_49_CAP20_R8_H4",
  "config": {
   "cap": 20,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     4
    ],
    [
     435,
     175,
     7
    ],
    [
     685,
     175,
     9
    ],
    [
     905,
     185,
     5
    ],
    [
     215,
     545,
     6
    ],
    [
     475,
     545,
     9
    ],
    [
     755,
     540,
     8
    ],
    [
     945,
     360,
     12
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 98,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": 98,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 90,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 830,
     "y": 410,
     "w": 72,
     "h": 68,
     "blockAt": "low",
     "name": "Bãi cạn Nam"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 18,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 2
   }
  }
 },
 {
  "code": "G00_L50",
  "num": 50,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đại Hội Rái Cá 50",
  "goal": "Đưa toàn bộ 80 rái cá (9 bè) về bến bằng tàu 20 chỗ trong 4 chuyến",
  "hint": "Gợi ý ghép nhóm: 14+6, 13+7, 12+8, 8+7+5 • Nhấn OK/Space để lướt qua xoáy nước",
  "skillTag": "G00_SKILL_S5_L50",
  "skillLabel": "Màn tổng kết 50: đại tàu 20 chỗ đưa 80 rái cá về bến an toàn tuyệt đối",
  "novelty": "Chặng 5: 9 bè trên tàu 20 chỗ (14+6, 13+7, 12+8, 8+7+5), 4 xoáy & 3 bãi cạn",
  "winRule": "Đưa toàn bộ 80 rái cá về bến an toàn trước khi hết 3 tim",
  "bonusRule": "Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu (14+6, 13+7, 12+8, 8+7+5) và giữ đủ 3 tim",
  "seed": 1050,
  "signature": "G00_SIG_50_CAP20_R9_H4",
  "config": {
   "cap": 20,
   "hp": 3,
   "boatStart": [
    145,
    395
   ],
   "docks": [
    {
     "id": "D1",
     "x": 1085,
     "y": 205,
     "name": "BẾN ĐÔNG BẮC",
     "tideRule": "any"
    },
    {
     "id": "D2",
     "x": 1075,
     "y": 515,
     "name": "BẾN SAN HÔ",
     "tideRule": "high"
    }
   ],
   "rafts": [
    [
     195,
     175,
     8
    ],
    [
     430,
     175,
     12
    ],
    [
     670,
     175,
     7
    ],
    [
     900,
     180,
     13
    ],
    [
     215,
     550,
     6
    ],
    [
     465,
     550,
     14
    ],
    [
     730,
     545,
     5
    ],
    [
     945,
     360,
     7
    ],
    [
     160,
     270,
     8
    ]
   ],
   "holes": [
    [
     545,
     355,
     38,
     36
    ],
    [
     735,
     355,
     38,
     36
    ],
    [
     825,
     290,
     32,
     30
    ],
    [
     445,
     300,
     34,
     32
    ]
   ],
   "currents": [
    {
     "x": 220,
     "y": 135,
     "w": 310,
     "h": 105,
     "vx": 98,
     "vy": 8,
     "label": "Hải lưu Bắc"
    },
    {
     "x": 260,
     "y": 475,
     "w": 530,
     "h": 105,
     "vx": -98,
     "vy": -8,
     "label": "Hải lưu Nam"
    },
    {
     "x": 560,
     "y": 310,
     "w": 280,
     "h": 95,
     "vx": 90,
     "vy": 10,
     "label": "Luồng Giữa"
    }
   ],
   "shoals": [
    {
     "x": 525,
     "y": 125,
     "w": 68,
     "h": 115,
     "blockAt": "low",
     "name": "Đá ngầm Bắc"
    },
    {
     "x": 830,
     "y": 410,
     "w": 72,
     "h": 68,
     "blockAt": "low",
     "name": "Bãi cạn Nam"
    },
    {
     "x": 315,
     "y": 425,
     "w": 72,
     "h": 64,
     "blockAt": "high",
     "name": "Rặng san hô Tây"
    }
   ],
   "pearls": [
    [
     285,
     270
    ]
   ],
   "tide": {
    "cycle": 18,
    "highRatio": 0.48,
    "warnRatio": 0.16,
    "lowRatio": 0.24,
    "riseRatio": 0.12,
    "phaseOffset": 4
   }
  }
 }
];

 const EXTRA_01_50 = [
 {
  "code": "G01_L21",
  "num": 21,
  "stage": 3,
  "isSafeIntro": true,
  "origin": "new",
  "title": "Khởi Động Vườn Mới",
  "goal": "Hoàn thành 1 đơn hàng (10 nông sản) trên 6 luống trong 100 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S3_L21",
  "skillLabel": "Mở đầu Chặng 3 mở rộng: điều phối Cà rốt và Bí đỏ trên 6 luống",
  "novelty": "Chặng 3: 6 luống, bể 12/16, bốc hơi 1.5/s, 1 đơn",
  "winRule": "Thu hoạch đủ 10 nông sản theo 1 đơn trong 100 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1121,
  "signature": "G01_SIG_21_6P_2C_TANK16_ORD1",
  "config": {
   "legacyMode": false,
   "plots": 6,
   "crops": [
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 35
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 35
    }
   ],
   "timeLimit": 100,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 12,
   "tankCap": 16,
   "waterPower": 70,
   "evapRate": 1.5,
   "drinkScale": 0.9,
   "wellRecharge": 0.22,
   "rainEvents": [
    {
     "start": 12,
     "duration": 6,
     "tankGain": 0.9,
     "plotGain": 12
    }
   ],
   "orders": [
    {
     "title": "Đơn Vườn Xuân",
     "req": {
      "carrot": 6,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L22",
  "num": 22,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Giữ Ẩm Mùa Bí",
  "goal": "Hoàn thành 2 đơn hàng (17 nông sản) trên 6 luống trong 105 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S3_L22",
  "skillLabel": "Kết hợp Cải xanh 3s gọi mưa combo nuôi Bí đỏ 7s",
  "novelty": "Chặng 3: 6 luống, bể 12/16, bốc hơi 1.65/s, 2 đơn",
  "winRule": "Thu hoạch đủ 17 nông sản theo 2 đơn trong 105 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1122,
  "signature": "G01_SIG_22_6P_2C_TANK16_ORD2",
  "config": {
   "legacyMode": false,
   "plots": 6,
   "crops": [
    "greens",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.2,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 25
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 35
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 30
    }
   ],
   "timeLimit": 105,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 12,
   "tankCap": 16,
   "waterPower": 68,
   "evapRate": 1.65,
   "drinkScale": 0.95,
   "wellRecharge": 0.2,
   "rainEvents": [
    {
     "start": 10,
     "duration": 7,
     "tankGain": 0.9,
     "plotGain": 12
    }
   ],
   "orders": [
    {
     "title": "Gói Cải Nhanh",
     "req": {
      "greens": 6,
      "pumpkin": 3
     }
    },
    {
     "title": "Gói Bí Ngon",
     "req": {
      "greens": 4,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L23",
  "num": 23,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bể Dự Trữ Tiết Kiệm",
  "goal": "Hoàn thành 2 đơn hàng (19 nông sản) trên 7 luống trong 112 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S3_L23",
  "skillLabel": "Mở rộng lên 7 luống trồng đồng thời 3 loại cây",
  "novelty": "Chặng 3: 7 luống, bể 11/16, bốc hơi 1.7/s, 2 đơn",
  "winRule": "Thu hoạch đủ 19 nông sản theo 2 đơn trong 112 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1123,
  "signature": "G01_SIG_23_7P_3C_TANK16_ORD2",
  "config": {
   "legacyMode": false,
   "plots": 7,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1,
     "moisture": 78
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 78
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 35
    }
   ],
   "timeLimit": 112,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 11,
   "tankCap": 16,
   "waterPower": 68,
   "evapRate": 1.7,
   "drinkScale": 0.95,
   "wellRecharge": 0.2,
   "rainEvents": [
    {
     "start": 11,
     "duration": 7,
     "tankGain": 1,
     "plotGain": 12
    }
   ],
   "orders": [
    {
     "title": "Giỏ Đầu Mùa",
     "req": {
      "greens": 6,
      "carrot": 5
     }
    },
    {
     "title": "Giỏ Bí Đỏ",
     "req": {
      "carrot": 4,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L24",
  "num": 24,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Nắng Nhẹ Cuối Xuân",
  "goal": "Hoàn thành 2 đơn hàng (22 nông sản) trên 7 luống trong 115 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S3_L24",
  "skillLabel": "Đón 2 đợt mưa xen kẽ duy trì độ ẩm 7 luống dưới nắng nhẹ",
  "novelty": "Chặng 3: 7 luống, bể 10/15, bốc hơi 1.85/s, 2 đơn",
  "winRule": "Thu hoạch đủ 22 nông sản theo 2 đơn trong 115 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1124,
  "signature": "G01_SIG_24_7P_3C_TANK15_ORD2",
  "config": {
   "legacyMode": false,
   "plots": 7,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1,
     "moisture": 75
    },
    {
     "crop": "carrot",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1,
     "moisture": 75
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 35
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    }
   ],
   "timeLimit": 115,
   "waterStart": 4,
   "waterCap": 6,
   "tankStart": 10,
   "tankCap": 15,
   "waterPower": 66,
   "evapRate": 1.85,
   "drinkScale": 1,
   "wellRecharge": 0.18,
   "rainEvents": [
    {
     "start": 9,
     "duration": 6,
     "tankGain": 1,
     "plotGain": 13
    },
    {
     "start": 28,
     "duration": 6,
     "tankGain": 1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Đơn Nông Sản 1",
     "req": {
      "greens": 5,
      "carrot": 5,
      "pumpkin": 3
     }
    },
    {
     "title": "Đơn Nông Sản 2",
     "req": {
      "carrot": 5,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L25",
  "num": 25,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Ba Đợt Thu Hoạch",
  "goal": "Hoàn thành 3 đơn hàng (26 nông sản) trên 7 luống trong 120 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S3_L25",
  "skillLabel": "Trồng gối đầu chuẩn bị trước nông sản cho 3 đơn liên tiếp",
  "novelty": "Chặng 3: 7 luống, bể 11/16, bốc hơi 1.85/s, 3 đơn",
  "winRule": "Thu hoạch đủ 26 nông sản theo 3 đơn trong 120 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1125,
  "signature": "G01_SIG_25_7P_3C_TANK16_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 7,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 25
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1,
     "moisture": 78
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    }
   ],
   "timeLimit": 120,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 11,
   "tankCap": 16,
   "waterPower": 66,
   "evapRate": 1.85,
   "drinkScale": 1,
   "wellRecharge": 0.18,
   "rainEvents": [
    {
     "start": 10,
     "duration": 7,
     "tankGain": 1,
     "plotGain": 12
    },
    {
     "start": 32,
     "duration": 7,
     "tankGain": 1,
     "plotGain": 12
    }
   ],
   "orders": [
    {
     "title": "Sáng Sớm",
     "req": {
      "greens": 6,
      "carrot": 4
     }
    },
    {
     "title": "Giữa Trưa",
     "req": {
      "carrot": 4,
      "pumpkin": 4
     }
    },
    {
     "title": "Chiều Tà",
     "req": {
      "greens": 5,
      "pumpkin": 3
     }
    }
   ]
  }
 },
 {
  "code": "G01_L26",
  "num": 26,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vườn Tám Đón Nắng",
  "goal": "Hoàn thành 2 đơn hàng (28 nông sản) trên 8 luống trong 122 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S3_L26",
  "skillLabel": "Điều phối đủ 8 luống hoàn thành 2 đơn hàng lớn 28 nông sản",
  "novelty": "Chặng 3: 8 luống, bể 12/17, bốc hơi 1.9/s, 2 đơn",
  "winRule": "Thu hoạch đủ 28 nông sản theo 2 đơn trong 122 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1126,
  "signature": "G01_SIG_26_8P_3C_TANK17_ORD2",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 25
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 1,
     "t": 0,
     "moisture": 25
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 35
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 35
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    }
   ],
   "timeLimit": 122,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 12,
   "tankCap": 17,
   "waterPower": 66,
   "evapRate": 1.9,
   "drinkScale": 1,
   "wellRecharge": 0.18,
   "rainEvents": [
    {
     "start": 12,
     "duration": 7,
     "tankGain": 1,
     "plotGain": 13
    },
    {
     "start": 34,
     "duration": 7,
     "tankGain": 1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Mẻ Cải Cà Rốt",
     "req": {
      "greens": 7,
      "carrot": 6
     }
    },
    {
     "title": "Mẻ Bí Đỏ",
     "req": {
      "greens": 5,
      "carrot": 5,
      "pumpkin": 5
     }
    }
   ]
  }
 },
 {
  "code": "G01_L27",
  "num": 27,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Gió Nồm Khô Hanh",
  "goal": "Hoàn thành 2 đơn hàng (23 nông sản) trên 8 luống trong 125 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S3_L27",
  "skillLabel": "Chống bốc hơi nhanh khi chỉ trồng 2 loại cây lâu hơn là Cà rốt và Bí đỏ",
  "novelty": "Chặng 3: 8 luống, bể 10/16, bốc hơi 2.05/s, 2 đơn",
  "winRule": "Thu hoạch đủ 23 nông sản theo 2 đơn trong 125 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1127,
  "signature": "G01_SIG_27_8P_2C_TANK16_ORD2",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 76
    },
    {
     "crop": "carrot",
     "stage": 1,
     "t": 0,
     "moisture": 20
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 25
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 25
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 80
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 20
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 25
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 25
    }
   ],
   "timeLimit": 125,
   "waterStart": 4,
   "waterCap": 5,
   "tankStart": 10,
   "tankCap": 16,
   "waterPower": 65,
   "evapRate": 2.05,
   "drinkScale": 1.05,
   "wellRecharge": 0.16,
   "rainEvents": [
    {
     "start": 8,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    },
    {
     "start": 29,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Chuyến Cà Rốt",
     "req": {
      "carrot": 8,
      "pumpkin": 3
     }
    },
    {
     "title": "Chuyến Bí Đỏ",
     "req": {
      "carrot": 6,
      "pumpkin": 6
     }
    }
   ]
  }
 },
 {
  "code": "G01_L28",
  "num": 28,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mưa Rào Gối Vụ",
  "goal": "Hoàn thành 3 đơn hàng (33 nông sản) trên 8 luống trong 126 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S3_L28",
  "skillLabel": "Tận dụng 3 cơn mưa ngắn phân bổ đều suốt mùa vụ",
  "novelty": "Chặng 3: 8 luống, bể 10/16, bốc hơi 2.05/s, 3 đơn",
  "winRule": "Thu hoạch đủ 33 nông sản theo 3 đơn trong 126 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1128,
  "signature": "G01_SIG_28_8P_3C_TANK16_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1,
     "moisture": 78
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 78
    },
    {
     "crop": "carrot",
     "stage": 1,
     "t": 0,
     "moisture": 20
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 80
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    }
   ],
   "timeLimit": 126,
   "waterStart": 4,
   "waterCap": 6,
   "tankStart": 10,
   "tankCap": 16,
   "waterPower": 65,
   "evapRate": 2.05,
   "drinkScale": 1.05,
   "wellRecharge": 0.18,
   "rainEvents": [
    {
     "start": 7,
     "duration": 6,
     "tankGain": 1.1,
     "plotGain": 13
    },
    {
     "start": 24,
     "duration": 6,
     "tankGain": 1.1,
     "plotGain": 13
    },
    {
     "start": 44,
     "duration": 6,
     "tankGain": 1.1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Đơn Chợ Sáng",
     "req": {
      "greens": 6,
      "carrot": 5
     }
    },
    {
     "title": "Đơn Chợ Trưa",
     "req": {
      "carrot": 5,
      "pumpkin": 4
     }
    },
    {
     "title": "Đơn Chợ Chiều",
     "req": {
      "greens": 5,
      "carrot": 4,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L29",
  "num": 29,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bình Nhỏ Giữa Trưa",
  "goal": "Hoàn thành 3 đơn hàng (34 nông sản) trên 8 luống trong 128 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S3_L29",
  "skillLabel": "Bình tưới chỉ chứa 4 ô trên 8 luống buộc bơm nước và hái combo nhịp nhàng",
  "novelty": "Chặng 3: 8 luống, bể 11/16, bốc hơi 2.1/s, 3 đơn",
  "winRule": "Thu hoạch đủ 34 nông sản theo 3 đơn trong 128 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1129,
  "signature": "G01_SIG_29_8P_3C_TANK16_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1,
     "moisture": 78
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1,
     "moisture": 78
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 80
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 35
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    }
   ],
   "timeLimit": 128,
   "waterStart": 4,
   "waterCap": 4,
   "tankStart": 11,
   "tankCap": 16,
   "waterPower": 68,
   "evapRate": 2.1,
   "drinkScale": 1.05,
   "wellRecharge": 0.2,
   "rainEvents": [
    {
     "start": 10,
     "duration": 7,
     "tankGain": 1,
     "plotGain": 13
    },
    {
     "start": 33,
     "duration": 7,
     "tankGain": 1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Giỏ Xanh",
     "req": {
      "greens": 8,
      "carrot": 5
     }
    },
    {
     "title": "Giỏ Cam",
     "req": {
      "carrot": 6,
      "pumpkin": 5
     }
    },
    {
     "title": "Giỏ Vàng",
     "req": {
      "greens": 5,
      "pumpkin": 5
     }
    }
   ]
  }
 },
 {
  "code": "G01_L30",
  "num": 30,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Thu Hoạch Mùa Vàng",
  "goal": "Hoàn thành 3 đơn hàng (36 nông sản) trên 8 luống trong 132 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S3_L30",
  "skillLabel": "Chốt Chặng 3: thu đủ 36 nông sản qua 3 mùa vụ không để cây héo",
  "novelty": "Chặng 3: 8 luống, bể 11/17, bốc hơi 2.15/s, 3 đơn",
  "winRule": "Thu hoạch đủ 36 nông sản theo 3 đơn trong 132 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1130,
  "signature": "G01_SIG_30_8P_3C_TANK17_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2.5,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 35
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    }
   ],
   "timeLimit": 132,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 11,
   "tankCap": 17,
   "waterPower": 66,
   "evapRate": 2.15,
   "drinkScale": 1.05,
   "wellRecharge": 0.18,
   "rainEvents": [
    {
     "start": 9,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    },
    {
     "start": 30,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Mùa Xuân",
     "req": {
      "greens": 7,
      "carrot": 5
     }
    },
    {
     "title": "Mùa Hạ",
     "req": {
      "carrot": 6,
      "pumpkin": 4
     }
    },
    {
     "title": "Mùa Thu",
     "req": {
      "greens": 6,
      "carrot": 4,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L31",
  "num": 31,
  "stage": 4,
  "isSafeIntro": true,
  "origin": "new",
  "title": "Nông Trại Bốn Mùa",
  "goal": "Hoàn thành 3 đơn hàng (38 nông sản) trên 8 luống trong 130 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S4_L31",
  "skillLabel": "Mở đầu Chặng 4: cân đối 3 loại cây qua 3 đơn nối tiếp 38 nông sản",
  "novelty": "Chặng 4: 8 luống, bể 13/18, bốc hơi 1.9/s, 3 đơn",
  "winRule": "Thu hoạch đủ 38 nông sản theo 3 đơn trong 130 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1131,
  "signature": "G01_SIG_31_8P_3C_TANK18_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.2,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 35
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 35
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 35
    }
   ],
   "timeLimit": 130,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 13,
   "tankCap": 18,
   "waterPower": 68,
   "evapRate": 1.9,
   "drinkScale": 1,
   "wellRecharge": 0.2,
   "rainEvents": [
    {
     "start": 11,
     "duration": 7,
     "tankGain": 1,
     "plotGain": 13
    },
    {
     "start": 34,
     "duration": 7,
     "tankGain": 1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Đơn Khởi Vụ",
     "req": {
      "greens": 7,
      "carrot": 5
     }
    },
    {
     "title": "Đơn Giữa Vụ",
     "req": {
      "carrot": 6,
      "pumpkin": 5
     }
    },
    {
     "title": "Đơn Cuối Vụ",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L32",
  "num": 32,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đất Khô Đầu Vụ",
  "goal": "Hoàn thành 3 đơn hàng (36 nông sản) trên 8 luống trong 132 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S4_L32",
  "skillLabel": "Khởi đầu đất khô dưới 22% ẩm, tiết kiệm nước đến cơn mưa giây 7",
  "novelty": "Chặng 4: 8 luống, bể 9/16, bốc hơi 2.2/s, 3 đơn",
  "winRule": "Thu hoạch đủ 36 nông sản theo 3 đơn trong 132 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1132,
  "signature": "G01_SIG_32_8P_3C_TANK16_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 18
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 20
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1,
     "moisture": 70
    },
    {
     "crop": "carrot",
     "stage": 1,
     "t": 0,
     "moisture": 18
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 1.5,
     "moisture": 72
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 20
    }
   ],
   "timeLimit": 132,
   "waterStart": 4,
   "waterCap": 5,
   "tankStart": 9,
   "tankCap": 16,
   "waterPower": 65,
   "evapRate": 2.2,
   "drinkScale": 1.1,
   "wellRecharge": 0.16,
   "rainEvents": [
    {
     "start": 7,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 27,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Giỏ Cải Cà Rốt",
     "req": {
      "greens": 6,
      "carrot": 6
     }
    },
    {
     "title": "Giỏ Bí Cà Rốt",
     "req": {
      "carrot": 5,
      "pumpkin": 5
     }
    },
    {
     "title": "Giỏ Tổng Hợp",
     "req": {
      "greens": 6,
      "carrot": 4,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L33",
  "num": 33,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vụ Bí Đỏ Khổng Lồ",
  "goal": "Hoàn thành 3 đơn hàng (33 nông sản) trên 8 luống trong 135 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S4_L33",
  "skillLabel": "Nuôi 16 củ Bí đỏ khát nước xen kẽ Cà rốt dưới nắng nóng",
  "novelty": "Chặng 4: 8 luống, bể 12/18, bốc hơi 2.15/s, 3 đơn",
  "winRule": "Thu hoạch đủ 33 nông sản theo 3 đơn trong 135 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1133,
  "signature": "G01_SIG_33_8P_2C_TANK18_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 78
    },
    {
     "crop": "carrot",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2.5,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 1,
     "moisture": 78
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    }
   ],
   "timeLimit": 135,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 12,
   "tankCap": 18,
   "waterPower": 66,
   "evapRate": 2.15,
   "drinkScale": 1.1,
   "wellRecharge": 0.18,
   "rainEvents": [
    {
     "start": 10,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    },
    {
     "start": 32,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Mẻ Bí Đầu",
     "req": {
      "carrot": 6,
      "pumpkin": 5
     }
    },
    {
     "title": "Mẻ Bí Giữa",
     "req": {
      "carrot": 6,
      "pumpkin": 5
     }
    },
    {
     "title": "Mẻ Bí Lớn",
     "req": {
      "carrot": 5,
      "pumpkin": 6
     }
    }
   ]
  }
 },
 {
  "code": "G01_L34",
  "num": 34,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Nhịp Hái Siêu Tốc",
  "goal": "Hoàn thành 3 đơn hàng (43 nông sản) trên 8 luống trong 128 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S4_L34",
  "skillLabel": "Giữ nhịp hái liên tiếp ×3 gọi mưa miễn phí nuôi 43 nông sản",
  "novelty": "Chặng 4: 8 luống, bể 10/16, bốc hơi 2.25/s, 3 đơn",
  "winRule": "Thu hoạch đủ 43 nông sản theo 3 đơn trong 128 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1134,
  "signature": "G01_SIG_34_8P_3C_TANK16_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 78
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 80
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 35
    }
   ],
   "timeLimit": 128,
   "waterStart": 5,
   "waterCap": 5,
   "tankStart": 10,
   "tankCap": 16,
   "waterPower": 68,
   "evapRate": 2.25,
   "drinkScale": 1.1,
   "wellRecharge": 0.15,
   "rainEvents": [
    {
     "start": 14,
     "duration": 6,
     "tankGain": 1,
     "plotGain": 13
    },
    {
     "start": 36,
     "duration": 6,
     "tankGain": 1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Combo 1",
     "req": {
      "greens": 8,
      "carrot": 5
     }
    },
    {
     "title": "Combo 2",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 4
     }
    },
    {
     "title": "Combo 3",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L35",
  "num": 35,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bể Nước Giữa Hạn",
  "goal": "Hoàn thành 3 đơn hàng (39 nông sản) trên 8 luống trong 138 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S4_L35",
  "skillLabel": "Vượt nắng hạn bốc hơi 2.3/s bằng cách canh chuẩn 3 đợt mưa rào",
  "novelty": "Chặng 4: 8 luống, bể 9/15, bốc hơi 2.3/s, 3 đơn",
  "winRule": "Thu hoạch đủ 39 nông sản theo 3 đơn trong 138 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1135,
  "signature": "G01_SIG_35_8P_3C_TANK15_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1,
     "moisture": 76
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 20
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1,
     "moisture": 76
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 25
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 80
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 25
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 28
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 25
    }
   ],
   "timeLimit": 138,
   "waterStart": 4,
   "waterCap": 5,
   "tankStart": 9,
   "tankCap": 15,
   "waterPower": 65,
   "evapRate": 2.3,
   "drinkScale": 1.12,
   "wellRecharge": 0.14,
   "rainEvents": [
    {
     "start": 8,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 28,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 48,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Đợt Nắng 1",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 3
     }
    },
    {
     "title": "Đợt Nắng 2",
     "req": {
      "carrot": 6,
      "pumpkin": 5
     }
    },
    {
     "title": "Đợt Nắng 3",
     "req": {
      "greens": 6,
      "carrot": 4,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L36",
  "num": 36,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bốn Đơn Bốn Mùa",
  "goal": "Hoàn thành 4 đơn hàng (38 nông sản) trên 8 luống trong 142 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S4_L36",
  "skillLabel": "Điều phối nhịp nhàng 4 đơn hàng theo 4 mùa nối tiếp",
  "novelty": "Chặng 4: 8 luống, bể 12/17, bốc hơi 2.25/s, 4 đơn",
  "winRule": "Thu hoạch đủ 38 nông sản theo 4 đơn trong 142 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1136,
  "signature": "G01_SIG_36_8P_3C_TANK17_ORD4",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.2,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 35
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    }
   ],
   "timeLimit": 142,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 12,
   "tankCap": 17,
   "waterPower": 66,
   "evapRate": 2.25,
   "drinkScale": 1.1,
   "wellRecharge": 0.16,
   "rainEvents": [
    {
     "start": 10,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    },
    {
     "start": 33,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    },
    {
     "start": 56,
     "duration": 7,
     "tankGain": 1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Xuân",
     "req": {
      "greens": 6,
      "carrot": 3
     }
    },
    {
     "title": "Hạ",
     "req": {
      "carrot": 5,
      "pumpkin": 3
     }
    },
    {
     "title": "Thu",
     "req": {
      "greens": 5,
      "pumpkin": 4
     }
    },
    {
     "title": "Đông",
     "req": {
      "greens": 4,
      "carrot": 4,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L37",
  "num": 37,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Nắng Gắt Bình Bốn",
  "goal": "Hoàn thành 3 đơn hàng (37 nông sản) trên 8 luống trong 140 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S4_L37",
  "skillLabel": "Bình tưới 4 ô đối mặt nắng gắt 2.35/s trên toàn 8 luống",
  "novelty": "Chặng 4: 8 luống, bể 11/16, bốc hơi 2.35/s, 3 đơn",
  "winRule": "Thu hoạch đủ 37 nông sản theo 3 đơn trong 140 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1137,
  "signature": "G01_SIG_37_8P_3C_TANK16_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1,
     "moisture": 78
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 78
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 28
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 28
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 28
    }
   ],
   "timeLimit": 140,
   "waterStart": 4,
   "waterCap": 4,
   "tankStart": 11,
   "tankCap": 16,
   "waterPower": 68,
   "evapRate": 2.35,
   "drinkScale": 1.12,
   "wellRecharge": 0.18,
   "rainEvents": [
    {
     "start": 9,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 14
    },
    {
     "start": 30,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 14
    },
    {
     "start": 52,
     "duration": 7,
     "tankGain": 1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Đơn Sáng",
     "req": {
      "greens": 7,
      "carrot": 5
     }
    },
    {
     "title": "Đơn Trưa",
     "req": {
      "carrot": 6,
      "pumpkin": 4
     }
    },
    {
     "title": "Đơn Tối",
     "req": {
      "greens": 6,
      "carrot": 4,
      "pumpkin": 5
     }
    }
   ]
  }
 },
 {
  "code": "G01_L38",
  "num": 38,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Chạy Đua Cơn Mưa",
  "goal": "Hoàn thành 3 đơn hàng (41 nông sản) trên 8 luống trong 138 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S4_L38",
  "skillLabel": "Cân bằng độ ẩm 3 loài cây khi tốc độ uống nước tăng 1.15×",
  "novelty": "Chặng 4: 8 luống, bể 10/16, bốc hơi 2.4/s, 3 đơn",
  "winRule": "Thu hoạch đủ 41 nông sản theo 3 đơn trong 138 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1138,
  "signature": "G01_SIG_38_8P_3C_TANK16_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1,
     "moisture": 76
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 28
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 76
    },
    {
     "crop": "carrot",
     "stage": 1,
     "t": 0,
     "moisture": 20
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 80
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 26
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 28
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 26
    }
   ],
   "timeLimit": 138,
   "waterStart": 4,
   "waterCap": 5,
   "tankStart": 10,
   "tankCap": 16,
   "waterPower": 66,
   "evapRate": 2.4,
   "drinkScale": 1.15,
   "wellRecharge": 0.15,
   "rainEvents": [
    {
     "start": 8,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 27,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 47,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Đơn 1",
     "req": {
      "greens": 7,
      "carrot": 5,
      "pumpkin": 3
     }
    },
    {
     "title": "Đơn 2",
     "req": {
      "carrot": 6,
      "pumpkin": 5
     }
    },
    {
     "title": "Đơn 3",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L39",
  "num": 39,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vườn Hội Mùa Hè",
  "goal": "Hoàn thành 3 đơn hàng (39 nông sản) trên 8 luống trong 145 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S4_L39",
  "skillLabel": "Hoàn thành 39 nông sản giữa mùa hè rực nắng",
  "novelty": "Chặng 4: 8 luống, bể 11/17, bốc hơi 2.4/s, 3 đơn",
  "winRule": "Thu hoạch đủ 39 nông sản theo 3 đơn trong 145 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1139,
  "signature": "G01_SIG_39_8P_3C_TANK17_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2.5,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    }
   ],
   "timeLimit": 145,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 11,
   "tankCap": 17,
   "waterPower": 66,
   "evapRate": 2.4,
   "drinkScale": 1.15,
   "wellRecharge": 0.16,
   "rainEvents": [
    {
     "start": 9,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 30,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 52,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Khai Hội",
     "req": {
      "greens": 7,
      "carrot": 5
     }
    },
    {
     "title": "Tiệc Chính",
     "req": {
      "carrot": 6,
      "pumpkin": 5
     }
    },
    {
     "title": "Tiệc Đêm",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 5
     }
    }
   ]
  }
 },
 {
  "code": "G01_L40",
  "num": 40,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Tổng Chỉ Huy Vườn Bốn",
  "goal": "Hoàn thành 4 đơn hàng (44 nông sản) trên 8 luống trong 148 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S4_L40",
  "skillLabel": "Chốt Chặng 4: làm chủ 4 đơn mùa liên hoàn (44 nông sản)",
  "novelty": "Chặng 4: 8 luống, bể 12/18, bốc hơi 2.45/s, 4 đơn",
  "winRule": "Thu hoạch đủ 44 nông sản theo 4 đơn trong 148 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1140,
  "signature": "G01_SIG_40_8P_3C_TANK18_ORD4",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2.5,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 34
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 32
    }
   ],
   "timeLimit": 148,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 12,
   "tankCap": 18,
   "waterPower": 68,
   "evapRate": 2.45,
   "drinkScale": 1.15,
   "wellRecharge": 0.18,
   "rainEvents": [
    {
     "start": 8,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 29,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 51,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 14
    }
   ],
   "orders": [
    {
     "title": "Xuân Tươi",
     "req": {
      "greens": 7,
      "carrot": 4
     }
    },
    {
     "title": "Hạ Nắng",
     "req": {
      "carrot": 6,
      "pumpkin": 4
     }
    },
    {
     "title": "Thu Vàng",
     "req": {
      "greens": 6,
      "pumpkin": 4
     }
    },
    {
     "title": "Lễ Lớn",
     "req": {
      "greens": 5,
      "carrot": 4,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L41",
  "num": 41,
  "stage": 5,
  "isSafeIntro": true,
  "origin": "new",
  "title": "Mở Khóa Chặng Năm",
  "goal": "Hoàn thành 3 đơn hàng (41 nông sản) trên 8 luống trong 145 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S5_L41",
  "skillLabel": "Mở đầu Chặng 5: tối ưu 8 luống thu 41 nông sản trong nắng cao điểm",
  "novelty": "Chặng 5: 8 luống, bể 13/18, bốc hơi 2.35/s, 3 đơn",
  "winRule": "Thu hoạch đủ 41 nông sản theo 3 đơn trong 145 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1141,
  "signature": "G01_SIG_41_8P_3C_TANK18_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.5,
     "moisture": 82
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2.5,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 34
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 32
    }
   ],
   "timeLimit": 145,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 13,
   "tankCap": 18,
   "waterPower": 68,
   "evapRate": 2.35,
   "drinkScale": 1.15,
   "wellRecharge": 0.18,
   "rainEvents": [
    {
     "start": 10,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 33,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 56,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 13
    }
   ],
   "orders": [
    {
     "title": "Đơn Mở Màn",
     "req": {
      "greens": 8,
      "carrot": 6
     }
    },
    {
     "title": "Đơn Tiếp Sức",
     "req": {
      "carrot": 6,
      "pumpkin": 5
     }
    },
    {
     "title": "Đơn Đích",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 5
     }
    }
   ]
  }
 },
 {
  "code": "G01_L42",
  "num": 42,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Nắng Đỏ Đỉnh Đồi",
  "goal": "Hoàn thành 3 đơn hàng (40 nông sản) trên 8 luống trong 145 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S5_L42",
  "skillLabel": "Đối phó nắng đỏ 2.5/s và bình 5 ô bằng combo hái ×3",
  "novelty": "Chặng 5: 8 luống, bể 10/16, bốc hơi 2.5/s, 3 đơn",
  "winRule": "Thu hoạch đủ 40 nông sản theo 3 đơn trong 145 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1142,
  "signature": "G01_SIG_42_8P_3C_TANK16_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1,
     "moisture": 78
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 20
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1,
     "moisture": 78
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 25
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 80
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 25
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 28
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 25
    }
   ],
   "timeLimit": 145,
   "waterStart": 4,
   "waterCap": 5,
   "tankStart": 10,
   "tankCap": 16,
   "waterPower": 66,
   "evapRate": 2.5,
   "drinkScale": 1.18,
   "wellRecharge": 0.16,
   "rainEvents": [
    {
     "start": 8,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 28,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 50,
     "duration": 7,
     "tankGain": 1.1,
     "plotGain": 14
    }
   ],
   "orders": [
    {
     "title": "Đợt 1",
     "req": {
      "greens": 7,
      "carrot": 6
     }
    },
    {
     "title": "Đợt 2",
     "req": {
      "carrot": 6,
      "pumpkin": 5
     }
    },
    {
     "title": "Đợt 3",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 5
     }
    }
   ]
  }
 },
 {
  "code": "G01_L43",
  "num": 43,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vụ Bí Đỏ Khắc Nghiệt",
  "goal": "Hoàn thành 3 đơn hàng (36 nông sản) trên 8 luống trong 150 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S5_L43",
  "skillLabel": "Giữ sống 17 củ Bí đỏ khát nước ở tốc độ uống 1.18×",
  "novelty": "Chặng 5: 8 luống, bể 11/18, bốc hơi 2.45/s, 3 đơn",
  "winRule": "Thu hoạch đủ 36 nông sản theo 3 đơn trong 150 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1143,
  "signature": "G01_SIG_43_8P_2C_TANK18_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 28
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2.5,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 1,
     "moisture": 78
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 28
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 28
    }
   ],
   "timeLimit": 150,
   "waterStart": 5,
   "waterCap": 5,
   "tankStart": 11,
   "tankCap": 18,
   "waterPower": 66,
   "evapRate": 2.45,
   "drinkScale": 1.18,
   "wellRecharge": 0.18,
   "rainEvents": [
    {
     "start": 9,
     "duration": 7,
     "tankGain": 1.3,
     "plotGain": 14
    },
    {
     "start": 31,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 54,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    }
   ],
   "orders": [
    {
     "title": "Cung Cấp 1",
     "req": {
      "carrot": 7,
      "pumpkin": 5
     }
    },
    {
     "title": "Cung Cấp 2",
     "req": {
      "carrot": 6,
      "pumpkin": 6
     }
    },
    {
     "title": "Cung Cấp 3",
     "req": {
      "carrot": 6,
      "pumpkin": 6
     }
    }
   ]
  }
 },
 {
  "code": "G01_L44",
  "num": 44,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Kênh Nước Cạn Dần",
  "goal": "Hoàn thành 3 đơn hàng (46 nông sản) trên 8 luống trong 148 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S5_L44",
  "skillLabel": "Bể nhỏ 15 đơn vị & giếng hồi chậm đòi hỏi không bỏ lỡ bất kỳ cơn mưa nào",
  "novelty": "Chặng 5: 8 luống, bể 9/15, bốc hơi 2.55/s, 3 đơn",
  "winRule": "Thu hoạch đủ 46 nông sản theo 3 đơn trong 148 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1144,
  "signature": "G01_SIG_44_8P_3C_TANK15_ORD3",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1,
     "moisture": 76
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1,
     "moisture": 76
    },
    {
     "crop": "carrot",
     "stage": 1,
     "t": 0,
     "moisture": 18
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 78
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 26
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 24
    }
   ],
   "timeLimit": 148,
   "waterStart": 4,
   "waterCap": 5,
   "tankStart": 9,
   "tankCap": 15,
   "waterPower": 65,
   "evapRate": 2.55,
   "drinkScale": 1.2,
   "wellRecharge": 0.14,
   "rainEvents": [
    {
     "start": 7,
     "duration": 7,
     "tankGain": 1.3,
     "plotGain": 14
    },
    {
     "start": 27,
     "duration": 7,
     "tankGain": 1.3,
     "plotGain": 14
    },
    {
     "start": 48,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    }
   ],
   "orders": [
    {
     "title": "Đơn Đầu",
     "req": {
      "greens": 7,
      "carrot": 5,
      "pumpkin": 3
     }
    },
    {
     "title": "Đơn Giữa",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 4
     }
    },
    {
     "title": "Đơn Cuối",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 5
     }
    }
   ]
  }
 },
 {
  "code": "G01_L45",
  "num": 45,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bốn Mùa Siêu Tốc",
  "goal": "Hoàn thành 4 đơn hàng (47 nông sản) trên 8 luống trong 150 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S5_L45",
  "skillLabel": "Thu hoạch liên hoàn 47 nông sản qua 4 mùa không héo cây",
  "novelty": "Chặng 5: 8 luống, bể 12/18, bốc hơi 2.55/s, 4 đơn",
  "winRule": "Thu hoạch đủ 47 nông sản theo 4 đơn trong 150 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1145,
  "signature": "G01_SIG_45_8P_3C_TANK18_ORD4",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2.5,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    }
   ],
   "timeLimit": 150,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 12,
   "tankCap": 18,
   "waterPower": 68,
   "evapRate": 2.55,
   "drinkScale": 1.2,
   "wellRecharge": 0.16,
   "rainEvents": [
    {
     "start": 9,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 30,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    },
    {
     "start": 52,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    }
   ],
   "orders": [
    {
     "title": "Xuân",
     "req": {
      "greens": 7,
      "carrot": 4
     }
    },
    {
     "title": "Hạ",
     "req": {
      "carrot": 6,
      "pumpkin": 4
     }
    },
    {
     "title": "Thu",
     "req": {
      "greens": 6,
      "pumpkin": 5
     }
    },
    {
     "title": "Đông",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L46",
  "num": 46,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bình Bốn Vượt Hạn",
  "goal": "Hoàn thành 4 đơn hàng (52 nông sản) trên 8 luống trong 152 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S5_L46",
  "skillLabel": "Bình chỉ 4 ô nhưng gánh 52 nông sản qua 4 đơn hàng dưới nắng 2.6/s",
  "novelty": "Chặng 5: 8 luống, bể 11/17, bốc hơi 2.6/s, 4 đơn",
  "winRule": "Thu hoạch đủ 52 nông sản theo 4 đơn trong 152 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1146,
  "signature": "G01_SIG_46_8P_3C_TANK17_ORD4",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.2,
     "moisture": 78
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 78
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 28
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 0,
     "t": 0,
     "moisture": 28
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 28
    }
   ],
   "timeLimit": 152,
   "waterStart": 4,
   "waterCap": 4,
   "tankStart": 11,
   "tankCap": 17,
   "waterPower": 68,
   "evapRate": 2.6,
   "drinkScale": 1.2,
   "wellRecharge": 0.17,
   "rainEvents": [
    {
     "start": 8,
     "duration": 7,
     "tankGain": 1.3,
     "plotGain": 14
    },
    {
     "start": 29,
     "duration": 7,
     "tankGain": 1.3,
     "plotGain": 14
    },
    {
     "start": 51,
     "duration": 7,
     "tankGain": 1.2,
     "plotGain": 14
    }
   ],
   "orders": [
    {
     "title": "Đơn Sáng",
     "req": {
      "greens": 8,
      "carrot": 5
     }
    },
    {
     "title": "Đơn Trưa",
     "req": {
      "carrot": 6,
      "pumpkin": 5
     }
    },
    {
     "title": "Đơn Chiều",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 5
     }
    },
    {
     "title": "Đơn Tối",
     "req": {
      "greens": 4,
      "carrot": 4,
      "pumpkin": 4
     }
    }
   ]
  }
 },
 {
  "code": "G01_L47",
  "num": 47,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mưa Đêm Nuôi Vườn",
  "goal": "Hoàn thành 4 đơn hàng (54 nông sản) trên 8 luống trong 154 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S5_L47",
  "skillLabel": "Tận dụng 3 cơn mưa đêm 8s phục hồi toàn vườn 8 luống",
  "novelty": "Chặng 5: 8 luống, bể 10/16, bốc hơi 2.65/s, 4 đơn",
  "winRule": "Thu hoạch đủ 54 nông sản theo 4 đơn trong 154 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1147,
  "signature": "G01_SIG_47_8P_3C_TANK16_ORD4",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 28
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2.5,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 28
    }
   ],
   "timeLimit": 154,
   "waterStart": 4,
   "waterCap": 5,
   "tankStart": 10,
   "tankCap": 16,
   "waterPower": 66,
   "evapRate": 2.65,
   "drinkScale": 1.22,
   "wellRecharge": 0.15,
   "rainEvents": [
    {
     "start": 10,
     "duration": 8,
     "tankGain": 1.3,
     "plotGain": 15
    },
    {
     "start": 34,
     "duration": 8,
     "tankGain": 1.3,
     "plotGain": 15
    },
    {
     "start": 58,
     "duration": 8,
     "tankGain": 1.2,
     "plotGain": 14
    }
   ],
   "orders": [
    {
     "title": "Chuyến 1",
     "req": {
      "greens": 8,
      "carrot": 6
     }
    },
    {
     "title": "Chuyến 2",
     "req": {
      "carrot": 6,
      "pumpkin": 5
     }
    },
    {
     "title": "Chuyến 3",
     "req": {
      "greens": 6,
      "carrot": 5,
      "pumpkin": 5
     }
    },
    {
     "title": "Chuyến 4",
     "req": {
      "greens": 4,
      "carrot": 4,
      "pumpkin": 5
     }
    }
   ]
  }
 },
 {
  "code": "G01_L48",
  "num": 48,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Thu Hoạch Kỷ Lục",
  "goal": "Hoàn thành 4 đơn hàng (54 nông sản) trên 8 luống trong 158 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S5_L48",
  "skillLabel": "Cán mốc 56 nông sản trên 8 luống với hiệu suất sử dụng nước tối đa",
  "novelty": "Chặng 5: 8 luống, bể 12/18, bốc hơi 2.65/s, 4 đơn",
  "winRule": "Thu hoạch đủ 54 nông sản theo 4 đơn trong 158 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1148,
  "signature": "G01_SIG_48_8P_3C_TANK18_ORD4",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2.5,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 30
    }
   ],
   "timeLimit": 158,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 12,
   "tankCap": 18,
   "waterPower": 68,
   "evapRate": 2.65,
   "drinkScale": 1.22,
   "wellRecharge": 0.16,
   "rainEvents": [
    {
     "start": 9,
     "duration": 8,
     "tankGain": 1.3,
     "plotGain": 15
    },
    {
     "start": 32,
     "duration": 8,
     "tankGain": 1.3,
     "plotGain": 15
    },
    {
     "start": 56,
     "duration": 8,
     "tankGain": 1.2,
     "plotGain": 14
    }
   ],
   "orders": [
    {
     "title": "Mùa 1",
     "req": {
      "greens": 8,
      "carrot": 6
     }
    },
    {
     "title": "Mùa 2",
     "req": {
      "carrot": 7,
      "pumpkin": 5
     }
    },
    {
     "title": "Mùa 3",
     "req": {
      "greens": 7,
      "pumpkin": 6
     }
    },
    {
     "title": "Mùa 4",
     "req": {
      "greens": 5,
      "carrot": 5,
      "pumpkin": 5
     }
    }
   ]
  }
 },
 {
  "code": "G01_L49",
  "num": 49,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Nông Trại Ánh Dương",
  "goal": "Hoàn thành 4 đơn hàng (55 nông sản) trên 8 luống trong 160 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S5_L49",
  "skillLabel": "Thử thách tiền chung kết: 58 nông sản dưới nắng gắt 2.7/s",
  "novelty": "Chặng 5: 8 luống, bể 11/18, bốc hơi 2.7/s, 4 đơn",
  "winRule": "Thu hoạch đủ 55 nông sản theo 4 đơn trong 160 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1149,
  "signature": "G01_SIG_49_8P_3C_TANK18_ORD4",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 80
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 28
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2.5,
     "moisture": 82
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 22
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 30
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 28
    }
   ],
   "timeLimit": 160,
   "waterStart": 5,
   "waterCap": 5,
   "tankStart": 11,
   "tankCap": 18,
   "waterPower": 68,
   "evapRate": 2.7,
   "drinkScale": 1.25,
   "wellRecharge": 0.16,
   "rainEvents": [
    {
     "start": 8,
     "duration": 8,
     "tankGain": 1.3,
     "plotGain": 15
    },
    {
     "start": 31,
     "duration": 8,
     "tankGain": 1.3,
     "plotGain": 15
    },
    {
     "start": 55,
     "duration": 8,
     "tankGain": 1.2,
     "plotGain": 15
    }
   ],
   "orders": [
    {
     "title": "Khởi Sắc",
     "req": {
      "greens": 8,
      "carrot": 6
     }
    },
    {
     "title": "Tăng Tốc",
     "req": {
      "carrot": 7,
      "pumpkin": 6
     }
    },
    {
     "title": "Về Đích",
     "req": {
      "greens": 7,
      "pumpkin": 6
     }
    },
    {
     "title": "Vinh Quang",
     "req": {
      "greens": 5,
      "carrot": 5,
      "pumpkin": 5
     }
    }
   ]
  }
 },
 {
  "code": "G01_L50",
  "num": 50,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đại Lễ Hội Mùa Màng",
  "goal": "Hoàn thành 4 đơn hàng (59 nông sản) trên 8 luống trong 165 giây",
  "hint": "Gieo gối đầu cho đơn sau • Hái liên tiếp ×3 gọi mưa miễn phí • Canh mưa tự nhiên hồi bể",
  "skillTag": "G01_SKILL_S5_L50",
  "skillLabel": "Màn tổng kết 50: làm chủ toàn diện 62 nông sản qua 4 mùa lễ hội",
  "novelty": "Chặng 5: 8 luống, bể 13/19, bốc hơi 2.7/s, 4 đơn",
  "winRule": "Thu hoạch đủ 59 nông sản theo 4 đơn trong 165 giây",
  "bonusRule": "Đạt 3 sao khi không để cây héo và còn dư từ 25% thời gian",
  "seed": 1150,
  "signature": "G01_SIG_50_8P_3C_TANK19_ORD4",
  "config": {
   "legacyMode": false,
   "plots": 8,
   "crops": [
    "greens",
    "carrot",
    "pumpkin"
   ],
   "initialPlots": [
    {
     "crop": "greens",
     "stage": 2,
     "t": 1.5,
     "moisture": 82
    },
    {
     "crop": "greens",
     "stage": 1,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "carrot",
     "stage": 2,
     "t": 1.5,
     "moisture": 82
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 32
    },
    {
     "crop": "pumpkin",
     "stage": 2,
     "t": 2.5,
     "moisture": 84
    },
    {
     "crop": "pumpkin",
     "stage": 1,
     "t": 0,
     "moisture": 24
    },
    {
     "crop": "greens",
     "stage": 0,
     "t": 0,
     "moisture": 34
    },
    {
     "crop": "carrot",
     "stage": 0,
     "t": 0,
     "moisture": 32
    }
   ],
   "timeLimit": 165,
   "waterStart": 5,
   "waterCap": 6,
   "tankStart": 13,
   "tankCap": 19,
   "waterPower": 70,
   "evapRate": 2.7,
   "drinkScale": 1.25,
   "wellRecharge": 0.18,
   "rainEvents": [
    {
     "start": 9,
     "duration": 8,
     "tankGain": 1.3,
     "plotGain": 15
    },
    {
     "start": 33,
     "duration": 8,
     "tankGain": 1.3,
     "plotGain": 15
    },
    {
     "start": 58,
     "duration": 8,
     "tankGain": 1.3,
     "plotGain": 15
    }
   ],
   "orders": [
    {
     "title": "Lễ Xuân",
     "req": {
      "greens": 9,
      "carrot": 6
     }
    },
    {
     "title": "Lễ Hạ",
     "req": {
      "carrot": 7,
      "pumpkin": 6
     }
    },
    {
     "title": "Lễ Thu",
     "req": {
      "greens": 7,
      "pumpkin": 6
     }
    },
    {
     "title": "Đại Tiệc",
     "req": {
      "greens": 6,
      "carrot": 6,
      "pumpkin": 6
     }
    }
   ]
  }
 }
];

 const EXTRA_02_50 = [
 {
  "code": "G02_L21",
  "num": 21,
  "stage": 3,
  "isSafeIntro": true,
  "origin": "new",
  "title": "Xưởng Đôi Mở Rộng",
  "goal": "Giao đủ 9 bóng trên 2 khay (mẻ 2) trong 95 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 3 đơn",
  "skillTag": "G02_SKILL_S3_L21",
  "skillLabel": "Mở đầu Chặng 3: dùng 2 khay mẻ đôi và cửa sổ 3 đơn tiết kiệm mực",
  "novelty": "Chặng 3: 2 khay, mẻ 2, cửa sổ 3 đơn, 9 bóng",
  "winRule": "Giao đủ 9 bóng đúng màu trước khi hết 95 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 10 giọt mực",
  "seed": 1221,
  "signature": "G02_SIG_21_2T_B2_W3_N9",
  "config": {
   "timeLimit": 95,
   "trayCount": 2,
   "batchSize": 2,
   "windowSize": 3,
   "wrongPenalty": 2,
   "ink": {
    "r": 9,
    "y": 8,
    "b": 8
   },
   "parInk": 10,
   "orders": [
    3,
    6,
    3,
    5,
    7,
    6,
    5,
    1,
    7
   ]
  }
 },
 {
  "code": "G02_L22",
  "num": 22,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Gom Cặp Cam Tím",
  "goal": "Giao đủ 9 bóng trên 2 khay (mẻ 2) trong 95 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 3 đơn",
  "skillTag": "G02_SKILL_S3_L22",
  "skillLabel": "Giữ mẻ Cam/Tím trên 2 khay để nâng cấp thành Nâu chỉ với 1 giọt",
  "novelty": "Chặng 3: 2 khay, mẻ 2, cửa sổ 3 đơn, 9 bóng",
  "winRule": "Giao đủ 9 bóng đúng màu trước khi hết 95 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 10 giọt mực",
  "seed": 1222,
  "signature": "G02_SIG_22_2T_B2_W3_N9",
  "config": {
   "timeLimit": 95,
   "trayCount": 2,
   "batchSize": 2,
   "windowSize": 3,
   "wrongPenalty": 2,
   "ink": {
    "r": 8,
    "y": 9,
    "b": 8
   },
   "parInk": 10,
   "orders": [
    3,
    5,
    3,
    7,
    5,
    6,
    7,
    2,
    6
   ]
  }
 },
 {
  "code": "G02_L23",
  "num": 23,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Ba Khay Sắc Màu",
  "goal": "Giao đủ 10 bóng trên 3 khay (mẻ 2) trong 100 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 3 đơn",
  "skillTag": "G02_SKILL_S3_L23",
  "skillLabel": "Điều phối 3 khay pha song song cho 10 đơn hàng đa sắc",
  "novelty": "Chặng 3: 3 khay, mẻ 2, cửa sổ 3 đơn, 10 bóng",
  "winRule": "Giao đủ 10 bóng đúng màu trước khi hết 100 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 11 giọt mực",
  "seed": 1223,
  "signature": "G02_SIG_23_3T_B2_W3_N10",
  "config": {
   "timeLimit": 100,
   "trayCount": 3,
   "batchSize": 2,
   "windowSize": 3,
   "wrongPenalty": 2,
   "ink": {
    "r": 8,
    "y": 9,
    "b": 10
   },
   "parInk": 11,
   "orders": [
    6,
    3,
    5,
    6,
    7,
    3,
    5,
    4,
    7,
    6
   ]
  }
 },
 {
  "code": "G02_L24",
  "num": 24,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mẻ Ba Nhịp Nhàng",
  "goal": "Giao đủ 10 bóng trên 2 khay (mẻ 3) trong 95 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 3 đơn",
  "skillTag": "G02_SKILL_S3_L24",
  "skillLabel": "Tận dụng mẻ 3 bóng từ màu gốc nâng dần sang nhị cấp và Nâu",
  "novelty": "Chặng 3: 2 khay, mẻ 3, cửa sổ 3 đơn, 10 bóng",
  "winRule": "Giao đủ 10 bóng đúng màu trước khi hết 95 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 8 giọt mực",
  "seed": 1224,
  "signature": "G02_SIG_24_2T_B3_W3_N10",
  "config": {
   "timeLimit": 95,
   "trayCount": 2,
   "batchSize": 3,
   "windowSize": 3,
   "wrongPenalty": 2,
   "ink": {
    "r": 9,
    "y": 10,
    "b": 7
   },
   "parInk": 8,
   "orders": [
    1,
    3,
    7,
    3,
    1,
    6,
    7,
    2,
    6,
    7
   ]
  }
 },
 {
  "code": "G02_L25",
  "num": 25,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cửa Sổ Ba Bóng",
  "goal": "Giao đủ 10 bóng trên 3 khay (mẻ 2) trong 100 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 3 đơn",
  "skillTag": "G02_SKILL_S3_L25",
  "skillLabel": "Chọn thứ tự giao trong 3 đơn mở để không phải xả khay",
  "novelty": "Chặng 3: 3 khay, mẻ 2, cửa sổ 3 đơn, 10 bóng",
  "winRule": "Giao đủ 10 bóng đúng màu trước khi hết 100 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 11 giọt mực",
  "seed": 1225,
  "signature": "G02_SIG_25_3T_B2_W3_N10",
  "config": {
   "timeLimit": 100,
   "trayCount": 3,
   "batchSize": 2,
   "windowSize": 3,
   "wrongPenalty": 2,
   "ink": {
    "r": 9,
    "y": 8,
    "b": 10
   },
   "parInk": 11,
   "orders": [
    5,
    6,
    3,
    7,
    5,
    6,
    3,
    7,
    4,
    5
   ]
  }
 },
 {
  "code": "G02_L26",
  "num": 26,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Xưởng Lớn Mẻ Ba",
  "goal": "Giao đủ 10 bóng trên 3 khay (mẻ 3) trong 95 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 3 đơn",
  "skillTag": "G02_SKILL_S3_L26",
  "skillLabel": "Giữ 3 mẻ lớn đồng thời trên 3 khay và nâng cấp Nâu đúng lúc",
  "novelty": "Chặng 3: 3 khay, mẻ 3, cửa sổ 3 đơn, 10 bóng",
  "winRule": "Giao đủ 10 bóng đúng màu trước khi hết 95 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 9 giọt mực",
  "seed": 1226,
  "signature": "G02_SIG_26_3T_B3_W3_N10",
  "config": {
   "timeLimit": 95,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 3,
   "wrongPenalty": 2,
   "ink": {
    "r": 10,
    "y": 10,
    "b": 9
   },
   "parInk": 9,
   "orders": [
    3,
    5,
    6,
    7,
    3,
    7,
    5,
    6,
    7,
    3
   ]
  }
 },
 {
  "code": "G02_L27",
  "num": 27,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Chuỗi Nâu Liên Hoàn",
  "goal": "Giao đủ 11 bóng trên 3 khay (mẻ 2) trong 115 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 3 đơn",
  "skillTag": "G02_SKILL_S3_L27",
  "skillLabel": "Ghép nhiều bóng Nâu từ các mẻ nhị cấp đang dư trên 3 khay",
  "novelty": "Chặng 3: 3 khay, mẻ 2, cửa sổ 3 đơn, 11 bóng",
  "winRule": "Giao đủ 11 bóng đúng màu trước khi hết 115 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 15 giọt mực",
  "seed": 1227,
  "signature": "G02_SIG_27_3T_B2_W3_N11",
  "config": {
   "timeLimit": 115,
   "trayCount": 3,
   "batchSize": 2,
   "windowSize": 3,
   "wrongPenalty": 2,
   "ink": {
    "r": 11,
    "y": 11,
    "b": 11
   },
   "parInk": 15,
   "orders": [
    7,
    3,
    5,
    7,
    6,
    7,
    3,
    6,
    7,
    5,
    7
   ]
  }
 },
 {
  "code": "G02_L28",
  "num": 28,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Sắc Cầu Vồng Đôi",
  "goal": "Giao đủ 11 bóng trên 2 khay (mẻ 3) trong 95 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S3_L28",
  "skillLabel": "Giao trọn 7 sắc cầu vồng trên 2 khay mẻ 3 nhờ cửa sổ 4 đơn",
  "novelty": "Chặng 3: 2 khay, mẻ 3, cửa sổ 4 đơn, 11 bóng",
  "winRule": "Giao đủ 11 bóng đúng màu trước khi hết 95 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 9 giọt mực",
  "seed": 1228,
  "signature": "G02_SIG_28_2T_B3_W4_N11",
  "config": {
   "timeLimit": 95,
   "trayCount": 2,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 9,
    "y": 9,
    "b": 9
   },
   "parInk": 9,
   "orders": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    3,
    6,
    5,
    7
   ]
  }
 },
 {
  "code": "G02_L29",
  "num": 29,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Nhịp Pha Chín Chuẩn",
  "goal": "Giao đủ 11 bóng trên 3 khay (mẻ 2) trong 110 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S3_L29",
  "skillLabel": "Phối hợp 3 khay và 4 đơn mở rút gọn lượng mực xuống tối thiểu",
  "novelty": "Chặng 3: 3 khay, mẻ 2, cửa sổ 4 đơn, 11 bóng",
  "winRule": "Giao đủ 11 bóng đúng màu trước khi hết 110 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 13 giọt mực",
  "seed": 1229,
  "signature": "G02_SIG_29_3T_B2_W4_N11",
  "config": {
   "timeLimit": 110,
   "trayCount": 3,
   "batchSize": 2,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 9,
    "y": 11,
    "b": 10
   },
   "parInk": 13,
   "orders": [
    6,
    3,
    7,
    5,
    6,
    2,
    7,
    3,
    5,
    7,
    6
   ]
  }
 },
 {
  "code": "G02_L30",
  "num": 30,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Xưởng Bóng Ba Mươi",
  "goal": "Giao đủ 11 bóng trên 3 khay (mẻ 3) trong 95 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S3_L30",
  "skillLabel": "Chốt Chặng 3: hoàn thành 11 bóng đa sắc với chiến lược giữ mẻ tối ưu",
  "novelty": "Chặng 3: 3 khay, mẻ 3, cửa sổ 4 đơn, 11 bóng",
  "winRule": "Giao đủ 11 bóng đúng màu trước khi hết 95 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 9 giọt mực",
  "seed": 1230,
  "signature": "G02_SIG_30_3T_B3_W4_N11",
  "config": {
   "timeLimit": 95,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 9,
    "y": 10,
    "b": 11
   },
   "parInk": 9,
   "orders": [
    3,
    6,
    5,
    7,
    3,
    6,
    5,
    7,
    4,
    7,
    6
   ]
  }
 },
 {
  "code": "G02_L31",
  "num": 31,
  "stage": 4,
  "isSafeIntro": true,
  "origin": "new",
  "title": "Bốn Đơn Mở Rộng",
  "goal": "Giao đủ 11 bóng trên 3 khay (mẻ 2) trong 110 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S4_L31",
  "skillLabel": "Mở đầu Chặng 4: sắp xếp thứ tự 11 đơn trên 3 khay mẻ đôi",
  "novelty": "Chặng 4: 3 khay, mẻ 2, cửa sổ 4 đơn, 11 bóng",
  "winRule": "Giao đủ 11 bóng đúng màu trước khi hết 110 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 13 giọt mực",
  "seed": 1231,
  "signature": "G02_SIG_31_3T_B2_W4_N11",
  "config": {
   "timeLimit": 110,
   "trayCount": 3,
   "batchSize": 2,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 11,
    "y": 9,
    "b": 10
   },
   "parInk": 13,
   "orders": [
    5,
    3,
    6,
    7,
    5,
    3,
    7,
    6,
    1,
    7,
    5
   ]
  }
 },
 {
  "code": "G02_L32",
  "num": 32,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mẻ Ba Siêu Tiết Kiệm",
  "goal": "Giao đủ 12 bóng trên 3 khay (mẻ 3) trong 100 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S4_L32",
  "skillLabel": "Nâng cấp tuần tự 1 giọt -> 2 giọt -> 3 giọt cho 12 đơn hàng",
  "novelty": "Chặng 4: 3 khay, mẻ 3, cửa sổ 4 đơn, 12 bóng",
  "winRule": "Giao đủ 12 bóng đúng màu trước khi hết 100 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 9 giọt mực",
  "seed": 1232,
  "signature": "G02_SIG_32_3T_B3_W4_N12",
  "config": {
   "timeLimit": 100,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 10,
    "y": 10,
    "b": 10
   },
   "parInk": 9,
   "orders": [
    1,
    3,
    5,
    7,
    2,
    3,
    6,
    7,
    4,
    5,
    6,
    7
   ]
  }
 },
 {
  "code": "G02_L33",
  "num": 33,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hai Khay Bốn Đơn",
  "goal": "Giao đủ 12 bóng trên 2 khay (mẻ 3) trong 105 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S4_L33",
  "skillLabel": "Thử thách dùng chỉ 2 khay phục vụ cửa sổ 4 đơn cho 12 bóng",
  "novelty": "Chặng 4: 2 khay, mẻ 3, cửa sổ 4 đơn, 12 bóng",
  "winRule": "Giao đủ 12 bóng đúng màu trước khi hết 105 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 10 giọt mực",
  "seed": 1233,
  "signature": "G02_SIG_33_2T_B3_W4_N12",
  "config": {
   "timeLimit": 105,
   "trayCount": 2,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 11,
    "y": 12,
    "b": 11
   },
   "parInk": 10,
   "orders": [
    3,
    6,
    7,
    5,
    3,
    7,
    6,
    5,
    3,
    7,
    6,
    7
   ]
  }
 },
 {
  "code": "G02_L34",
  "num": 34,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Kho Mực Cân Bằng",
  "goal": "Giao đủ 12 bóng trên 3 khay (mẻ 2) trong 115 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S4_L34",
  "skillLabel": "Quản lý kho mực dự phòng sát nút (+1 giọt) cho 12 đơn hàng",
  "novelty": "Chặng 4: 3 khay, mẻ 2, cửa sổ 4 đơn, 12 bóng",
  "winRule": "Giao đủ 12 bóng đúng màu trước khi hết 115 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 14 giọt mực",
  "seed": 1234,
  "signature": "G02_SIG_34_3T_B2_W4_N12",
  "config": {
   "timeLimit": 115,
   "trayCount": 3,
   "batchSize": 2,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 8,
    "y": 10,
    "b": 10
   },
   "parInk": 14,
   "orders": [
    6,
    5,
    3,
    7,
    6,
    5,
    3,
    7,
    4,
    2,
    7,
    6
   ]
  }
 },
 {
  "code": "G02_L35",
  "num": 35,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đảo Thứ Tự Thông Minh",
  "goal": "Giao đủ 12 bóng trên 3 khay (mẻ 3) trong 100 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S4_L35",
  "skillLabel": "Chọn giao màu gốc trước để tận dụng mẻ 3 nâng lên màu pha và Nâu",
  "novelty": "Chặng 4: 3 khay, mẻ 3, cửa sổ 4 đơn, 12 bóng",
  "winRule": "Giao đủ 12 bóng đúng màu trước khi hết 100 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 9 giọt mực",
  "seed": 1235,
  "signature": "G02_SIG_35_3T_B3_W4_N12",
  "config": {
   "timeLimit": 100,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 9,
    "y": 9,
    "b": 9
   },
   "parInk": 9,
   "orders": [
    7,
    1,
    3,
    5,
    7,
    2,
    6,
    4,
    7,
    5,
    3,
    6
   ]
  }
 },
 {
  "code": "G02_L36",
  "num": 36,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Băng Chuyền Đa Sắc",
  "goal": "Giao đủ 12 bóng trên 3 khay (mẻ 2) trong 120 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S4_L36",
  "skillLabel": "Duy trì chuỗi thả bóng liên tiếp +4s trên băng chuyền 12 bóng",
  "novelty": "Chặng 4: 3 khay, mẻ 2, cửa sổ 4 đơn, 12 bóng",
  "winRule": "Giao đủ 12 bóng đúng màu trước khi hết 120 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 15 giọt mực",
  "seed": 1236,
  "signature": "G02_SIG_36_3T_B2_W4_N12",
  "config": {
   "timeLimit": 120,
   "trayCount": 3,
   "batchSize": 2,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 10,
    "y": 10,
    "b": 10
   },
   "parInk": 15,
   "orders": [
    3,
    5,
    6,
    7,
    5,
    3,
    7,
    6,
    3,
    7,
    5,
    6
   ]
  }
 },
 {
  "code": "G02_L37",
  "num": 37,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Xưởng Đêm Tốc Độ",
  "goal": "Giao đủ 12 bóng trên 3 khay (mẻ 3) trong 105 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S4_L37",
  "skillLabel": "Phản xạ nhanh 12 đơn hàng liên tiếp tránh phạt −2 giây",
  "novelty": "Chặng 4: 3 khay, mẻ 3, cửa sổ 4 đơn, 12 bóng",
  "winRule": "Giao đủ 12 bóng đúng màu trước khi hết 105 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 10 giọt mực",
  "seed": 1237,
  "signature": "G02_SIG_37_3T_B3_W4_N12",
  "config": {
   "timeLimit": 105,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 9,
    "y": 9,
    "b": 10
   },
   "parInk": 10,
   "orders": [
    2,
    6,
    7,
    1,
    5,
    7,
    4,
    6,
    7,
    3,
    5,
    7
   ]
  }
 },
 {
  "code": "G02_L38",
  "num": 38,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Chuỗi Ba Hoàn Hảo",
  "goal": "Giao đủ 12 bóng trên 3 khay (mẻ 2) trong 120 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S4_L38",
  "skillLabel": "Chia cặp màu thông minh trên 3 khay để giao hết 12 bóng không xả màu",
  "novelty": "Chặng 4: 3 khay, mẻ 2, cửa sổ 4 đơn, 12 bóng",
  "winRule": "Giao đủ 12 bóng đúng màu trước khi hết 120 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 15 giọt mực",
  "seed": 1238,
  "signature": "G02_SIG_38_3T_B2_W4_N12",
  "config": {
   "timeLimit": 120,
   "trayCount": 3,
   "batchSize": 2,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 10,
    "y": 10,
    "b": 11
   },
   "parInk": 15,
   "orders": [
    5,
    7,
    6,
    3,
    5,
    7,
    6,
    3,
    7,
    5,
    6,
    7
   ]
  }
 },
 {
  "code": "G02_L39",
  "num": 39,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Giữ Mẻ Đỉnh Cao",
  "goal": "Giao đủ 13 bóng trên 2 khay (mẻ 3) trong 110 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S4_L39",
  "skillLabel": "Điều khiển 2 khay mẻ ba chinh phục 13 đơn với chỉ 1 giọt dự phòng",
  "novelty": "Chặng 4: 2 khay, mẻ 3, cửa sổ 4 đơn, 13 bóng",
  "winRule": "Giao đủ 13 bóng đúng màu trước khi hết 110 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 11 giọt mực",
  "seed": 1239,
  "signature": "G02_SIG_39_2T_B3_W4_N13",
  "config": {
   "timeLimit": 110,
   "trayCount": 2,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 9,
    "y": 10,
    "b": 10
   },
   "parInk": 11,
   "orders": [
    1,
    3,
    6,
    7,
    2,
    6,
    5,
    7,
    4,
    5,
    3,
    7,
    6
   ]
  }
 },
 {
  "code": "G02_L40",
  "num": 40,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đại Xưởng Bốn Mươi",
  "goal": "Giao đủ 13 bóng trên 3 khay (mẻ 3) trong 105 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S4_L40",
  "skillLabel": "Chốt Chặng 4: tối ưu 3 khay mẻ ba cho 13 bóng rực rỡ",
  "novelty": "Chặng 4: 3 khay, mẻ 3, cửa sổ 4 đơn, 13 bóng",
  "winRule": "Giao đủ 13 bóng đúng màu trước khi hết 105 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 10 giọt mực",
  "seed": 1240,
  "signature": "G02_SIG_40_3T_B3_W4_N13",
  "config": {
   "timeLimit": 105,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 9,
    "y": 10,
    "b": 10
   },
   "parInk": 10,
   "orders": [
    3,
    5,
    6,
    7,
    1,
    3,
    5,
    7,
    2,
    6,
    4,
    7,
    6
   ]
  }
 },
 {
  "code": "G02_L41",
  "num": 41,
  "stage": 5,
  "isSafeIntro": true,
  "origin": "new",
  "title": "Khởi Tranh Chặng Năm",
  "goal": "Giao đủ 13 bóng trên 3 khay (mẻ 3) trong 105 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S5_L41",
  "skillLabel": "Mở đầu Chặng 5: 13 đơn hàng phối hợp 3 khay mẻ ba",
  "novelty": "Chặng 5: 3 khay, mẻ 3, cửa sổ 4 đơn, 13 bóng",
  "winRule": "Giao đủ 13 bóng đúng màu trước khi hết 105 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 10 giọt mực",
  "seed": 1241,
  "signature": "G02_SIG_41_3T_B3_W4_N13",
  "config": {
   "timeLimit": 105,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 11,
    "y": 12,
    "b": 11
   },
   "parInk": 10,
   "orders": [
    6,
    3,
    5,
    7,
    6,
    3,
    7,
    5,
    2,
    6,
    7,
    3,
    5
   ]
  }
 },
 {
  "code": "G02_L42",
  "num": 42,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Sắc Nâu Dẫn Đường",
  "goal": "Giao đủ 13 bóng trên 3 khay (mẻ 2) trong 125 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S5_L42",
  "skillLabel": "Liên hoàn 5 bóng Nâu từ các mẻ nhị cấp tối ưu từng giọt mực",
  "novelty": "Chặng 5: 3 khay, mẻ 2, cửa sổ 4 đơn, 13 bóng",
  "winRule": "Giao đủ 13 bóng đúng màu trước khi hết 125 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 17 giọt mực",
  "seed": 1242,
  "signature": "G02_SIG_42_3T_B2_W4_N13",
  "config": {
   "timeLimit": 125,
   "trayCount": 3,
   "batchSize": 2,
   "windowSize": 4,
   "wrongPenalty": 2,
   "ink": {
    "r": 12,
    "y": 11,
    "b": 11
   },
   "parInk": 17,
   "orders": [
    7,
    3,
    5,
    7,
    6,
    7,
    5,
    3,
    7,
    6,
    7,
    3,
    5
   ]
  }
 },
 {
  "code": "G02_L43",
  "num": 43,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Băng Chuyền Ba Tầng",
  "goal": "Giao đủ 13 bóng trên 3 khay (mẻ 3) trong 110 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S5_L43",
  "skillLabel": "Phạt sai −3 giây buộc kiểm tra kỹ màu trước khi bấm thả bóng",
  "novelty": "Chặng 5: 3 khay, mẻ 3, cửa sổ 4 đơn, 13 bóng",
  "winRule": "Giao đủ 13 bóng đúng màu trước khi hết 110 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 11 giọt mực",
  "seed": 1243,
  "signature": "G02_SIG_43_3T_B3_W4_N13",
  "config": {
   "timeLimit": 110,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 3,
   "ink": {
    "r": 10,
    "y": 10,
    "b": 10
   },
   "parInk": 11,
   "orders": [
    1,
    5,
    7,
    2,
    3,
    7,
    4,
    6,
    7,
    3,
    5,
    6,
    7
   ]
  }
 },
 {
  "code": "G02_L44",
  "num": 44,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hai Khay Vượt Bão",
  "goal": "Giao đủ 13 bóng trên 2 khay (mẻ 3) trong 110 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S5_L44",
  "skillLabel": "Xoay sở chỉ với 2 khay mẻ ba giữa 13 đơn hàng phức tạp",
  "novelty": "Chặng 5: 2 khay, mẻ 3, cửa sổ 4 đơn, 13 bóng",
  "winRule": "Giao đủ 13 bóng đúng màu trước khi hết 110 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 12 giọt mực",
  "seed": 1244,
  "signature": "G02_SIG_44_2T_B3_W4_N13",
  "config": {
   "timeLimit": 110,
   "trayCount": 2,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 3,
   "ink": {
    "r": 11,
    "y": 11,
    "b": 11
   },
   "parInk": 12,
   "orders": [
    3,
    5,
    6,
    7,
    3,
    6,
    5,
    7,
    3,
    5,
    6,
    7,
    7
   ]
  }
 },
 {
  "code": "G02_L45",
  "num": 45,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Kho Mực Đảo Chiều",
  "goal": "Giao đủ 14 bóng trên 3 khay (mẻ 2) trong 125 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S5_L45",
  "skillLabel": "14 đơn hàng đa dạng: gom cặp màu giống nhau trước khi nâng cấp Nâu",
  "novelty": "Chặng 5: 3 khay, mẻ 2, cửa sổ 4 đơn, 14 bóng",
  "winRule": "Giao đủ 14 bóng đúng màu trước khi hết 125 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 16 giọt mực",
  "seed": 1245,
  "signature": "G02_SIG_45_3T_B2_W4_N14",
  "config": {
   "timeLimit": 125,
   "trayCount": 3,
   "batchSize": 2,
   "windowSize": 4,
   "wrongPenalty": 3,
   "ink": {
    "r": 10,
    "y": 11,
    "b": 12
   },
   "parInk": 16,
   "orders": [
    6,
    7,
    3,
    5,
    6,
    7,
    2,
    4,
    7,
    3,
    5,
    6,
    7,
    5
   ]
  }
 },
 {
  "code": "G02_L46",
  "num": 46,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mười Bốn Sắc Hoa",
  "goal": "Giao đủ 14 bóng trên 3 khay (mẻ 3) trong 110 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S5_L46",
  "skillLabel": "Phân luồng 14 bóng từ bộ 3 màu gốc lên bộ nhị cấp và Nâu",
  "novelty": "Chặng 5: 3 khay, mẻ 3, cửa sổ 4 đơn, 14 bóng",
  "winRule": "Giao đủ 14 bóng đúng màu trước khi hết 110 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 11 giọt mực",
  "seed": 1246,
  "signature": "G02_SIG_46_3T_B3_W4_N14",
  "config": {
   "timeLimit": 110,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 3,
   "ink": {
    "r": 10,
    "y": 10,
    "b": 11
   },
   "parInk": 11,
   "orders": [
    1,
    2,
    4,
    3,
    5,
    6,
    7,
    3,
    5,
    6,
    7,
    5,
    6,
    7
   ]
  }
 },
 {
  "code": "G02_L47",
  "num": 47,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Tốc Độ Ánh Sáng",
  "goal": "Giao đủ 14 bóng trên 3 khay (mẻ 3) trong 115 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S5_L47",
  "skillLabel": "Hoàn thành 14 bóng ở nhịp độ cao mà không làm đứt chuỗi +4 giây",
  "novelty": "Chặng 5: 3 khay, mẻ 3, cửa sổ 4 đơn, 14 bóng",
  "winRule": "Giao đủ 14 bóng đúng màu trước khi hết 115 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 12 giọt mực",
  "seed": 1247,
  "signature": "G02_SIG_47_3T_B3_W4_N14",
  "config": {
   "timeLimit": 115,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 3,
   "ink": {
    "r": 12,
    "y": 11,
    "b": 11
   },
   "parInk": 12,
   "orders": [
    5,
    3,
    6,
    7,
    5,
    3,
    6,
    7,
    1,
    3,
    5,
    7,
    6,
    7
   ]
  }
 },
 {
  "code": "G02_L48",
  "num": 48,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Siêu Xưởng Tiết Kiệm",
  "goal": "Giao đủ 14 bóng trên 3 khay (mẻ 3) trong 115 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S5_L48",
  "skillLabel": "14 bóng toàn màu pha và Nâu: giữ trọn mọi mẻ dư không xả giọt nào",
  "novelty": "Chặng 5: 3 khay, mẻ 3, cửa sổ 4 đơn, 14 bóng",
  "winRule": "Giao đủ 14 bóng đúng màu trước khi hết 115 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 12 giọt mực",
  "seed": 1248,
  "signature": "G02_SIG_48_3T_B3_W4_N14",
  "config": {
   "timeLimit": 115,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 3,
   "ink": {
    "r": 11,
    "y": 12,
    "b": 12
   },
   "parInk": 12,
   "orders": [
    7,
    6,
    5,
    3,
    7,
    6,
    5,
    3,
    7,
    6,
    5,
    3,
    7,
    6
   ]
  }
 },
 {
  "code": "G02_L49",
  "num": 49,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Thử Thách Nghệ Nhân",
  "goal": "Giao đủ 14 bóng trên 3 khay (mẻ 3) trong 115 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S5_L49",
  "skillLabel": "Tiền chung kết 14 bóng: phối hợp 3 khay cực đại dưới áp lực −3 giây",
  "novelty": "Chặng 5: 3 khay, mẻ 3, cửa sổ 4 đơn, 14 bóng",
  "winRule": "Giao đủ 14 bóng đúng màu trước khi hết 115 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 12 giọt mực",
  "seed": 1249,
  "signature": "G02_SIG_49_3T_B3_W4_N14",
  "config": {
   "timeLimit": 115,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 3,
   "ink": {
    "r": 11,
    "y": 10,
    "b": 11
   },
   "parInk": 12,
   "orders": [
    3,
    7,
    5,
    6,
    2,
    7,
    3,
    5,
    4,
    6,
    7,
    1,
    5,
    7
   ]
  }
 },
 {
  "code": "G02_L50",
  "num": 50,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đại Hội Bóng Bay 50",
  "goal": "Giao đủ 15 bóng trên 3 khay (mẻ 3) trong 120 giây",
  "hint": "Ưu tiên giữ mẻ màu dư trên khay để nâng cấp sang màu pha/Nâu • Cửa sổ 4 đơn",
  "skillTag": "G02_SKILL_S5_L50",
  "skillLabel": "Màn tổng kết 50: làm chủ 15 bóng lễ hội với hiệu suất giọt mực bậc thầy",
  "novelty": "Chặng 5: 3 khay, mẻ 3, cửa sổ 4 đơn, 15 bóng",
  "winRule": "Giao đủ 15 bóng đúng màu trước khi hết 120 giây",
  "bonusRule": "Đạt 3 sao khi không thả nhầm, không xả thừa và tối ưu khoảng 12 giọt mực",
  "seed": 1250,
  "signature": "G02_SIG_50_3T_B3_W4_N15",
  "config": {
   "timeLimit": 120,
   "trayCount": 3,
   "batchSize": 3,
   "windowSize": 4,
   "wrongPenalty": 3,
   "ink": {
    "r": 12,
    "y": 11,
    "b": 12
   },
   "parInk": 12,
   "orders": [
    1,
    3,
    5,
    7,
    2,
    6,
    7,
    4,
    5,
    7,
    3,
    6,
    7,
    5,
    7
   ]
  }
 }
];

 const TITLES_00_50 = {
  "1": "Vịnh Yên Bình",
  "2": "Eo Biển Ba Xoáy",
  "3": "Vòng Xoáy Bốn Bề",
  "4": "Vịnh Sao Biển",
  "5": "Đón Bè Tròn Mười",
  "6": "Đầm Sen Vàng",
  "7": "Lạch Nước Xanh",
  "8": "Kênh Dừa Xanh",
  "9": "Rừng Đước Uốn Lượn",
  "10": "Luồng Nước Đôi",
  "11": "Cửa Biển Hải Đăng",
  "12": "Vịnh Đá Ngầm",
  "13": "Eo Biển Triều Rút",
  "14": "Cảng Gió Chướng",
  "15": "Bến Sông Mùa Lũ",
  "16": "Đảo San Hô Kép",
  "17": "Vùng Xoáy Hải Lưu",
  "18": "Kênh Đào Thủy Triều",
  "19": "Cửa Vịnh Bão Tố",
  "20": "Đại Vịnh Thủy Triều",
  "21": "Vịnh Hải Lưu Ấm",
  "22": "Kênh Bãi Đá Nhỏ",
  "23": "Eo Biển Nắng Sớm",
  "24": "Luồng Cá Chuồn",
  "25": "Vũng Tàu Thuyền Buồm",
  "26": "Hải Trình Ba Bè",
  "27": "Bãi Cạn Đổi Pha",
  "28": "Cửa Vịnh Ngọc Trai",
  "29": "Sóng Lừng Bến Bắc",
  "30": "Đảo Rái Cá Xanh",
  "31": "Khởi Hành Triều Cường",
  "32": "Vòng Xoáy Đôi Đảo",
  "33": "Kênh Đá Ngầm Kép",
  "34": "Dòng Xoáy Ngược Chiều",
  "35": "Bến Cảng Mùa Gió",
  "36": "Eo Biển Sương Mù",
  "37": "Cảng San Hô Đỏ",
  "38": "Vùng Biển Hải Cẩu",
  "39": "Hành Lang Sóng Ngầm",
  "40": "Đại Hải Trình Bốn",
  "41": "Cửa Biển Huyền Thoại",
  "42": "Vịnh Xoáy Ngũ Hành",
  "43": "Lạch Thủy Triều Đêm",
  "44": "Sóng Cồn Bến Đông",
  "45": "Bão Biển Phương Nam",
  "46": "Mê Cung Đá San Hô",
  "47": "Hải Lưu Cuồng Phong",
  "48": "Cảng Lớn Hoàng Hôn",
  "49": "Thử Thách Vịnh Rồng",
  "50": "Đại Hội Rái Cá 50"
};

 const TITLES_01_50 = {
  "1": "Vườn khởi đầu",
  "2": "Nhịp hái gọi mưa",
  "3": "Đất khô đón rào",
  "4": "Giếng hồi chậm",
  "5": "Chốt đơn hai nhịp",
  "6": "Vườn cải xanh mát",
  "7": "Đơn hàng cải xanh",
  "8": "Nắng gắt giữa trưa",
  "9": "Đón mưa cuối ván",
  "10": "Hai mùa rau củ",
  "11": "Mùa bí đầu tiên",
  "12": "Bí đỏ và cà rốt",
  "13": "Tam sắc ba mùa",
  "14": "Mưa kép nuôi bí",
  "15": "Vườn rộng tám ô",
  "16": "Chặng bốn mở màn",
  "17": "Bình nhỏ tám luống",
  "18": "Ba đơn nối tiếp",
  "19": "Hạn hán trước lễ",
  "20": "Đại mùa lễ hội",
  "21": "Khởi Động Vườn Mới",
  "22": "Giữ Ẩm Mùa Bí",
  "23": "Bể Dự Trữ Tiết Kiệm",
  "24": "Nắng Nhẹ Cuối Xuân",
  "25": "Ba Đợt Thu Hoạch",
  "26": "Vườn Tám Đón Nắng",
  "27": "Gió Nồm Khô Hanh",
  "28": "Mưa Rào Gối Vụ",
  "29": "Bình Nhỏ Giữa Trưa",
  "30": "Thu Hoạch Mùa Vàng",
  "31": "Nông Trại Bốn Mùa",
  "32": "Đất Khô Đầu Vụ",
  "33": "Vụ Bí Đỏ Khổng Lồ",
  "34": "Nhịp Hái Siêu Tốc",
  "35": "Bể Nước Giữa Hạn",
  "36": "Bốn Đơn Bốn Mùa",
  "37": "Nắng Gắt Bình Bốn",
  "38": "Chạy Đua Cơn Mưa",
  "39": "Vườn Hội Mùa Hè",
  "40": "Tổng Chỉ Huy Vườn Bốn",
  "41": "Mở Khóa Chặng Năm",
  "42": "Nắng Đỏ Đỉnh Đồi",
  "43": "Vụ Bí Đỏ Khắc Nghiệt",
  "44": "Kênh Nước Cạn Dần",
  "45": "Bốn Mùa Siêu Tốc",
  "46": "Bình Bốn Vượt Hạn",
  "47": "Mưa Đêm Nuôi Vườn",
  "48": "Thu Hoạch Kỷ Lục",
  "49": "Nông Trại Ánh Dương",
  "50": "Đại Lễ Hội Mùa Màng"
};

 const TITLES_02_50 = {
  "1": "Pha ba màu gốc",
  "2": "Nhịp pha màu gốc",
  "3": "Kho mực tiết kiệm",
  "4": "Thử thách màu Nâu",
  "5": "Mẻ đôi nâng màu",
  "6": "Làm quen 2 khay",
  "7": "Cặp màu đối xứng",
  "8": "Giữ khay nối màu",
  "9": "Nâng cấp hai tầng",
  "10": "Hai khay giữ màu",
  "11": "Chọn thứ tự đơn",
  "12": "Gom đơn tiết kiệm",
  "13": "Ba khay mở rộng",
  "14": "Mẻ ba đa sắc màu",
  "15": "Mẻ ba và cửa sổ 3",
  "16": "Làm quen 4 đơn mở",
  "17": "Đổi nhịp cầu vồng",
  "18": "Mẻ ba tối ưu mực",
  "19": "Tăng tốc xưởng lớn",
  "20": "Tổng chỉ huy xưởng",
  "21": "Xưởng Đôi Mở Rộng",
  "22": "Gom Cặp Cam Tím",
  "23": "Ba Khay Sắc Màu",
  "24": "Mẻ Ba Nhịp Nhàng",
  "25": "Cửa Sổ Ba Bóng",
  "26": "Xưởng Lớn Mẻ Ba",
  "27": "Chuỗi Nâu Liên Hoàn",
  "28": "Sắc Cầu Vồng Đôi",
  "29": "Nhịp Pha Chín Chuẩn",
  "30": "Xưởng Bóng Ba Mươi",
  "31": "Bốn Đơn Mở Rộng",
  "32": "Mẻ Ba Siêu Tiết Kiệm",
  "33": "Hai Khay Bốn Đơn",
  "34": "Kho Mực Cân Bằng",
  "35": "Đảo Thứ Tự Thông Minh",
  "36": "Băng Chuyền Đa Sắc",
  "37": "Xưởng Đêm Tốc Độ",
  "38": "Chuỗi Ba Hoàn Hảo",
  "39": "Giữ Mẻ Đỉnh Cao",
  "40": "Đại Xưởng Bốn Mươi",
  "41": "Khởi Tranh Chặng Năm",
  "42": "Sắc Nâu Dẫn Đường",
  "43": "Băng Chuyền Ba Tầng",
  "44": "Hai Khay Vượt Bão",
  "45": "Kho Mực Đảo Chiều",
  "46": "Mười Bốn Sắc Hoa",
  "47": "Tốc Độ Ánh Sáng",
  "48": "Siêu Xưởng Tiết Kiệm",
  "49": "Thử Thách Nghệ Nhân",
  "50": "Đại Hội Bóng Bay 50"
};

 function mergeAndSort(arrName, extras, specId) {
  const base = Array.isArray(window[arrName]) ? window[arrName] : (window[arrName] = []);
  const byNum = new Map();
  for (const lv of base) {
   if (lv && typeof lv.num === 'number' && !byNum.has(lv.num)) {
    byNum.set(lv.num, lv);
   }
  }
  for (const lv of extras) {
   if (lv && typeof lv.num === 'number' && !byNum.has(lv.num)) {
    byNum.set(lv.num, lv);
   }
  }
  const merged = Array.from(byNum.values()).sort((a, b) => a.num - b.num);
  base.length = 0;
  for (const lv of merged) base.push(lv);
  try {
   if (typeof GAME_SPECS !== 'undefined' && Array.isArray(GAME_SPECS) && GAME_SPECS[specId]) {
    GAME_SPECS[specId].levels = base.slice();
   }
  } catch (_) {}
 }

 mergeAndSort('LEVELS_00', EXTRA_00_50, 0);
 mergeAndSort('LEVELS_01', EXTRA_01_50, 1);
 mergeAndSort('LEVELS_02', EXTRA_02_50, 2);

 window.EXTRA_00_50 = EXTRA_00_50;
 window.EXTRA_01_50 = EXTRA_01_50;
 window.EXTRA_02_50 = EXTRA_02_50;

 window.EXTRA_CATALOG_TITLES = window.EXTRA_CATALOG_TITLES || {};
 window.EXTRA_CATALOG_TITLES[0] = Object.assign({}, window.EXTRA_CATALOG_TITLES[0] || {}, TITLES_00_50);
 window.EXTRA_CATALOG_TITLES[1] = Object.assign({}, window.EXTRA_CATALOG_TITLES[1] || {}, TITLES_01_50);
 window.EXTRA_CATALOG_TITLES[2] = Object.assign({}, window.EXTRA_CATALOG_TITLES[2] || {}, TITLES_02_50);
})();
