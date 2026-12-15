// Dữ liệu màn chơi mở rộng từ vòng 21..50 cho Đảo 3 (Robot săn sao), Đảo 4 (Suối về vườn) và Đảo 5 (Hạt giống bay)
(() => {
 function mergeAndSort(arrName, extras, specId) {
  const base = Array.isArray(window[arrName]) ? window[arrName] : (window[arrName] = []);
  const byNum = new Map();
  for (const lv of base) {
   if (lv && typeof lv.num === 'number' && !byNum.has(lv.num)) {
    byNum.set(lv.num, lv);
   }
  }
  for (const lv of extras) {
   if (lv && typeof lv.num === 'number') {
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

 const EXTRA_03_21_50 = [
 {
  "code": "G03_L21",
  "num": 21,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Ngã rẽ cầu vồng",
  "goal": "Dẫn robot nhặt đủ 4 sao và mở cổng Lam rồi về đích trong 10 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S3_L21",
  "skillLabel": "Rút gọn chuỗi bước đi bằng lệnh lặp ×2, ×3 và qua cổng màu",
  "novelty": "Màn 21 (Chặng 3): lưới 7×5 với 4 sao và 1 cổng màu",
  "winRule": "Nhặt đủ 4 sao và tới ô Đích trong tối đa 10 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 8 ô lệnh",
  "seed": 1321,
  "signature": "G03_SIG_21_7X5_S4_G1",
  "config": {
   "cols": 7,
   "rows": 5,
   "start": 6,
   "goal": 28,
   "walls": [
    26,
    18,
    0,
    24,
    25,
    33,
    17
   ],
   "stars": [
    29,
    12,
    22,
    21
   ],
   "switches": [
    {
     "pos": 13,
     "color": "cyan",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 10,
     "color": "cyan"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": false,
   "maxCmds": 10,
   "parCmds": 8,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L22",
  "num": 22,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hành lang ánh lam",
  "goal": "Dẫn robot nhặt đủ 4 sao và mở cổng Cam rồi về đích trong 10 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S3_L22",
  "skillLabel": "Rút gọn chuỗi bước đi bằng lệnh lặp ×2, ×3 và qua cổng màu",
  "novelty": "Màn 22 (Chặng 3): lưới 7×5 với 4 sao và 1 cổng màu",
  "winRule": "Nhặt đủ 4 sao và tới ô Đích trong tối đa 10 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 8 ô lệnh",
  "seed": 1322,
  "signature": "G03_SIG_22_7X5_S4_G1",
  "config": {
   "cols": 7,
   "rows": 5,
   "start": 34,
   "goal": 0,
   "walls": [
    2,
    8,
    22,
    12,
    6,
    32,
    26
   ],
   "stars": [
    21,
    16,
    9,
    7
   ],
   "switches": [
    {
     "pos": 19,
     "color": "amber",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 14,
     "color": "amber"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": false,
   "maxCmds": 10,
   "parCmds": 8,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L23",
  "num": 23,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bước nhảy sườn đồi",
  "goal": "Dẫn robot nhặt đủ 4 sao và mở cổng Lam rồi về đích trong 11 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S3_L23",
  "skillLabel": "Rút gọn chuỗi bước đi bằng lệnh lặp ×2, ×3 và qua cổng màu",
  "novelty": "Màn 23 (Chặng 3): lưới 7×5 với 4 sao và 1 cổng màu",
  "winRule": "Nhặt đủ 4 sao và tới ô Đích trong tối đa 11 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 9 ô lệnh",
  "seed": 1323,
  "signature": "G03_SIG_23_7X5_S4_G1",
  "config": {
   "cols": 7,
   "rows": 5,
   "start": 14,
   "goal": 20,
   "walls": [
    29,
    1,
    17,
    12,
    13,
    0,
    34
   ],
   "stars": [
    4,
    19,
    22,
    25
   ],
   "switches": [
    {
     "pos": 31,
     "color": "cyan",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 18,
     "color": "cyan"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": false,
   "maxCmds": 11,
   "parCmds": 9,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L24",
  "num": 24,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Kho báu hai cổng",
  "goal": "Dẫn robot nhặt đủ 4 sao và mở cổng Cam rồi về đích trong 13 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S3_L24",
  "skillLabel": "Rút gọn chuỗi bước đi bằng lệnh lặp ×2, ×3 và qua cổng màu",
  "novelty": "Màn 24 (Chặng 3): lưới 7×5 với 4 sao và 1 cổng màu",
  "winRule": "Nhặt đủ 4 sao và tới ô Đích trong tối đa 13 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 11 ô lệnh",
  "seed": 1324,
  "signature": "G03_SIG_24_7X5_S4_G1",
  "config": {
   "cols": 7,
   "rows": 5,
   "start": 34,
   "goal": 0,
   "walls": [
    31,
    21,
    7,
    14,
    24,
    23,
    33,
    18
   ],
   "stars": [
    27,
    20,
    29,
    17
   ],
   "switches": [
    {
     "pos": 26,
     "color": "amber",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 22,
     "color": "amber"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": false,
   "maxCmds": 13,
   "parCmds": 11,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L25",
  "num": 25,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Khúc quanh rừng trúc",
  "goal": "Dẫn robot nhặt đủ 4 sao và mở cổng Cam rồi về đích trong 14 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S3_L25",
  "skillLabel": "Rút gọn chuỗi bước đi bằng lệnh lặp ×2, ×3 và qua cổng màu",
  "novelty": "Màn 25 (Chặng 3): lưới 7×5 với 4 sao và 1 cổng màu",
  "winRule": "Nhặt đủ 4 sao và tới ô Đích trong tối đa 14 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 12 ô lệnh",
  "seed": 1325,
  "signature": "G03_SIG_25_7X5_S4_G1",
  "config": {
   "cols": 7,
   "rows": 5,
   "start": 34,
   "goal": 0,
   "walls": [
    27,
    26,
    8,
    9,
    1,
    5,
    30,
    10
   ],
   "stars": [
    2,
    32,
    24,
    31
   ],
   "switches": [
    {
     "pos": 22,
     "color": "amber",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 4,
     "color": "amber"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": false,
   "maxCmds": 14,
   "parCmds": 12,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L26",
  "num": 26,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Tín hiệu hổ phách",
  "goal": "Dẫn robot nhặt đủ 4 sao và mở cổng Lam, Cam rồi về đích trong 12 ô lệnh",
  "hint": "Dùng khối lặp [ ... ]×2 hoặc ×3 kết hợp lệnh lặp bước để rút gọn chương trình",
  "skillTag": "G03_S3_L26",
  "skillLabel": "Rút gọn chuỗi bước đi bằng lệnh lặp ×2, ×3 và qua cổng màu",
  "novelty": "Màn 26 (Chặng 3): lưới 8×5 với 4 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 4 sao và tới ô Đích trong tối đa 12 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 10 ô lệnh",
  "seed": 1326,
  "signature": "G03_SIG_26_8X5_S4_G2",
  "config": {
   "cols": 8,
   "rows": 5,
   "start": 16,
   "goal": 23,
   "walls": [
    35,
    37,
    20,
    32,
    38,
    39,
    9,
    34,
    27
   ],
   "stars": [
    1,
    17,
    21,
    15
   ],
   "switches": [
    {
     "pos": 11,
     "color": "cyan",
     "mode": "open"
    },
    {
     "pos": 10,
     "color": "amber",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 13,
     "color": "cyan"
    },
    {
     "pos": 36,
     "color": "amber"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 12,
   "parCmds": 10,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L27",
  "num": 27,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bến cảng sao đêm",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Lam, Hồng rồi về đích trong 14 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S3_L27",
  "skillLabel": "Rút gọn chuỗi bước đi bằng lệnh lặp ×2, ×3 và qua cổng màu",
  "novelty": "Màn 27 (Chặng 3): lưới 8×5 với 5 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 14 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 12 ô lệnh",
  "seed": 1327,
  "signature": "G03_SIG_27_8X5_S5_G2",
  "config": {
   "cols": 8,
   "rows": 5,
   "start": 39,
   "goal": 0,
   "walls": [
    6,
    38,
    27,
    22,
    10,
    7,
    5,
    8,
    2
   ],
   "stars": [
    36,
    18,
    28,
    19,
    9
   ],
   "switches": [
    {
     "pos": 3,
     "color": "cyan",
     "mode": "open"
    },
    {
     "pos": 15,
     "color": "pink",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 17,
     "color": "cyan"
    },
    {
     "pos": 30,
     "color": "pink"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 14,
   "parCmds": 12,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L28",
  "num": 28,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Công tắc song hành",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Cam, Hồng rồi về đích trong 15 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S3_L28",
  "skillLabel": "Rút gọn chuỗi bước đi bằng lệnh lặp ×2, ×3 và qua cổng màu",
  "novelty": "Màn 28 (Chặng 3): lưới 8×5 với 5 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 15 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 13 ô lệnh",
  "seed": 1328,
  "signature": "G03_SIG_28_8X5_S5_G2",
  "config": {
   "cols": 8,
   "rows": 5,
   "start": 39,
   "goal": 0,
   "walls": [
    8,
    26,
    37,
    12,
    17,
    19,
    38,
    36,
    2
   ],
   "stars": [
    27,
    9,
    10,
    22,
    11
   ],
   "switches": [
    {
     "pos": 23,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 13,
     "color": "pink",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 21,
     "color": "amber"
    },
    {
     "pos": 14,
     "color": "pink"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 15,
   "parCmds": 13,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L29",
  "num": 29,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đảo tường liên hoàn",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Lam, Cam rồi về đích trong 15 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S3_L29",
  "skillLabel": "Rút gọn chuỗi bước đi bằng lệnh lặp ×2, ×3 và qua cổng màu",
  "novelty": "Màn 29 (Chặng 3): lưới 8×6 với 5 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 15 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 13 ô lệnh",
  "seed": 1329,
  "signature": "G03_SIG_29_8X6_S5_G2",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 7,
   "goal": 40,
   "walls": [
    41,
    37,
    43,
    13,
    3,
    47,
    9,
    33,
    42,
    21,
    4
   ],
   "stars": [
    28,
    0,
    35,
    5,
    22
   ],
   "switches": [
    {
     "pos": 20,
     "color": "cyan",
     "mode": "open"
    },
    {
     "pos": 17,
     "color": "amber",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 24,
     "color": "cyan"
    },
    {
     "pos": 44,
     "color": "amber"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 15,
   "parCmds": 13,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L30",
  "num": 30,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cửa ải chặng ba",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Lam, Cam rồi về đích trong 17 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S3_L30",
  "skillLabel": "Rút gọn chuỗi bước đi bằng lệnh lặp ×2, ×3 và qua cổng màu",
  "novelty": "Màn 30 (Chặng 3): lưới 8×6 với 5 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 17 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 15 ô lệnh",
  "seed": 1330,
  "signature": "G03_SIG_30_8X6_S5_G2",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 47,
   "goal": 0,
   "walls": [
    32,
    41,
    29,
    11,
    10,
    39,
    44,
    31,
    1,
    3,
    17
   ],
   "stars": [
    15,
    5,
    6,
    22,
    12
   ],
   "switches": [
    {
     "pos": 19,
     "color": "cyan",
     "mode": "open"
    },
    {
     "pos": 26,
     "color": "amber",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 20,
     "color": "cyan"
    },
    {
     "pos": 8,
     "color": "amber"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 17,
   "parCmds": 15,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L31",
  "num": 31,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vòng lặp cầu thang",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Cam, Hồng rồi về đích trong 17 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S4_L31",
  "skillLabel": "Kết hợp khối lặp [ ... ] với công tắc mở và đảo chiều cổng",
  "novelty": "Màn 31 (Chặng 4): lưới 8×6 với 5 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 17 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 15 ô lệnh",
  "seed": 1331,
  "signature": "G03_SIG_31_8X6_S5_G2",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 40,
   "goal": 7,
   "walls": [
    24,
    2,
    46,
    9,
    13,
    5,
    22,
    25,
    11,
    28,
    36,
    27
   ],
   "stars": [
    16,
    12,
    21,
    29,
    32
   ],
   "switches": [
    {
     "pos": 41,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 6,
     "color": "pink",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 34,
     "color": "amber"
    },
    {
     "pos": 43,
     "color": "pink"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 17,
   "parCmds": 15,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L32",
  "num": 32,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đường hầm pha lê",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Cam, Lam rồi về đích trong 13 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S4_L32",
  "skillLabel": "Kết hợp khối lặp [ ... ] với công tắc mở và đảo chiều cổng",
  "novelty": "Màn 32 (Chặng 4): lưới 8×6 với 5 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 13 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 11 ô lệnh",
  "seed": 1332,
  "signature": "G03_SIG_32_8X6_S5_G2",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 47,
   "goal": 0,
   "walls": [
    28,
    32,
    42,
    11,
    2,
    31,
    46,
    5,
    23,
    20,
    13,
    17
   ],
   "stars": [
    41,
    18,
    39,
    27,
    16
   ],
   "switches": [
    {
     "pos": 38,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 35,
     "color": "cyan",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 34,
     "color": "amber"
    },
    {
     "pos": 33,
     "color": "cyan"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 13,
   "parCmds": 11,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L33",
  "num": 33,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Nút thắt ba màu",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Lam, Cam rồi về đích trong 16 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S4_L33",
  "skillLabel": "Kết hợp khối lặp [ ... ] với công tắc mở và đảo chiều cổng",
  "novelty": "Màn 33 (Chặng 4): lưới 8×6 với 5 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 16 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 14 ô lệnh",
  "seed": 1333,
  "signature": "G03_SIG_33_8X6_S5_G2",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 47,
   "goal": 0,
   "walls": [
    37,
    35,
    32,
    15,
    10,
    6,
    46,
    2,
    41,
    22,
    33,
    19
   ],
   "stars": [
    9,
    3,
    45,
    34,
    28
   ],
   "switches": [
    {
     "pos": 11,
     "color": "cyan",
     "mode": "open"
    },
    {
     "pos": 4,
     "color": "amber",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 12,
     "color": "cyan"
    },
    {
     "pos": 8,
     "color": "amber"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 16,
   "parCmds": 14,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L34",
  "num": 34,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Tháp sao đối xứng",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Hồng, Lam rồi về đích trong 18 ô lệnh",
  "hint": "Dùng khối lặp [ ... ]×2 hoặc ×3 kết hợp lệnh lặp bước để rút gọn chương trình",
  "skillTag": "G03_S4_L34",
  "skillLabel": "Kết hợp khối lặp [ ... ] với công tắc mở và đảo chiều cổng",
  "novelty": "Màn 34 (Chặng 4): lưới 8×6 với 5 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 18 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 16 ô lệnh",
  "seed": 1334,
  "signature": "G03_SIG_34_8X6_S5_G2",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 40,
   "goal": 7,
   "walls": [
    27,
    8,
    24,
    38,
    2,
    18,
    5,
    15,
    26,
    44,
    32,
    23
   ],
   "stars": [
    4,
    47,
    37,
    25,
    31
   ],
   "switches": [
    {
     "pos": 1,
     "color": "pink",
     "mode": "open"
    },
    {
     "pos": 10,
     "color": "cyan",
     "mode": "toggle"
    }
   ],
   "gates": [
    {
     "pos": 14,
     "color": "pink"
    },
    {
     "pos": 11,
     "color": "cyan"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 18,
   "parCmds": 16,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L35",
  "num": 35,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bậc thang ánh sáng",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Lam, Cam rồi về đích trong 15 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S4_L35",
  "skillLabel": "Kết hợp khối lặp [ ... ] với công tắc mở và đảo chiều cổng",
  "novelty": "Màn 35 (Chặng 4): lưới 8×6 với 5 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 15 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 13 ô lệnh",
  "seed": 1335,
  "signature": "G03_SIG_35_8X6_S5_G2",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 0,
   "goal": 47,
   "walls": [
    30,
    13,
    38,
    8,
    19,
    16,
    9,
    23,
    25,
    24,
    43,
    29
   ],
   "stars": [
    39,
    26,
    20,
    27,
    12
   ],
   "switches": [
    {
     "pos": 6,
     "color": "cyan",
     "mode": "open"
    },
    {
     "pos": 7,
     "color": "amber",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 34,
     "color": "cyan"
    },
    {
     "pos": 36,
     "color": "amber"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 15,
   "parCmds": 13,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L36",
  "num": 36,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vòng xoay đảo chiều",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Lam, Hồng rồi về đích trong 16 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S4_L36",
  "skillLabel": "Kết hợp khối lặp [ ... ] với công tắc mở và đảo chiều cổng",
  "novelty": "Màn 36 (Chặng 4): lưới 8×6 với 5 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 16 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 14 ô lệnh",
  "seed": 1336,
  "signature": "G03_SIG_36_8X6_S5_G2",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 0,
   "goal": 47,
   "walls": [
    43,
    12,
    36,
    33,
    22,
    5,
    46,
    30,
    34,
    17,
    15,
    31
   ],
   "stars": [
    41,
    42,
    44,
    19,
    38
   ],
   "switches": [
    {
     "pos": 32,
     "color": "cyan",
     "mode": "open"
    },
    {
     "pos": 21,
     "color": "pink",
     "mode": "toggle"
    }
   ],
   "gates": [
    {
     "pos": 4,
     "color": "cyan"
    },
    {
     "pos": 29,
     "color": "pink"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 16,
   "parCmds": 14,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L37",
  "num": 37,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Lưới sao bắc đẩu",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Hồng, Cam rồi về đích trong 16 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S4_L37",
  "skillLabel": "Kết hợp khối lặp [ ... ] với công tắc mở và đảo chiều cổng",
  "novelty": "Màn 37 (Chặng 4): lưới 8×6 với 5 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 16 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 14 ô lệnh",
  "seed": 1337,
  "signature": "G03_SIG_37_8X6_S5_G2",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 0,
   "goal": 47,
   "walls": [
    26,
    7,
    23,
    20,
    32,
    24,
    27,
    2,
    21,
    17,
    19,
    16
   ],
   "stars": [
    5,
    31,
    40,
    43,
    12
   ],
   "switches": [
    {
     "pos": 9,
     "color": "pink",
     "mode": "open"
    },
    {
     "pos": 28,
     "color": "amber",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 45,
     "color": "pink"
    },
    {
     "pos": 13,
     "color": "amber"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 16,
   "parCmds": 14,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L38",
  "num": 38,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cổng kép thử thách",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Cam, Lam rồi về đích trong 13 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S4_L38",
  "skillLabel": "Kết hợp khối lặp [ ... ] với công tắc mở và đảo chiều cổng",
  "novelty": "Màn 38 (Chặng 4): lưới 8×6 với 5 sao và 2 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 13 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 11 ô lệnh",
  "seed": 1338,
  "signature": "G03_SIG_38_8X6_S5_G2",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 24,
   "goal": 31,
   "walls": [
    46,
    29,
    16,
    37,
    15,
    2,
    32,
    44,
    7,
    33,
    4,
    26,
    18
   ],
   "stars": [
    47,
    19,
    10,
    43,
    3
   ],
   "switches": [
    {
     "pos": 27,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 9,
     "color": "cyan",
     "mode": "toggle"
    }
   ],
   "gates": [
    {
     "pos": 8,
     "color": "amber"
    },
    {
     "pos": 39,
     "color": "cyan"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 13,
   "parCmds": 11,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L39",
  "num": 39,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bản đồ hải trình",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Lam, Cam, Hồng rồi về đích trong 15 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S4_L39",
  "skillLabel": "Kết hợp khối lặp [ ... ] với công tắc mở và đảo chiều cổng",
  "novelty": "Màn 39 (Chặng 4): lưới 8×6 với 5 sao và 3 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 15 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 13 ô lệnh",
  "seed": 1339,
  "signature": "G03_SIG_39_8X6_S5_G3",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 0,
   "goal": 47,
   "walls": [
    23,
    4,
    29,
    32,
    37,
    46,
    16,
    7,
    38,
    3,
    40,
    44,
    35
   ],
   "stars": [
    27,
    9,
    8,
    1,
    28
   ],
   "switches": [
    {
     "pos": 15,
     "color": "cyan",
     "mode": "open"
    },
    {
     "pos": 21,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 6,
     "color": "pink",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 24,
     "color": "cyan"
    },
    {
     "pos": 31,
     "color": "amber"
    },
    {
     "pos": 39,
     "color": "pink"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 15,
   "parCmds": 13,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L40",
  "num": 40,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mê cung ánh dương",
  "goal": "Dẫn robot nhặt đủ 5 sao và mở cổng Lam, Cam, Hồng rồi về đích trong 11 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S4_L40",
  "skillLabel": "Kết hợp khối lặp [ ... ] với công tắc mở và đảo chiều cổng",
  "novelty": "Màn 40 (Chặng 4): lưới 8×6 với 5 sao và 3 cổng màu",
  "winRule": "Nhặt đủ 5 sao và tới ô Đích trong tối đa 11 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 9 ô lệnh",
  "seed": 1340,
  "signature": "G03_SIG_40_8X6_S5_G3",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 24,
   "goal": 31,
   "walls": [
    45,
    46,
    40,
    47,
    25,
    15,
    37,
    36,
    2,
    0,
    26,
    10,
    20
   ],
   "stars": [
    3,
    23,
    22,
    19,
    30
   ],
   "switches": [
    {
     "pos": 35,
     "color": "cyan",
     "mode": "open"
    },
    {
     "pos": 16,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 38,
     "color": "pink",
     "mode": "toggle"
    }
   ],
   "gates": [
    {
     "pos": 27,
     "color": "cyan"
    },
    {
     "pos": 18,
     "color": "amber"
    },
    {
     "pos": 34,
     "color": "pink"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 11,
   "parCmds": 9,
   "stepDelay": 0.24
  }
 },
 {
  "code": "G03_L41",
  "num": 41,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đường ray sao chổi",
  "goal": "Dẫn robot nhặt đủ 6 sao và mở cổng Hồng, Lam, Cam rồi về đích trong 13 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S5_L41",
  "skillLabel": "Hoạch định lộ trình tối ưu trên lưới 8×6 đa cổng và nhiều sao",
  "novelty": "Màn 41 (Chặng 5): lưới 8×6 với 6 sao và 3 cổng màu",
  "winRule": "Nhặt đủ 6 sao và tới ô Đích trong tối đa 13 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 11 ô lệnh",
  "seed": 1341,
  "signature": "G03_SIG_41_8X6_S6_G3",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 40,
   "goal": 7,
   "walls": [
    45,
    28,
    35,
    9,
    27,
    33,
    25,
    3,
    20,
    22,
    44,
    38,
    19
   ],
   "stars": [
    15,
    1,
    6,
    10,
    0,
    13
   ],
   "switches": [
    {
     "pos": 46,
     "color": "pink",
     "mode": "open"
    },
    {
     "pos": 23,
     "color": "cyan",
     "mode": "open"
    },
    {
     "pos": 42,
     "color": "amber",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 26,
     "color": "pink"
    },
    {
     "pos": 39,
     "color": "cyan"
    },
    {
     "pos": 24,
     "color": "amber"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 13,
   "parCmds": 11,
   "stepDelay": 0.2
  }
 },
 {
  "code": "G03_L42",
  "num": 42,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cổng ngọc ba tầng",
  "goal": "Dẫn robot nhặt đủ 6 sao và mở cổng Cam, Hồng, Lam rồi về đích trong 14 ô lệnh",
  "hint": "Dùng khối lặp [ ... ]×2 hoặc ×3 kết hợp lệnh lặp bước để rút gọn chương trình",
  "skillTag": "G03_S5_L42",
  "skillLabel": "Hoạch định lộ trình tối ưu trên lưới 8×6 đa cổng và nhiều sao",
  "novelty": "Màn 42 (Chặng 5): lưới 8×6 với 6 sao và 3 cổng màu",
  "winRule": "Nhặt đủ 6 sao và tới ô Đích trong tối đa 14 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 12 ô lệnh",
  "seed": 1342,
  "signature": "G03_SIG_42_8X6_S6_G3",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 7,
   "goal": 40,
   "walls": [
    35,
    41,
    17,
    22,
    38,
    8,
    42,
    29,
    21,
    30,
    10,
    37,
    18
   ],
   "stars": [
    19,
    13,
    11,
    4,
    14,
    12
   ],
   "switches": [
    {
     "pos": 20,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 9,
     "color": "pink",
     "mode": "open"
    },
    {
     "pos": 25,
     "color": "cyan",
     "mode": "toggle"
    }
   ],
   "gates": [
    {
     "pos": 26,
     "color": "amber"
    },
    {
     "pos": 1,
     "color": "pink"
    },
    {
     "pos": 15,
     "color": "cyan"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 14,
   "parCmds": 12,
   "stepDelay": 0.2
  }
 },
 {
  "code": "G03_L43",
  "num": 43,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bước nhảy siêu tốc",
  "goal": "Dẫn robot nhặt đủ 6 sao và mở cổng Cam, Hồng, Lam rồi về đích trong 13 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S5_L43",
  "skillLabel": "Hoạch định lộ trình tối ưu trên lưới 8×6 đa cổng và nhiều sao",
  "novelty": "Màn 43 (Chặng 5): lưới 8×6 với 6 sao và 3 cổng màu",
  "winRule": "Nhặt đủ 6 sao và tới ô Đích trong tối đa 13 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 11 ô lệnh",
  "seed": 1343,
  "signature": "G03_SIG_43_8X6_S6_G3",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 24,
   "goal": 31,
   "walls": [
    21,
    15,
    19,
    39,
    27,
    17,
    45,
    47,
    38,
    2,
    44,
    8,
    22
   ],
   "stars": [
    35,
    36,
    9,
    29,
    33,
    13
   ],
   "switches": [
    {
     "pos": 0,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 23,
     "color": "pink",
     "mode": "open"
    },
    {
     "pos": 26,
     "color": "cyan",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 4,
     "color": "amber"
    },
    {
     "pos": 18,
     "color": "pink"
    },
    {
     "pos": 20,
     "color": "cyan"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 13,
   "parCmds": 11,
   "stepDelay": 0.2
  }
 },
 {
  "code": "G03_L44",
  "num": 44,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đảo sao song sinh",
  "goal": "Dẫn robot nhặt đủ 6 sao và mở cổng Cam, Lam, Hồng rồi về đích trong 11 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S5_L44",
  "skillLabel": "Hoạch định lộ trình tối ưu trên lưới 8×6 đa cổng và nhiều sao",
  "novelty": "Màn 44 (Chặng 5): lưới 8×6 với 6 sao và 3 cổng màu",
  "winRule": "Nhặt đủ 6 sao và tới ô Đích trong tối đa 11 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 9 ô lệnh",
  "seed": 1344,
  "signature": "G03_SIG_44_8X6_S6_G3",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 47,
   "goal": 0,
   "walls": [
    16,
    18,
    17,
    37,
    1,
    34,
    29,
    40,
    43,
    27,
    14,
    25,
    13
   ],
   "stars": [
    11,
    28,
    3,
    36,
    46,
    9
   ],
   "switches": [
    {
     "pos": 31,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 35,
     "color": "cyan",
     "mode": "open"
    },
    {
     "pos": 30,
     "color": "pink",
     "mode": "toggle"
    }
   ],
   "gates": [
    {
     "pos": 20,
     "color": "amber"
    },
    {
     "pos": 24,
     "color": "cyan"
    },
    {
     "pos": 23,
     "color": "pink"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 11,
   "parCmds": 9,
   "stepDelay": 0.2
  }
 },
 {
  "code": "G03_L45",
  "num": 45,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Khóa đôi chuyển mạch",
  "goal": "Dẫn robot nhặt đủ 6 sao và mở cổng Cam, Lam, Hồng rồi về đích trong 16 ô lệnh",
  "hint": "Dùng khối lặp [ ... ]×2 hoặc ×3 kết hợp lệnh lặp bước để rút gọn chương trình",
  "skillTag": "G03_S5_L45",
  "skillLabel": "Hoạch định lộ trình tối ưu trên lưới 8×6 đa cổng và nhiều sao",
  "novelty": "Màn 45 (Chặng 5): lưới 8×6 với 6 sao và 3 cổng màu",
  "winRule": "Nhặt đủ 6 sao và tới ô Đích trong tối đa 16 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 14 ô lệnh",
  "seed": 1345,
  "signature": "G03_SIG_45_8X6_S6_G3",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 24,
   "goal": 31,
   "walls": [
    39,
    20,
    41,
    14,
    40,
    16,
    27,
    18,
    13,
    5,
    2,
    7,
    6,
    11
   ],
   "stars": [
    29,
    44,
    42,
    47,
    46,
    35
   ],
   "switches": [
    {
     "pos": 22,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 1,
     "color": "cyan",
     "mode": "open"
    },
    {
     "pos": 37,
     "color": "pink",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 28,
     "color": "amber"
    },
    {
     "pos": 34,
     "color": "cyan"
    },
    {
     "pos": 21,
     "color": "pink"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 16,
   "parCmds": 14,
   "stepDelay": 0.2
  }
 },
 {
  "code": "G03_L46",
  "num": 46,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đường xoắn thiên hà",
  "goal": "Dẫn robot nhặt đủ 6 sao và mở cổng Cam, Hồng, Lam rồi về đích trong 12 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S5_L46",
  "skillLabel": "Hoạch định lộ trình tối ưu trên lưới 8×6 đa cổng và nhiều sao",
  "novelty": "Màn 46 (Chặng 5): lưới 8×6 với 6 sao và 3 cổng màu",
  "winRule": "Nhặt đủ 6 sao và tới ô Đích trong tối đa 12 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 10 ô lệnh",
  "seed": 1346,
  "signature": "G03_SIG_46_8X6_S6_G3",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 24,
   "goal": 31,
   "walls": [
    39,
    38,
    6,
    40,
    35,
    9,
    46,
    23,
    45,
    3,
    17,
    18,
    2,
    34
   ],
   "stars": [
    42,
    25,
    33,
    15,
    28,
    22
   ],
   "switches": [
    {
     "pos": 44,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 37,
     "color": "pink",
     "mode": "open"
    },
    {
     "pos": 27,
     "color": "cyan",
     "mode": "toggle"
    }
   ],
   "gates": [
    {
     "pos": 36,
     "color": "amber"
    },
    {
     "pos": 19,
     "color": "pink"
    },
    {
     "pos": 12,
     "color": "cyan"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 12,
   "parCmds": 10,
   "stepDelay": 0.2
  }
 },
 {
  "code": "G03_L47",
  "num": 47,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Chiến dịch sao vàng",
  "goal": "Dẫn robot nhặt đủ 6 sao và mở cổng Hồng, Cam, Lam rồi về đích trong 15 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S5_L47",
  "skillLabel": "Hoạch định lộ trình tối ưu trên lưới 8×6 đa cổng và nhiều sao",
  "novelty": "Màn 47 (Chặng 5): lưới 8×6 với 6 sao và 3 cổng màu",
  "winRule": "Nhặt đủ 6 sao và tới ô Đích trong tối đa 15 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 13 ô lệnh",
  "seed": 1347,
  "signature": "G03_SIG_47_8X6_S6_G3",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 7,
   "goal": 40,
   "walls": [
    28,
    43,
    32,
    20,
    11,
    38,
    1,
    17,
    42,
    45,
    46,
    15,
    16,
    29
   ],
   "stars": [
    8,
    27,
    34,
    37,
    10,
    4
   ],
   "switches": [
    {
     "pos": 18,
     "color": "pink",
     "mode": "open"
    },
    {
     "pos": 44,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 9,
     "color": "cyan",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 35,
     "color": "pink"
    },
    {
     "pos": 25,
     "color": "amber"
    },
    {
     "pos": 41,
     "color": "cyan"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 15,
   "parCmds": 13,
   "stepDelay": 0.2
  }
 },
 {
  "code": "G03_L48",
  "num": 48,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mạch điện không gian",
  "goal": "Dẫn robot nhặt đủ 6 sao và mở cổng Cam, Hồng, Lam rồi về đích trong 16 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S5_L48",
  "skillLabel": "Hoạch định lộ trình tối ưu trên lưới 8×6 đa cổng và nhiều sao",
  "novelty": "Màn 48 (Chặng 5): lưới 8×6 với 6 sao và 3 cổng màu",
  "winRule": "Nhặt đủ 6 sao và tới ô Đích trong tối đa 16 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 14 ô lệnh",
  "seed": 1348,
  "signature": "G03_SIG_48_8X6_S6_G3",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 47,
   "goal": 0,
   "walls": [
    5,
    17,
    34,
    20,
    26,
    41,
    29,
    28,
    6,
    7,
    8,
    23,
    38,
    21
   ],
   "stars": [
    44,
    19,
    45,
    27,
    9,
    11
   ],
   "switches": [
    {
     "pos": 12,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 13,
     "color": "pink",
     "mode": "open"
    },
    {
     "pos": 33,
     "color": "cyan",
     "mode": "toggle"
    }
   ],
   "gates": [
    {
     "pos": 46,
     "color": "amber"
    },
    {
     "pos": 10,
     "color": "pink"
    },
    {
     "pos": 43,
     "color": "cyan"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 16,
   "parCmds": 14,
   "stepDelay": 0.2
  }
 },
 {
  "code": "G03_L49",
  "num": 49,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hành trình kỳ diệu",
  "goal": "Dẫn robot nhặt đủ 6 sao và mở cổng Cam, Hồng, Lam rồi về đích trong 12 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S5_L49",
  "skillLabel": "Hoạch định lộ trình tối ưu trên lưới 8×6 đa cổng và nhiều sao",
  "novelty": "Màn 49 (Chặng 5): lưới 8×6 với 6 sao và 3 cổng màu",
  "winRule": "Nhặt đủ 6 sao và tới ô Đích trong tối đa 12 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 10 ô lệnh",
  "seed": 1349,
  "signature": "G03_SIG_49_8X6_S6_G3",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 40,
   "goal": 7,
   "walls": [
    12,
    6,
    9,
    3,
    34,
    22,
    1,
    30,
    26,
    45,
    11,
    41,
    4,
    14
   ],
   "stars": [
    18,
    33,
    15,
    20,
    13,
    32
   ],
   "switches": [
    {
     "pos": 25,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 35,
     "color": "pink",
     "mode": "open"
    },
    {
     "pos": 29,
     "color": "cyan",
     "mode": "open"
    }
   ],
   "gates": [
    {
     "pos": 37,
     "color": "amber"
    },
    {
     "pos": 46,
     "color": "pink"
    },
    {
     "pos": 28,
     "color": "cyan"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 12,
   "parCmds": 10,
   "stepDelay": 0.2
  }
 },
 {
  "code": "G03_L50",
  "num": 50,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đỉnh cao săn sao",
  "goal": "Dẫn robot nhặt đủ 6 sao và mở cổng Hồng, Cam, Lam rồi về đích trong 15 ô lệnh",
  "hint": "Tận dụng nút ×2, ×3 để đi thẳng nhiều ô mà không tốn thêm ô lệnh",
  "skillTag": "G03_S5_L50",
  "skillLabel": "Hoạch định lộ trình tối ưu trên lưới 8×6 đa cổng và nhiều sao",
  "novelty": "Màn 50 (Chặng 5): lưới 8×6 với 6 sao và 3 cổng màu",
  "winRule": "Nhặt đủ 6 sao và tới ô Đích trong tối đa 15 ô lệnh",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 13 ô lệnh",
  "seed": 1350,
  "signature": "G03_SIG_50_8X6_S6_G3",
  "config": {
   "cols": 8,
   "rows": 6,
   "start": 24,
   "goal": 31,
   "walls": [
    4,
    27,
    0,
    15,
    29,
    32,
    20,
    9,
    13,
    37,
    12,
    30,
    38,
    21
   ],
   "stars": [
    34,
    8,
    35,
    3,
    39,
    42
   ],
   "switches": [
    {
     "pos": 43,
     "color": "pink",
     "mode": "open"
    },
    {
     "pos": 23,
     "color": "amber",
     "mode": "open"
    },
    {
     "pos": 19,
     "color": "cyan",
     "mode": "toggle"
    }
   ],
   "gates": [
    {
     "pos": 2,
     "color": "pink"
    },
    {
     "pos": 7,
     "color": "amber"
    },
    {
     "pos": 11,
     "color": "cyan"
    }
   ],
   "allowRepeat": true,
   "allowLoopBlock": true,
   "maxCmds": 15,
   "parCmds": 13,
   "stepDelay": 0.2
  }
 }
];

 const EXTRA_04_21_50 = [
 {
  "code": "G04_L21",
  "num": 21,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Khe đá hai van",
  "goal": "Dẫn suối từ 1 nguồn tới 2 vườn hoa, xử lý 2 chỗ rò và 2 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S3_L21",
  "skillLabel": "Phân nhánh dẫn nước kết hợp khóa van xả và vá rò nhiều điểm",
  "novelty": "Màn 21 (Chặng 3): 1 nguồn cấp • 2 vườn hoa • 2 van • 2 điểm rò",
  "winRule": "Cả 2 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 23 lượt thao tác",
  "seed": 1421,
  "signature": "G04_SIG_21_S1_G2_V2_L2",
  "config": {
   "sources": [
    {
     "cell": 21,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    }
   ],
   "movesLimit": 34,
   "parMoves": 23,
   "cells": [
    {
     "mask": 6,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L22",
  "num": 22,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Dòng chảy chia ba",
  "goal": "Dẫn suối từ 1 nguồn tới 2 vườn hoa, xử lý 2 chỗ rò và 2 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S3_L22",
  "skillLabel": "Phân nhánh dẫn nước kết hợp khóa van xả và vá rò nhiều điểm",
  "novelty": "Màn 22 (Chặng 3): 1 nguồn cấp • 2 vườn hoa • 2 van • 2 điểm rò",
  "winRule": "Cả 2 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 16 lượt thao tác",
  "seed": 1422,
  "signature": "G04_SIG_22_S1_G2_V2_L2",
  "config": {
   "sources": [
    {
     "cell": 7,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    }
   ],
   "movesLimit": 27,
   "parMoves": 16,
   "cells": [
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 4,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 4,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L23",
  "num": 23,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Suối ngầm tầng hai",
  "goal": "Dẫn suối từ 1 nguồn tới 2 vườn hoa, xử lý 2 chỗ rò và 2 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S3_L23",
  "skillLabel": "Phân nhánh dẫn nước kết hợp khóa van xả và vá rò nhiều điểm",
  "novelty": "Màn 23 (Chặng 3): 1 nguồn cấp • 2 vườn hoa • 2 van • 2 điểm rò",
  "winRule": "Cả 2 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 20 lượt thao tác",
  "seed": 1423,
  "signature": "G04_SIG_23_S1_G2_V2_L2",
  "config": {
   "sources": [
    {
     "cell": 7,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    }
   ],
   "movesLimit": 31,
   "parMoves": 20,
   "cells": [
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L24",
  "num": 24,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mạch nước song đôi",
  "goal": "Dẫn suối từ 1 nguồn tới 2 vườn hoa, xử lý 2 chỗ rò và 2 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S3_L24",
  "skillLabel": "Phân nhánh dẫn nước kết hợp khóa van xả và vá rò nhiều điểm",
  "novelty": "Màn 24 (Chặng 3): 1 nguồn cấp • 2 vườn hoa • 2 van • 2 điểm rò",
  "winRule": "Cả 2 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 16 lượt thao tác",
  "seed": 1424,
  "signature": "G04_SIG_24_S1_G2_V2_L2",
  "config": {
   "sources": [
    {
     "cell": 21,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    }
   ],
   "movesLimit": 27,
   "parMoves": 16,
   "cells": [
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 12,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L25",
  "num": 25,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cửa van giữ áp",
  "goal": "Dẫn suối từ 1 nguồn tới 2 vườn hoa, xử lý 2 chỗ rò và 2 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S3_L25",
  "skillLabel": "Phân nhánh dẫn nước kết hợp khóa van xả và vá rò nhiều điểm",
  "novelty": "Màn 25 (Chặng 3): 1 nguồn cấp • 2 vườn hoa • 2 van • 2 điểm rò",
  "winRule": "Cả 2 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 15 lượt thao tác",
  "seed": 1425,
  "signature": "G04_SIG_25_S1_G2_V2_L2",
  "config": {
   "sources": [
    {
     "cell": 14,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    }
   ],
   "movesLimit": 26,
   "parMoves": 15,
   "cells": [
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 6,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L26",
  "num": 26,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Ống nứt sườn đồi",
  "goal": "Dẫn suối từ 1 nguồn tới 3 vườn hoa, xử lý 2 chỗ rò và 2 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S3_L26",
  "skillLabel": "Phân nhánh dẫn nước kết hợp khóa van xả và vá rò nhiều điểm",
  "novelty": "Màn 26 (Chặng 3): 1 nguồn cấp • 3 vườn hoa • 2 van • 2 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 17 lượt thao tác",
  "seed": 1426,
  "signature": "G04_SIG_26_S1_G3_V2_L2",
  "config": {
   "sources": [
    {
     "cell": 14,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 28,
   "parMoves": 17,
   "cells": [
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L27",
  "num": 27,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Ba nhánh hội tụ",
  "goal": "Dẫn suối từ 1 nguồn tới 3 vườn hoa, xử lý 2 chỗ rò và 2 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S3_L27",
  "skillLabel": "Phân nhánh dẫn nước kết hợp khóa van xả và vá rò nhiều điểm",
  "novelty": "Màn 27 (Chặng 3): 1 nguồn cấp • 3 vườn hoa • 2 van • 2 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 19 lượt thao tác",
  "seed": 1427,
  "signature": "G04_SIG_27_S1_G3_V2_L2",
  "config": {
   "sources": [
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 30,
   "parMoves": 19,
   "cells": [
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 4,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 4,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L28",
  "num": 28,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Khóa xả thượng nguồn",
  "goal": "Dẫn suối từ 1 nguồn tới 3 vườn hoa, xử lý 2 chỗ rò và 2 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S3_L28",
  "skillLabel": "Phân nhánh dẫn nước kết hợp khóa van xả và vá rò nhiều điểm",
  "novelty": "Màn 28 (Chặng 3): 1 nguồn cấp • 3 vườn hoa • 2 van • 2 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 25 lượt thao tác",
  "seed": 1428,
  "signature": "G04_SIG_28_S1_G3_V2_L2",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 36,
   "parMoves": 25,
   "cells": [
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L29",
  "num": 29,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đập tràn ba vườn",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 2 chỗ rò và 2 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S3_L29",
  "skillLabel": "Phân nhánh dẫn nước kết hợp khóa van xả và vá rò nhiều điểm",
  "novelty": "Màn 29 (Chặng 3): 2 nguồn cấp • 3 vườn hoa • 2 van • 2 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 22 lượt thao tác",
  "seed": 1429,
  "signature": "G04_SIG_29_S2_G3_V2_L2",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 33,
   "parMoves": 22,
   "cells": [
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 4,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 4,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 15,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 15,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L30",
  "num": 30,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hợp lưu chặng ba",
  "goal": "Dẫn suối từ 1 nguồn tới 3 vườn hoa, xử lý 2 chỗ rò và 2 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S3_L30",
  "skillLabel": "Phân nhánh dẫn nước kết hợp khóa van xả và vá rò nhiều điểm",
  "novelty": "Màn 30 (Chặng 3): 1 nguồn cấp • 3 vườn hoa • 2 van • 2 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 18 lượt thao tác",
  "seed": 1430,
  "signature": "G04_SIG_30_S1_G3_V2_L2",
  "config": {
   "sources": [
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 29,
   "parMoves": 18,
   "cells": [
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L31",
  "num": 31,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mạng lưới chữ T",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 3 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S4_L31",
  "skillLabel": "Điều phối đồng thời nguồn suối, van đóng/mở và các đoạn ống cố định",
  "novelty": "Màn 31 (Chặng 4): 2 nguồn cấp • 3 vườn hoa • 3 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 28 lượt thao tác",
  "seed": 1431,
  "signature": "G04_SIG_31_S2_G3_V3_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 41,
   "parMoves": 28,
   "cells": [
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L32",
  "num": 32,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Áp lực đỉnh dốc",
  "goal": "Dẫn suối từ 1 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 3 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S4_L32",
  "skillLabel": "Điều phối đồng thời nguồn suối, van đóng/mở và các đoạn ống cố định",
  "novelty": "Màn 32 (Chặng 4): 1 nguồn cấp • 3 vườn hoa • 3 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 14 lượt thao tác",
  "seed": 1432,
  "signature": "G04_SIG_32_S1_G3_V3_L3",
  "config": {
   "sources": [
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 27,
   "parMoves": 14,
   "cells": [
    {
     "mask": 4,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 4,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L33",
  "num": 33,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hai nguồn song song",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 3 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S4_L33",
  "skillLabel": "Điều phối đồng thời nguồn suối, van đóng/mở và các đoạn ống cố định",
  "novelty": "Màn 33 (Chặng 4): 2 nguồn cấp • 3 vườn hoa • 3 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 22 lượt thao tác",
  "seed": 1433,
  "signature": "G04_SIG_33_S2_G3_V3_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 35,
   "parMoves": 22,
   "cells": [
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 4,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 4,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 12,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 15,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 15,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L34",
  "num": 34,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Khúc quanh bốn van",
  "goal": "Dẫn suối từ 1 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 3 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S4_L34",
  "skillLabel": "Điều phối đồng thời nguồn suối, van đóng/mở và các đoạn ống cố định",
  "novelty": "Màn 34 (Chặng 4): 1 nguồn cấp • 3 vườn hoa • 3 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 14 lượt thao tác",
  "seed": 1434,
  "signature": "G04_SIG_34_S1_G3_V3_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 27,
   "parMoves": 14,
   "cells": [
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 15,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 15,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L35",
  "num": 35,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vườn hoa tầng mây",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 3 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S4_L35",
  "skillLabel": "Điều phối đồng thời nguồn suối, van đóng/mở và các đoạn ống cố định",
  "novelty": "Màn 35 (Chặng 4): 2 nguồn cấp • 3 vườn hoa • 3 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 19 lượt thao tác",
  "seed": 1435,
  "signature": "G04_SIG_35_S2_G3_V3_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 32,
   "parMoves": 19,
   "cells": [
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L36",
  "num": 36,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đường ống xuyên đá",
  "goal": "Dẫn suối từ 1 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 3 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S4_L36",
  "skillLabel": "Điều phối đồng thời nguồn suối, van đóng/mở và các đoạn ống cố định",
  "novelty": "Màn 36 (Chặng 4): 1 nguồn cấp • 3 vườn hoa • 3 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 18 lượt thao tác",
  "seed": 1436,
  "signature": "G04_SIG_36_S1_G3_V3_L3",
  "config": {
   "sources": [
    {
     "cell": 7,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 31,
   "parMoves": 18,
   "cells": [
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 12,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 15,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 15,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L37",
  "num": 37,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đập ngăn bốn nhánh",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 3 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S4_L37",
  "skillLabel": "Điều phối đồng thời nguồn suối, van đóng/mở và các đoạn ống cố định",
  "novelty": "Màn 37 (Chặng 4): 2 nguồn cấp • 3 vườn hoa • 3 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 22 lượt thao tác",
  "seed": 1437,
  "signature": "G04_SIG_37_S2_G3_V3_L3",
  "config": {
   "sources": [
    {
     "cell": 7,
     "dir": 3
    },
    {
     "cell": 21,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 35,
   "parMoves": 22,
   "cells": [
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 12,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L38",
  "num": 38,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Suối nguồn liên kết",
  "goal": "Dẫn suối từ 1 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 3 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S4_L38",
  "skillLabel": "Điều phối đồng thời nguồn suối, van đóng/mở và các đoạn ống cố định",
  "novelty": "Màn 38 (Chặng 4): 1 nguồn cấp • 3 vườn hoa • 3 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 15 lượt thao tác",
  "seed": 1438,
  "signature": "G04_SIG_38_S1_G3_V3_L3",
  "config": {
   "sources": [
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 28,
   "parMoves": 15,
   "cells": [
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L39",
  "num": 39,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mạch ngầm áp cao",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 3 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S4_L39",
  "skillLabel": "Điều phối đồng thời nguồn suối, van đóng/mở và các đoạn ống cố định",
  "novelty": "Màn 39 (Chặng 4): 2 nguồn cấp • 3 vườn hoa • 3 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 20 lượt thao tác",
  "seed": 1439,
  "signature": "G04_SIG_39_S2_G3_V3_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 33,
   "parMoves": 20,
   "cells": [
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 4,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 4,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 4,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 4,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L40",
  "num": 40,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bản giao hưởng nước",
  "goal": "Dẫn suối từ 1 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 3 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S4_L40",
  "skillLabel": "Điều phối đồng thời nguồn suối, van đóng/mở và các đoạn ống cố định",
  "novelty": "Màn 40 (Chặng 4): 1 nguồn cấp • 3 vườn hoa • 3 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 22 lượt thao tác",
  "seed": 1440,
  "signature": "G04_SIG_40_S1_G3_V3_L3",
  "config": {
   "sources": [
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 35,
   "parMoves": 22,
   "cells": [
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L41",
  "num": 41,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Kênh dẫn ba tầng",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 4 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S5_L41",
  "skillLabel": "Làm chủ mạng thủy lợi 7×5 đa nguồn, đa vườn, đa van và vá rò áp cao",
  "novelty": "Màn 41 (Chặng 5): 2 nguồn cấp • 3 vườn hoa • 4 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 20 lượt thao tác",
  "seed": 1441,
  "signature": "G04_SIG_41_S2_G3_V4_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 33,
   "parMoves": 20,
   "cells": [
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L42",
  "num": 42,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hợp lưu hai thung lũng",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 4 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S5_L42",
  "skillLabel": "Làm chủ mạng thủy lợi 7×5 đa nguồn, đa vườn, đa van và vá rò áp cao",
  "novelty": "Màn 42 (Chặng 5): 2 nguồn cấp • 3 vườn hoa • 4 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 22 lượt thao tác",
  "seed": 1442,
  "signature": "G04_SIG_42_S2_G3_V4_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 35,
   "parMoves": 22,
   "cells": [
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 4,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 4,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L43",
  "num": 43,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Van khóa liên hoàn",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 4 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S5_L43",
  "skillLabel": "Làm chủ mạng thủy lợi 7×5 đa nguồn, đa vườn, đa van và vá rò áp cao",
  "novelty": "Màn 43 (Chặng 5): 2 nguồn cấp • 3 vườn hoa • 4 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 24 lượt thao tác",
  "seed": 1443,
  "signature": "G04_SIG_43_S2_G3_V4_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 37,
   "parMoves": 24,
   "cells": [
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 4,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 4,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 12,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 15,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 15,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L44",
  "num": 44,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đường ống pha lê",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 4 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S5_L44",
  "skillLabel": "Làm chủ mạng thủy lợi 7×5 đa nguồn, đa vườn, đa van và vá rò áp cao",
  "novelty": "Màn 44 (Chặng 5): 2 nguồn cấp • 3 vườn hoa • 4 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 25 lượt thao tác",
  "seed": 1444,
  "signature": "G04_SIG_44_S2_G3_V4_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 38,
   "parMoves": 25,
   "cells": [
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 12,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 11,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L45",
  "num": 45,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cửa xả áp kép",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 4 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S5_L45",
  "skillLabel": "Làm chủ mạng thủy lợi 7×5 đa nguồn, đa vườn, đa van và vá rò áp cao",
  "novelty": "Màn 45 (Chặng 5): 2 nguồn cấp • 3 vườn hoa • 4 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 27 lượt thao tác",
  "seed": 1445,
  "signature": "G04_SIG_45_S2_G3_V4_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 40,
   "parMoves": 27,
   "cells": [
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L46",
  "num": 46,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Dòng suối trăm hoa",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 4 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S5_L46",
  "skillLabel": "Làm chủ mạng thủy lợi 7×5 đa nguồn, đa vườn, đa van và vá rò áp cao",
  "novelty": "Màn 46 (Chặng 5): 2 nguồn cấp • 3 vườn hoa • 4 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 22 lượt thao tác",
  "seed": 1446,
  "signature": "G04_SIG_46_S2_G3_V4_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 35,
   "parMoves": 22,
   "cells": [
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L47",
  "num": 47,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hệ thống tuần hoàn",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 4 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S5_L47",
  "skillLabel": "Làm chủ mạng thủy lợi 7×5 đa nguồn, đa vườn, đa van và vá rò áp cao",
  "novelty": "Màn 47 (Chặng 5): 2 nguồn cấp • 3 vườn hoa • 4 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 22 lượt thao tác",
  "seed": 1447,
  "signature": "G04_SIG_47_S2_G3_V4_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 35,
   "parMoves": 22,
   "cells": [
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 14,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L48",
  "num": 48,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đập thủy lợi vàng",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 4 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S5_L48",
  "skillLabel": "Làm chủ mạng thủy lợi 7×5 đa nguồn, đa vườn, đa van và vá rò áp cao",
  "novelty": "Màn 48 (Chặng 5): 2 nguồn cấp • 3 vườn hoa • 4 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 24 lượt thao tác",
  "seed": 1448,
  "signature": "G04_SIG_48_S2_G3_V4_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 37,
   "parMoves": 24,
   "cells": [
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 15,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 15,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 6,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L49",
  "num": 49,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mạng lưới đại ngàn",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 4 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S5_L49",
  "skillLabel": "Làm chủ mạng thủy lợi 7×5 đa nguồn, đa vườn, đa van và vá rò áp cao",
  "novelty": "Màn 49 (Chặng 5): 2 nguồn cấp • 3 vườn hoa • 4 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 23 lượt thao tác",
  "seed": 1449,
  "signature": "G04_SIG_49_S2_G3_V4_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 36,
   "parMoves": 23,
   "cells": [
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 2,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 2,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 9,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 },
 {
  "code": "G04_L50",
  "num": 50,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Kỳ quan suối vườn",
  "goal": "Dẫn suối từ 2 nguồn tới 3 vườn hoa, xử lý 3 chỗ rò và 4 van điều tiết",
  "hint": "Khóa các van dẫn ra hố Xả, mở van chặn mạch chính, vá điểm rò và xoay thông ống về đủ các vườn",
  "skillTag": "G04_S5_L50",
  "skillLabel": "Làm chủ mạng thủy lợi 7×5 đa nguồn, đa vườn, đa van và vá rò áp cao",
  "novelty": "Màn 50 (Chặng 5): 2 nguồn cấp • 3 vườn hoa • 4 van • 3 điểm rò",
  "winRule": "Cả 3 vườn hoa cùng nở rộ và giữ áp lực nước đạt 100%",
  "bonusRule": "Đạt 3 sao khi hoàn thành trong tối đa 23 lượt thao tác",
  "seed": 1450,
  "signature": "G04_SIG_50_S2_G3_V4_L3",
  "config": {
   "sources": [
    {
     "cell": 0,
     "dir": 3
    },
    {
     "cell": 28,
     "dir": 3
    }
   ],
   "gardens": [
    {
     "cell": 6,
     "dir": 1,
     "name": "Vườn Hồng",
     "color": "#ff8ecd"
    },
    {
     "cell": 20,
     "dir": 1,
     "name": "Vườn Cúc",
     "color": "#ffd952"
    },
    {
     "cell": 34,
     "dir": 1,
     "name": "Vườn Sen",
     "color": "#8bf0ff"
    }
   ],
   "movesLimit": 36,
   "parMoves": 23,
   "cells": [
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 12,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 12,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 6,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 11,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 13,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 14,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": false,
     "solMask": 10,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 13,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 3,
     "kind": "valve",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 3,
     "solOpen": false,
     "solRepaired": true
    },
    {
     "mask": 8,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 8,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 7,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 7,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 5,
     "kind": "leak",
     "open": true,
     "repaired": false,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 1,
     "kind": "drain",
     "open": true,
     "repaired": true,
     "fixed": true,
     "solMask": 1,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 10,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": null,
     "solOpen": null,
     "solRepaired": null
    },
    {
     "mask": 5,
     "kind": "valve",
     "open": false,
     "repaired": true,
     "fixed": true,
     "solMask": 5,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 9,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 0,
     "kind": "rock",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 0,
     "solOpen": true,
     "solRepaired": true
    },
    {
     "mask": 9,
     "kind": "pipe",
     "open": true,
     "repaired": true,
     "fixed": false,
     "solMask": 3,
     "solOpen": true,
     "solRepaired": true
    }
   ]
  }
 }
];

 const EXTRA_05_21_50 = [
 {
  "code": "G05_L21",
  "num": 21,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Ngọn đồi gió mát",
  "goal": "Gieo hạt chính xác vào 4 chậu hoa giữa gió đổi chiều và 1 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S3_L21",
  "skillLabel": "Ước lượng góc bắn tránh mái che khi gió ngược/xuôi đổi chiều",
  "novelty": "Màn 21 (Chặng 3): 4 chậu hoa • 1 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 4 chậu trong tối đa 11 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 6 hạt",
  "seed": 5021,
  "signature": "G05_SIG_21_P4_R1_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 11,
   "bonusMaxShots": 6,
   "challengeShots": 5,
   "roofs": [
    {
     "x": 427,
     "y": 340,
     "w": 126,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 532,
     "y": 442,
     "hitRadius": 55,
     "wind": 63,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 680,
     "y": 459,
     "hitRadius": 55,
     "wind": -47,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 827,
     "y": 277,
     "hitRadius": 55,
     "wind": 74,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 30,
     "moveSpeed": 1.14,
     "phase": 1.2
    },
    {
     "x": 1048,
     "y": 404,
     "hitRadius": 55,
     "wind": -56,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 38,
     "moveSpeed": 1.19,
     "phase": 1.8
    }
   ]
  }
 },
 {
  "code": "G05_L22",
  "num": 22,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vườn hoa sườn dốc",
  "goal": "Gieo hạt chính xác vào 4 chậu hoa giữa gió đổi chiều và 1 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S3_L22",
  "skillLabel": "Ước lượng góc bắn tránh mái che khi gió ngược/xuôi đổi chiều",
  "novelty": "Màn 22 (Chặng 3): 4 chậu hoa • 1 tán che • 1 chậu di chuyển",
  "winRule": "Gieo trúng cả 4 chậu trong tối đa 11 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 6 hạt",
  "seed": 5022,
  "signature": "G05_SIG_22_P4_R1_M1",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 11,
   "bonusMaxShots": 6,
   "challengeShots": 5,
   "roofs": [
    {
     "x": 537,
     "y": 293,
     "w": 97,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 511,
     "y": 453,
     "hitRadius": 55,
     "wind": 69,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 689,
     "y": 426,
     "hitRadius": 55,
     "wind": -74,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 886,
     "y": 469,
     "hitRadius": 55,
     "wind": 105,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 1010,
     "y": 445,
     "hitRadius": 55,
     "wind": -78,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 27,
     "moveSpeed": 1.15,
     "phase": 1.8
    }
   ]
  }
 },
 {
  "code": "G05_L23",
  "num": 23,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bốn chậu vượt mái",
  "goal": "Gieo hạt chính xác vào 4 chậu hoa giữa gió đổi chiều và 1 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S3_L23",
  "skillLabel": "Ước lượng góc bắn tránh mái che khi gió ngược/xuôi đổi chiều",
  "novelty": "Màn 23 (Chặng 3): 4 chậu hoa • 1 tán che • 0 chậu di chuyển",
  "winRule": "Gieo trúng cả 4 chậu trong tối đa 11 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 6 hạt",
  "seed": 5023,
  "signature": "G05_SIG_23_P4_R1_M0",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 11,
   "bonusMaxShots": 6,
   "challengeShots": 5,
   "roofs": [
    {
     "x": 510,
     "y": 347,
     "w": 108,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 505,
     "y": 438,
     "hitRadius": 55,
     "wind": 47,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 659,
     "y": 449,
     "hitRadius": 55,
     "wind": -77,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 883,
     "y": 386,
     "hitRadius": 55,
     "wind": 88,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 1050,
     "y": 476,
     "hitRadius": 55,
     "wind": -51,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    }
   ]
  }
 },
 {
  "code": "G05_L24",
  "num": 24,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cơn gió xoay chiều",
  "goal": "Gieo hạt chính xác vào 4 chậu hoa giữa gió đổi chiều và 1 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S3_L24",
  "skillLabel": "Ước lượng góc bắn tránh mái che khi gió ngược/xuôi đổi chiều",
  "novelty": "Màn 24 (Chặng 3): 4 chậu hoa • 1 tán che • 1 chậu di chuyển",
  "winRule": "Gieo trúng cả 4 chậu trong tối đa 11 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 6 hạt",
  "seed": 5024,
  "signature": "G05_SIG_24_P4_R1_M1",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 11,
   "bonusMaxShots": 6,
   "challengeShots": 5,
   "roofs": [
    {
     "x": 485,
     "y": 362,
     "w": 114,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 526,
     "y": 459,
     "hitRadius": 55,
     "wind": 82,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 685,
     "y": 455,
     "hitRadius": 55,
     "wind": -71,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 855,
     "y": 370,
     "hitRadius": 55,
     "wind": 98,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 997,
     "y": 426,
     "hitRadius": 55,
     "wind": -101,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 30,
     "moveSpeed": 1.03,
     "phase": 1.8
    }
   ]
  }
 },
 {
  "code": "G05_L25",
  "num": 25,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cánh đồng nắng mới",
  "goal": "Gieo hạt chính xác vào 4 chậu hoa giữa gió đổi chiều và 1 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S3_L25",
  "skillLabel": "Ước lượng góc bắn tránh mái che khi gió ngược/xuôi đổi chiều",
  "novelty": "Màn 25 (Chặng 3): 4 chậu hoa • 1 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 4 chậu trong tối đa 11 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 6 hạt",
  "seed": 5025,
  "signature": "G05_SIG_25_P4_R1_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 11,
   "bonusMaxShots": 6,
   "challengeShots": 5,
   "roofs": [
    {
     "x": 410,
     "y": 288,
     "w": 99,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 500,
     "y": 461,
     "hitRadius": 55,
     "wind": 51,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 657,
     "y": 288,
     "hitRadius": 55,
     "wind": -102,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 872,
     "y": 374,
     "hitRadius": 55,
     "wind": 80,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 35,
     "moveSpeed": 1.18,
     "phase": 1.2
    },
    {
     "x": 1009,
     "y": 444,
     "hitRadius": 55,
     "wind": -98,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 25,
     "moveSpeed": 1.1,
     "phase": 1.8
    }
   ]
  }
 },
 {
  "code": "G05_L26",
  "num": 26,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Thung lũng song tán",
  "goal": "Gieo hạt chính xác vào 4 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S3_L26",
  "skillLabel": "Ước lượng góc bắn tránh mái che khi gió ngược/xuôi đổi chiều",
  "novelty": "Màn 26 (Chặng 3): 4 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 4 chậu trong tối đa 11 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 6 hạt",
  "seed": 5026,
  "signature": "G05_SIG_26_P4_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 11,
   "bonusMaxShots": 6,
   "challengeShots": 5,
   "roofs": [
    {
     "x": 508,
     "y": 312,
     "w": 109,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 836,
     "y": 212,
     "w": 107,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 505,
     "y": 423,
     "hitRadius": 55,
     "wind": 102,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 707,
     "y": 423,
     "hitRadius": 55,
     "wind": -99,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 819,
     "y": 466,
     "hitRadius": 55,
     "wind": 77,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 35,
     "moveSpeed": 0.96,
     "phase": 1.2
    },
    {
     "x": 1018,
     "y": 445,
     "hitRadius": 55,
     "wind": -90,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 27,
     "moveSpeed": 0.92,
     "phase": 1.8
    }
   ]
  }
 },
 {
  "code": "G05_L27",
  "num": 27,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Chậu treo gió lộng",
  "goal": "Gieo hạt chính xác vào 4 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S3_L27",
  "skillLabel": "Ước lượng góc bắn tránh mái che khi gió ngược/xuôi đổi chiều",
  "novelty": "Màn 27 (Chặng 3): 4 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 4 chậu trong tối đa 11 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 6 hạt",
  "seed": 5027,
  "signature": "G05_SIG_27_P4_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 11,
   "bonusMaxShots": 6,
   "challengeShots": 5,
   "roofs": [
    {
     "x": 432,
     "y": 350,
     "w": 103,
     "h": 22,
     "kind": "wood"
    },
    {
     "x": 803,
     "y": 230,
     "w": 101,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 529,
     "y": 282,
     "hitRadius": 55,
     "wind": 96,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 717,
     "y": 332,
     "hitRadius": 55,
     "wind": -80,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 880,
     "y": 339,
     "hitRadius": 55,
     "wind": 63,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 29,
     "moveSpeed": 1.17,
     "phase": 1.2
    },
    {
     "x": 991,
     "y": 356,
     "hitRadius": 55,
     "wind": -65,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 37,
     "moveSpeed": 0.99,
     "phase": 1.8
    }
   ]
  }
 },
 {
  "code": "G05_L28",
  "num": 28,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đường ray thung lũng",
  "goal": "Gieo hạt chính xác vào 4 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S3_L28",
  "skillLabel": "Ước lượng góc bắn tránh mái che khi gió ngược/xuôi đổi chiều",
  "novelty": "Màn 28 (Chặng 3): 4 chậu hoa • 2 tán che • 1 chậu di chuyển",
  "winRule": "Gieo trúng cả 4 chậu trong tối đa 11 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 6 hạt",
  "seed": 5028,
  "signature": "G05_SIG_28_P4_R2_M1",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 11,
   "bonusMaxShots": 6,
   "challengeShots": 5,
   "roofs": [
    {
     "x": 412,
     "y": 287,
     "w": 113,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 805,
     "y": 214,
     "w": 99,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 526,
     "y": 394,
     "hitRadius": 55,
     "wind": 81,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 719,
     "y": 462,
     "hitRadius": 55,
     "wind": -99,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 858,
     "y": 451,
     "hitRadius": 55,
     "wind": 62,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 36,
     "moveSpeed": 1.02,
     "phase": 1.2
    },
    {
     "x": 1019,
     "y": 448,
     "hitRadius": 55,
     "wind": -100,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    }
   ]
  }
 },
 {
  "code": "G05_L29",
  "num": 29,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Nhịp gió buổi chiều",
  "goal": "Gieo hạt chính xác vào 4 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S3_L29",
  "skillLabel": "Ước lượng góc bắn tránh mái che khi gió ngược/xuôi đổi chiều",
  "novelty": "Màn 29 (Chặng 3): 4 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 4 chậu trong tối đa 11 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 6 hạt",
  "seed": 5029,
  "signature": "G05_SIG_29_P4_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 11,
   "bonusMaxShots": 6,
   "challengeShots": 5,
   "roofs": [
    {
     "x": 503,
     "y": 283,
     "w": 108,
     "h": 22,
     "kind": "wood"
    },
    {
     "x": 692,
     "y": 216,
     "w": 124,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 515,
     "y": 417,
     "hitRadius": 55,
     "wind": 65,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 699,
     "y": 342,
     "hitRadius": 55,
     "wind": -65,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 835,
     "y": 406,
     "hitRadius": 55,
     "wind": 62,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 37,
     "moveSpeed": 1.09,
     "phase": 1.2
    },
    {
     "x": 1015,
     "y": 414,
     "hitRadius": 55,
     "wind": -55,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 33,
     "moveSpeed": 1.12,
     "phase": 1.8
    }
   ]
  }
 },
 {
  "code": "G05_L30",
  "num": 30,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vườn mây chặng ba",
  "goal": "Gieo hạt chính xác vào 4 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S3_L30",
  "skillLabel": "Ước lượng góc bắn tránh mái che khi gió ngược/xuôi đổi chiều",
  "novelty": "Màn 30 (Chặng 3): 4 chậu hoa • 2 tán che • 1 chậu di chuyển",
  "winRule": "Gieo trúng cả 4 chậu trong tối đa 11 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 6 hạt",
  "seed": 5030,
  "signature": "G05_SIG_30_P4_R2_M1",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 11,
   "bonusMaxShots": 6,
   "challengeShots": 5,
   "roofs": [
    {
     "x": 483,
     "y": 367,
     "w": 120,
     "h": 22,
     "kind": "wood"
    },
    {
     "x": 762,
     "y": 230,
     "w": 116,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 503,
     "y": 293,
     "hitRadius": 55,
     "wind": 49,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 691,
     "y": 450,
     "hitRadius": 55,
     "wind": -52,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 836,
     "y": 338,
     "hitRadius": 55,
     "wind": 61,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 31,
     "moveSpeed": 0.91,
     "phase": 1.2
    },
    {
     "x": 986,
     "y": 478,
     "hitRadius": 55,
     "wind": -55,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    }
   ]
  }
 },
 {
  "code": "G05_L31",
  "num": 31,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Năm chậu bậc thang",
  "goal": "Gieo hạt chính xác vào 5 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S4_L31",
  "skillLabel": "Đón pha chậu di chuyển kết hợp bù trừ gió dao động qua 2 mái che",
  "novelty": "Màn 31 (Chặng 4): 5 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 5 chậu trong tối đa 13 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 7 hạt",
  "seed": 5031,
  "signature": "G05_SIG_31_P5_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 13,
   "bonusMaxShots": 7,
   "challengeShots": 6,
   "roofs": [
    {
     "x": 463,
     "y": 335,
     "w": 118,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 823,
     "y": 264,
     "w": 110,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 541,
     "y": 461,
     "hitRadius": 55,
     "wind": 129,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 623,
     "y": 466,
     "hitRadius": 55,
     "wind": -107,
     "windAmp": 16,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 747,
     "y": 353,
     "hitRadius": 55,
     "wind": 89,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 32,
     "moveSpeed": 0.93,
     "phase": 1.2
    },
    {
     "x": 893,
     "y": 436,
     "hitRadius": 55,
     "wind": -129,
     "windAmp": 22,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 38,
     "moveSpeed": 1,
     "phase": 1.8
    },
    {
     "x": 1017,
     "y": 396,
     "hitRadius": 55,
     "wind": 83,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    }
   ]
  }
 },
 {
  "code": "G05_L32",
  "num": 32,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mái ngói vườn xuân",
  "goal": "Gieo hạt chính xác vào 5 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S4_L32",
  "skillLabel": "Đón pha chậu di chuyển kết hợp bù trừ gió dao động qua 2 mái che",
  "novelty": "Màn 32 (Chặng 4): 5 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 5 chậu trong tối đa 13 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 7 hạt",
  "seed": 5032,
  "signature": "G05_SIG_32_P5_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 13,
   "bonusMaxShots": 7,
   "challengeShots": 6,
   "roofs": [
    {
     "x": 472,
     "y": 319,
     "w": 115,
     "h": 22,
     "kind": "wood"
    },
    {
     "x": 720,
     "y": 233,
     "w": 125,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 527,
     "y": 437,
     "hitRadius": 55,
     "wind": 104,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 631,
     "y": 408,
     "hitRadius": 55,
     "wind": -81,
     "windAmp": 24,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 773,
     "y": 333,
     "hitRadius": 55,
     "wind": 92,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 30,
     "moveSpeed": 0.89,
     "phase": 1.2
    },
    {
     "x": 889,
     "y": 471,
     "hitRadius": 55,
     "wind": -93,
     "windAmp": 20,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 1050,
     "y": 442,
     "hitRadius": 55,
     "wind": 115,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 40,
     "moveSpeed": 1.1,
     "phase": 2.4
    }
   ]
  }
 },
 {
  "code": "G05_L33",
  "num": 33,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Gió ngược dốc đá",
  "goal": "Gieo hạt chính xác vào 5 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S4_L33",
  "skillLabel": "Đón pha chậu di chuyển kết hợp bù trừ gió dao động qua 2 mái che",
  "novelty": "Màn 33 (Chặng 4): 5 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 5 chậu trong tối đa 13 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 7 hạt",
  "seed": 5033,
  "signature": "G05_SIG_33_P5_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 13,
   "bonusMaxShots": 7,
   "challengeShots": 6,
   "roofs": [
    {
     "x": 411,
     "y": 369,
     "w": 125,
     "h": 22,
     "kind": "wood"
    },
    {
     "x": 730,
     "y": 211,
     "w": 119,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 500,
     "y": 475,
     "hitRadius": 55,
     "wind": 88,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 677,
     "y": 391,
     "hitRadius": 55,
     "wind": -89,
     "windAmp": 25,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 752,
     "y": 322,
     "hitRadius": 55,
     "wind": 126,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 917,
     "y": 406,
     "hitRadius": 55,
     "wind": -72,
     "windAmp": 21,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 35,
     "moveSpeed": 1.03,
     "phase": 1.8
    },
    {
     "x": 1012,
     "y": 389,
     "hitRadius": 55,
     "wind": 111,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 32,
     "moveSpeed": 0.94,
     "phase": 2.4
    }
   ]
  }
 },
 {
  "code": "G05_L34",
  "num": 34,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Sân thượng lộng gió",
  "goal": "Gieo hạt chính xác vào 5 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S4_L34",
  "skillLabel": "Đón pha chậu di chuyển kết hợp bù trừ gió dao động qua 2 mái che",
  "novelty": "Màn 34 (Chặng 4): 5 chậu hoa • 2 tán che • 3 chậu di chuyển",
  "winRule": "Gieo trúng cả 5 chậu trong tối đa 13 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 7 hạt",
  "seed": 5034,
  "signature": "G05_SIG_34_P5_R2_M3",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 13,
   "bonusMaxShots": 7,
   "challengeShots": 6,
   "roofs": [
    {
     "x": 476,
     "y": 289,
     "w": 118,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 789,
     "y": 247,
     "w": 123,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 541,
     "y": 481,
     "hitRadius": 55,
     "wind": 96,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 665,
     "y": 430,
     "hitRadius": 55,
     "wind": -93,
     "windAmp": 16,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 755,
     "y": 339,
     "hitRadius": 55,
     "wind": 124,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 30,
     "moveSpeed": 1.14,
     "phase": 1.2
    },
    {
     "x": 863,
     "y": 379,
     "hitRadius": 55,
     "wind": -83,
     "windAmp": 21,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 33,
     "moveSpeed": 1.14,
     "phase": 1.8
    },
    {
     "x": 1029,
     "y": 323,
     "hitRadius": 55,
     "wind": 95,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 29,
     "moveSpeed": 0.9,
     "phase": 2.4
    }
   ]
  }
 },
 {
  "code": "G05_L35",
  "num": 35,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Năm nhành hoa nắng",
  "goal": "Gieo hạt chính xác vào 5 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S4_L35",
  "skillLabel": "Đón pha chậu di chuyển kết hợp bù trừ gió dao động qua 2 mái che",
  "novelty": "Màn 35 (Chặng 4): 5 chậu hoa • 2 tán che • 1 chậu di chuyển",
  "winRule": "Gieo trúng cả 5 chậu trong tối đa 13 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 7 hạt",
  "seed": 5035,
  "signature": "G05_SIG_35_P5_R2_M1",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 13,
   "bonusMaxShots": 7,
   "challengeShots": 6,
   "roofs": [
    {
     "x": 485,
     "y": 316,
     "w": 124,
     "h": 22,
     "kind": "wood"
    },
    {
     "x": 754,
     "y": 314,
     "w": 93,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 513,
     "y": 463,
     "hitRadius": 55,
     "wind": 114,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 669,
     "y": 442,
     "hitRadius": 55,
     "wind": -82,
     "windAmp": 17,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 773,
     "y": 409,
     "hitRadius": 55,
     "wind": 95,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 28,
     "moveSpeed": 1.05,
     "phase": 1.2
    },
    {
     "x": 873,
     "y": 471,
     "hitRadius": 55,
     "wind": -124,
     "windAmp": 22,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 1038,
     "y": 352,
     "hitRadius": 55,
     "wind": 108,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    }
   ]
  }
 },
 {
  "code": "G05_L36",
  "num": 36,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cầu vồng năm chậu",
  "goal": "Gieo hạt chính xác vào 5 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S4_L36",
  "skillLabel": "Đón pha chậu di chuyển kết hợp bù trừ gió dao động qua 2 mái che",
  "novelty": "Màn 36 (Chặng 4): 5 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 5 chậu trong tối đa 13 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 7 hạt",
  "seed": 5036,
  "signature": "G05_SIG_36_P5_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 13,
   "bonusMaxShots": 7,
   "challengeShots": 6,
   "roofs": [
    {
     "x": 417,
     "y": 281,
     "w": 103,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 770,
     "y": 248,
     "w": 107,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 540,
     "y": 395,
     "hitRadius": 55,
     "wind": 117,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 642,
     "y": 370,
     "hitRadius": 55,
     "wind": -116,
     "windAmp": 25,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 761,
     "y": 411,
     "hitRadius": 55,
     "wind": 98,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 27,
     "moveSpeed": 1.18,
     "phase": 1.2
    },
    {
     "x": 862,
     "y": 392,
     "hitRadius": 55,
     "wind": -73,
     "windAmp": 17,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 25,
     "moveSpeed": 1.18,
     "phase": 1.8
    },
    {
     "x": 1043,
     "y": 370,
     "hitRadius": 55,
     "wind": 117,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    }
   ]
  }
 },
 {
  "code": "G05_L37",
  "num": 37,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đoàn tàu hạt giống",
  "goal": "Gieo hạt chính xác vào 5 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S4_L37",
  "skillLabel": "Đón pha chậu di chuyển kết hợp bù trừ gió dao động qua 2 mái che",
  "novelty": "Màn 37 (Chặng 4): 5 chậu hoa • 2 tán che • 3 chậu di chuyển",
  "winRule": "Gieo trúng cả 5 chậu trong tối đa 13 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 7 hạt",
  "seed": 5037,
  "signature": "G05_SIG_37_P5_R2_M3",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 13,
   "bonusMaxShots": 7,
   "challengeShots": 6,
   "roofs": [
    {
     "x": 535,
     "y": 304,
     "w": 123,
     "h": 22,
     "kind": "wood"
    },
    {
     "x": 702,
     "y": 242,
     "w": 103,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 542,
     "y": 438,
     "hitRadius": 55,
     "wind": 82,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 613,
     "y": 418,
     "hitRadius": 55,
     "wind": -121,
     "windAmp": 23,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 788,
     "y": 464,
     "hitRadius": 55,
     "wind": 118,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 28,
     "moveSpeed": 1.17,
     "phase": 1.2
    },
    {
     "x": 895,
     "y": 426,
     "hitRadius": 55,
     "wind": -93,
     "windAmp": 24,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 31,
     "moveSpeed": 1.04,
     "phase": 1.8
    },
    {
     "x": 999,
     "y": 324,
     "hitRadius": 55,
     "wind": 85,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 36,
     "moveSpeed": 0.95,
     "phase": 2.4
    }
   ]
  }
 },
 {
  "code": "G05_L38",
  "num": 38,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Gió lốc hẻm núi",
  "goal": "Gieo hạt chính xác vào 5 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S4_L38",
  "skillLabel": "Đón pha chậu di chuyển kết hợp bù trừ gió dao động qua 2 mái che",
  "novelty": "Màn 38 (Chặng 4): 5 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 5 chậu trong tối đa 13 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 7 hạt",
  "seed": 5038,
  "signature": "G05_SIG_38_P5_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 13,
   "bonusMaxShots": 7,
   "challengeShots": 6,
   "roofs": [
    {
     "x": 415,
     "y": 315,
     "w": 104,
     "h": 22,
     "kind": "wood"
    },
    {
     "x": 734,
     "y": 223,
     "w": 106,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 519,
     "y": 412,
     "hitRadius": 55,
     "wind": 117,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 618,
     "y": 277,
     "hitRadius": 55,
     "wind": -120,
     "windAmp": 15,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 735,
     "y": 318,
     "hitRadius": 55,
     "wind": 94,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 923,
     "y": 420,
     "hitRadius": 55,
     "wind": -113,
     "windAmp": 24,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 36,
     "moveSpeed": 1.14,
     "phase": 1.8
    },
    {
     "x": 1036,
     "y": 328,
     "hitRadius": 55,
     "wind": 119,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 33,
     "moveSpeed": 0.9,
     "phase": 2.4
    }
   ]
  }
 },
 {
  "code": "G05_L39",
  "num": 39,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Tháp hoa bốn tầng",
  "goal": "Gieo hạt chính xác vào 5 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S4_L39",
  "skillLabel": "Đón pha chậu di chuyển kết hợp bù trừ gió dao động qua 2 mái che",
  "novelty": "Màn 39 (Chặng 4): 5 chậu hoa • 2 tán che • 3 chậu di chuyển",
  "winRule": "Gieo trúng cả 5 chậu trong tối đa 13 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 7 hạt",
  "seed": 5039,
  "signature": "G05_SIG_39_P5_R2_M3",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 13,
   "bonusMaxShots": 7,
   "challengeShots": 6,
   "roofs": [
    {
     "x": 508,
     "y": 327,
     "w": 110,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 789,
     "y": 230,
     "w": 121,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 504,
     "y": 465,
     "hitRadius": 55,
     "wind": 93,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 668,
     "y": 450,
     "hitRadius": 55,
     "wind": -86,
     "windAmp": 18,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 759,
     "y": 384,
     "hitRadius": 55,
     "wind": 89,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 30,
     "moveSpeed": 1.02,
     "phase": 1.2
    },
    {
     "x": 903,
     "y": 443,
     "hitRadius": 55,
     "wind": -114,
     "windAmp": 17,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 34,
     "moveSpeed": 0.88,
     "phase": 1.8
    },
    {
     "x": 992,
     "y": 401,
     "hitRadius": 55,
     "wind": 78,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 35,
     "moveSpeed": 1.07,
     "phase": 2.4
    }
   ]
  }
 },
 {
  "code": "G05_L40",
  "num": 40,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vườn gió chặng bốn",
  "goal": "Gieo hạt chính xác vào 5 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S4_L40",
  "skillLabel": "Đón pha chậu di chuyển kết hợp bù trừ gió dao động qua 2 mái che",
  "novelty": "Màn 40 (Chặng 4): 5 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 5 chậu trong tối đa 13 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 7 hạt",
  "seed": 5040,
  "signature": "G05_SIG_40_P5_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 13,
   "bonusMaxShots": 7,
   "challengeShots": 6,
   "roofs": [
    {
     "x": 414,
     "y": 303,
     "w": 100,
     "h": 22,
     "kind": "wood"
    },
    {
     "x": 724,
     "y": 220,
     "w": 94,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 529,
     "y": 482,
     "hitRadius": 55,
     "wind": 91,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 641,
     "y": 484,
     "hitRadius": 55,
     "wind": -71,
     "windAmp": 19,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 749,
     "y": 311,
     "hitRadius": 55,
     "wind": 127,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 30,
     "moveSpeed": 1.07,
     "phase": 1.2
    },
    {
     "x": 919,
     "y": 476,
     "hitRadius": 55,
     "wind": -117,
     "windAmp": 21,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 1050,
     "y": 391,
     "hitRadius": 55,
     "wind": 81,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 29,
     "moveSpeed": 0.96,
     "phase": 2.4
    }
   ]
  }
 },
 {
  "code": "G05_L41",
  "num": 41,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Sân vườn năm sắc",
  "goal": "Gieo hạt chính xác vào 5 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S5_L41",
  "skillLabel": "Làm chủ quỹ đạo ném xiên cho 5–6 chậu đa tầng trong gió mạnh",
  "novelty": "Màn 41 (Chặng 5): 5 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 5 chậu trong tối đa 13 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 7 hạt",
  "seed": 5041,
  "signature": "G05_SIG_41_P5_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 13,
   "bonusMaxShots": 7,
   "challengeShots": 6,
   "roofs": [
    {
     "x": 410,
     "y": 295,
     "w": 95,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 723,
     "y": 235,
     "w": 96,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 544,
     "y": 466,
     "hitRadius": 55,
     "wind": 103,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 641,
     "y": 349,
     "hitRadius": 55,
     "wind": -114,
     "windAmp": 18,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 26,
     "moveSpeed": 1.17,
     "phase": 0.6
    },
    {
     "x": 797,
     "y": 436,
     "hitRadius": 55,
     "wind": 126,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 872,
     "y": 409,
     "hitRadius": 55,
     "wind": -94,
     "windAmp": 17,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 1021,
     "y": 428,
     "hitRadius": 55,
     "wind": 122,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 44,
     "moveSpeed": 0.88,
     "phase": 2.4
    }
   ]
  }
 },
 {
  "code": "G05_L42",
  "num": 42,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cơn gió bất chợt",
  "goal": "Gieo hạt chính xác vào 5 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S5_L42",
  "skillLabel": "Làm chủ quỹ đạo ném xiên cho 5–6 chậu đa tầng trong gió mạnh",
  "novelty": "Màn 42 (Chặng 5): 5 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 5 chậu trong tối đa 13 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 7 hạt",
  "seed": 5042,
  "signature": "G05_SIG_42_P5_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 13,
   "bonusMaxShots": 7,
   "challengeShots": 6,
   "roofs": [
    {
     "x": 511,
     "y": 296,
     "w": 96,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 826,
     "y": 246,
     "w": 108,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 546,
     "y": 473,
     "hitRadius": 55,
     "wind": 145,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 665,
     "y": 464,
     "hitRadius": 55,
     "wind": -104,
     "windAmp": 22,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 795,
     "y": 429,
     "hitRadius": 55,
     "wind": 128,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 42,
     "moveSpeed": 0.89,
     "phase": 1.2
    },
    {
     "x": 860,
     "y": 445,
     "hitRadius": 55,
     "wind": -96,
     "windAmp": 25,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 34,
     "moveSpeed": 0.9,
     "phase": 1.8
    },
    {
     "x": 1013,
     "y": 421,
     "hitRadius": 55,
     "wind": 129,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    }
   ]
  }
 },
 {
  "code": "G05_L43",
  "num": 43,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bầu trời sáu chậu",
  "goal": "Gieo hạt chính xác vào 6 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S5_L43",
  "skillLabel": "Làm chủ quỹ đạo ném xiên cho 5–6 chậu đa tầng trong gió mạnh",
  "novelty": "Màn 43 (Chặng 5): 6 chậu hoa • 2 tán che • 3 chậu di chuyển",
  "winRule": "Gieo trúng cả 6 chậu trong tối đa 14 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 8 hạt",
  "seed": 5043,
  "signature": "G05_SIG_43_P6_R2_M3",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 14,
   "bonusMaxShots": 8,
   "challengeShots": 7,
   "roofs": [
    {
     "x": 429,
     "y": 331,
     "w": 116,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 751,
     "y": 251,
     "w": 98,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 525,
     "y": 437,
     "hitRadius": 55,
     "wind": 91,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 649,
     "y": 311,
     "hitRadius": 55,
     "wind": -141,
     "windAmp": 16,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 30,
     "moveSpeed": 0.94,
     "phase": 0.6
    },
    {
     "x": 748,
     "y": 352,
     "hitRadius": 55,
     "wind": 110,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 31,
     "moveSpeed": 1.12,
     "phase": 1.2
    },
    {
     "x": 796,
     "y": 425,
     "hitRadius": 55,
     "wind": -101,
     "windAmp": 24,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 885,
     "y": 469,
     "hitRadius": 55,
     "wind": 98,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 43,
     "moveSpeed": 0.89,
     "phase": 2.4
    },
    {
     "x": 1037,
     "y": 455,
     "hitRadius": 55,
     "wind": -92,
     "windAmp": 17,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    }
   ]
  }
 },
 {
  "code": "G05_L44",
  "num": 44,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đỉnh đồi song mái",
  "goal": "Gieo hạt chính xác vào 6 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S5_L44",
  "skillLabel": "Làm chủ quỹ đạo ném xiên cho 5–6 chậu đa tầng trong gió mạnh",
  "novelty": "Màn 44 (Chặng 5): 6 chậu hoa • 2 tán che • 4 chậu di chuyển",
  "winRule": "Gieo trúng cả 6 chậu trong tối đa 14 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 8 hạt",
  "seed": 5044,
  "signature": "G05_SIG_44_P6_R2_M4",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 14,
   "bonusMaxShots": 8,
   "challengeShots": 7,
   "roofs": [
    {
     "x": 407,
     "y": 312,
     "w": 109,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 800,
     "y": 230,
     "w": 102,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 500,
     "y": 481,
     "hitRadius": 55,
     "wind": 111,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 646,
     "y": 317,
     "hitRadius": 55,
     "wind": -112,
     "windAmp": 17,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 731,
     "y": 329,
     "hitRadius": 55,
     "wind": 93,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 37,
     "moveSpeed": 0.96,
     "phase": 1.2
    },
    {
     "x": 828,
     "y": 445,
     "hitRadius": 55,
     "wind": -104,
     "windAmp": 17,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 34,
     "moveSpeed": 1.05,
     "phase": 1.8
    },
    {
     "x": 955,
     "y": 329,
     "hitRadius": 55,
     "wind": 96,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 42,
     "moveSpeed": 1.08,
     "phase": 2.4
    },
    {
     "x": 1032,
     "y": 445,
     "hitRadius": 55,
     "wind": -94,
     "windAmp": 25,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 31,
     "moveSpeed": 1.03,
     "phase": 3
    }
   ]
  }
 },
 {
  "code": "G05_L45",
  "num": 45,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vườn treo sáu tầng",
  "goal": "Gieo hạt chính xác vào 6 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S5_L45",
  "skillLabel": "Làm chủ quỹ đạo ném xiên cho 5–6 chậu đa tầng trong gió mạnh",
  "novelty": "Màn 45 (Chặng 5): 6 chậu hoa • 2 tán che • 5 chậu di chuyển",
  "winRule": "Gieo trúng cả 6 chậu trong tối đa 14 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 8 hạt",
  "seed": 5045,
  "signature": "G05_SIG_45_P6_R2_M5",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 14,
   "bonusMaxShots": 8,
   "challengeShots": 7,
   "roofs": [
    {
     "x": 426,
     "y": 331,
     "w": 95,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 702,
     "y": 217,
     "w": 104,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 538,
     "y": 435,
     "hitRadius": 55,
     "wind": 114,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 618,
     "y": 396,
     "hitRadius": 55,
     "wind": -130,
     "windAmp": 22,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 25,
     "moveSpeed": 0.99,
     "phase": 0.6
    },
    {
     "x": 741,
     "y": 456,
     "hitRadius": 55,
     "wind": 95,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 30,
     "moveSpeed": 0.99,
     "phase": 1.2
    },
    {
     "x": 809,
     "y": 403,
     "hitRadius": 55,
     "wind": -145,
     "windAmp": 24,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 27,
     "moveSpeed": 0.96,
     "phase": 1.8
    },
    {
     "x": 907,
     "y": 451,
     "hitRadius": 55,
     "wind": 126,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 32,
     "moveSpeed": 1.13,
     "phase": 2.4
    },
    {
     "x": 1044,
     "y": 445,
     "hitRadius": 55,
     "wind": -93,
     "windAmp": 21,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 37,
     "moveSpeed": 1.18,
     "phase": 3
    }
   ]
  }
 },
 {
  "code": "G05_L46",
  "num": 46,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hải trình hạt nắng",
  "goal": "Gieo hạt chính xác vào 6 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S5_L46",
  "skillLabel": "Làm chủ quỹ đạo ném xiên cho 5–6 chậu đa tầng trong gió mạnh",
  "novelty": "Màn 46 (Chặng 5): 6 chậu hoa • 2 tán che • 5 chậu di chuyển",
  "winRule": "Gieo trúng cả 6 chậu trong tối đa 14 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 8 hạt",
  "seed": 5046,
  "signature": "G05_SIG_46_P6_R2_M5",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 14,
   "bonusMaxShots": 8,
   "challengeShots": 7,
   "roofs": [
    {
     "x": 400,
     "y": 348,
     "w": 98,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 745,
     "y": 230,
     "w": 103,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 533,
     "y": 454,
     "hitRadius": 55,
     "wind": 99,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 639,
     "y": 445,
     "hitRadius": 55,
     "wind": -96,
     "windAmp": 25,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 29,
     "moveSpeed": 0.92,
     "phase": 0.6
    },
    {
     "x": 719,
     "y": 467,
     "hitRadius": 55,
     "wind": 122,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 35,
     "moveSpeed": 1.05,
     "phase": 1.2
    },
    {
     "x": 834,
     "y": 360,
     "hitRadius": 55,
     "wind": -108,
     "windAmp": 23,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 26,
     "moveSpeed": 1.06,
     "phase": 1.8
    },
    {
     "x": 913,
     "y": 344,
     "hitRadius": 55,
     "wind": 109,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 25,
     "moveSpeed": 1.08,
     "phase": 2.4
    },
    {
     "x": 1006,
     "y": 426,
     "hitRadius": 55,
     "wind": -91,
     "windAmp": 18,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 34,
     "moveSpeed": 0.96,
     "phase": 3
    }
   ]
  }
 },
 {
  "code": "G05_L47",
  "num": 47,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Thung lũng gió xoáy",
  "goal": "Gieo hạt chính xác vào 6 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S5_L47",
  "skillLabel": "Làm chủ quỹ đạo ném xiên cho 5–6 chậu đa tầng trong gió mạnh",
  "novelty": "Màn 47 (Chặng 5): 6 chậu hoa • 2 tán che • 4 chậu di chuyển",
  "winRule": "Gieo trúng cả 6 chậu trong tối đa 14 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 8 hạt",
  "seed": 5047,
  "signature": "G05_SIG_47_P6_R2_M4",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 14,
   "bonusMaxShots": 8,
   "challengeShots": 7,
   "roofs": [
    {
     "x": 452,
     "y": 319,
     "w": 119,
     "h": 22,
     "kind": "wood"
    },
    {
     "x": 779,
     "y": 231,
     "w": 101,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 501,
     "y": 455,
     "hitRadius": 55,
     "wind": 107,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 653,
     "y": 329,
     "hitRadius": 55,
     "wind": -113,
     "windAmp": 16,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 35,
     "moveSpeed": 1.09,
     "phase": 0.6
    },
    {
     "x": 740,
     "y": 337,
     "hitRadius": 55,
     "wind": 143,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 39,
     "moveSpeed": 1.17,
     "phase": 1.2
    },
    {
     "x": 801,
     "y": 364,
     "hitRadius": 55,
     "wind": -145,
     "windAmp": 18,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 32,
     "moveSpeed": 0.93,
     "phase": 1.8
    },
    {
     "x": 891,
     "y": 378,
     "hitRadius": 55,
     "wind": 139,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 35,
     "moveSpeed": 1.11,
     "phase": 2.4
    },
    {
     "x": 1023,
     "y": 484,
     "hitRadius": 55,
     "wind": -132,
     "windAmp": 24,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    }
   ]
  }
 },
 {
  "code": "G05_L48",
  "num": 48,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vũ điệu sáu chậu",
  "goal": "Gieo hạt chính xác vào 6 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S5_L48",
  "skillLabel": "Làm chủ quỹ đạo ném xiên cho 5–6 chậu đa tầng trong gió mạnh",
  "novelty": "Màn 48 (Chặng 5): 6 chậu hoa • 2 tán che • 3 chậu di chuyển",
  "winRule": "Gieo trúng cả 6 chậu trong tối đa 14 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 8 hạt",
  "seed": 5048,
  "signature": "G05_SIG_48_P6_R2_M3",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 14,
   "bonusMaxShots": 8,
   "challengeShots": 7,
   "roofs": [
    {
     "x": 441,
     "y": 374,
     "w": 108,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 817,
     "y": 214,
     "w": 90,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 502,
     "y": 295,
     "hitRadius": 55,
     "wind": 131,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 642,
     "y": 350,
     "hitRadius": 55,
     "wind": -137,
     "windAmp": 16,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 742,
     "y": 459,
     "hitRadius": 55,
     "wind": 104,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 36,
     "moveSpeed": 0.92,
     "phase": 1.2
    },
    {
     "x": 843,
     "y": 412,
     "hitRadius": 55,
     "wind": -142,
     "windAmp": 18,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 950,
     "y": 422,
     "hitRadius": 55,
     "wind": 123,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 37,
     "moveSpeed": 0.9,
     "phase": 2.4
    },
    {
     "x": 1007,
     "y": 445,
     "hitRadius": 55,
     "wind": -123,
     "windAmp": 21,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 31,
     "moveSpeed": 0.87,
     "phase": 3
    }
   ]
  }
 },
 {
  "code": "G05_L49",
  "num": 49,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đại lộ mùa hoa",
  "goal": "Gieo hạt chính xác vào 6 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S5_L49",
  "skillLabel": "Làm chủ quỹ đạo ném xiên cho 5–6 chậu đa tầng trong gió mạnh",
  "novelty": "Màn 49 (Chặng 5): 6 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 6 chậu trong tối đa 14 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 8 hạt",
  "seed": 5049,
  "signature": "G05_SIG_49_P6_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 14,
   "bonusMaxShots": 8,
   "challengeShots": 7,
   "roofs": [
    {
     "x": 424,
     "y": 344,
     "w": 98,
     "h": 22,
     "kind": "stone"
    },
    {
     "x": 693,
     "y": 229,
     "w": 116,
     "h": 22,
     "kind": "stone"
    }
   ],
   "pots": [
    {
     "x": 515,
     "y": 455,
     "hitRadius": 55,
     "wind": 98,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 623,
     "y": 440,
     "hitRadius": 55,
     "wind": -125,
     "windAmp": 17,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 722,
     "y": 399,
     "hitRadius": 55,
     "wind": 120,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 825,
     "y": 359,
     "hitRadius": 55,
     "wind": -90,
     "windAmp": 21,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 30,
     "moveSpeed": 0.99,
     "phase": 1.8
    },
    {
     "x": 945,
     "y": 353,
     "hitRadius": 55,
     "wind": 105,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 987,
     "y": 441,
     "hitRadius": 55,
     "wind": -119,
     "windAmp": 20,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 29,
     "moveSpeed": 1.12,
     "phase": 3
    }
   ]
  }
 },
 {
  "code": "G05_L50",
  "num": 50,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bậc thầy gieo hạt",
  "goal": "Gieo hạt chính xác vào 6 chậu hoa giữa gió đổi chiều và 2 tán che",
  "hint": "Theo dõi cờ gió góc trên trái, chỉnh góc ↑ ↓ và giữ nút Gieo hạt đúng nhịp lực 550–940",
  "skillTag": "G05_S5_L50",
  "skillLabel": "Làm chủ quỹ đạo ném xiên cho 5–6 chậu đa tầng trong gió mạnh",
  "novelty": "Màn 50 (Chặng 5): 6 chậu hoa • 2 tán che • 2 chậu di chuyển",
  "winRule": "Gieo trúng cả 6 chậu trong tối đa 14 hạt",
  "bonusRule": "Đạt 3 sao khi dùng tối đa 8 hạt",
  "seed": 5050,
  "signature": "G05_SIG_50_P6_R2_M2",
  "config": {
   "legacyPreview": false,
   "initAngle": 45,
   "initPower": 740,
   "minAngle": 20,
   "maxAngle": 75,
   "angleStep": 5,
   "minPower": 550,
   "maxPower": 940,
   "powerStep": 10,
   "seeds": 14,
   "bonusMaxShots": 8,
   "challengeShots": 7,
   "roofs": [
    {
     "x": 450,
     "y": 363,
     "w": 100,
     "h": 22,
     "kind": "wood"
    },
    {
     "x": 816,
     "y": 225,
     "w": 113,
     "h": 22,
     "kind": "wood"
    }
   ],
   "pots": [
    {
     "x": 505,
     "y": 283,
     "hitRadius": 55,
     "wind": 116,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 634,
     "y": 394,
     "hitRadius": 55,
     "wind": -98,
     "windAmp": 22,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": "y",
     "moveAmp": 31,
     "moveSpeed": 0.94,
     "phase": 0.6
    },
    {
     "x": 732,
     "y": 336,
     "hitRadius": 55,
     "wind": 141,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": "x",
     "moveAmp": 30,
     "moveSpeed": 0.94,
     "phase": 1.2
    },
    {
     "x": 794,
     "y": 327,
     "hitRadius": 55,
     "wind": -106,
     "windAmp": 23,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 897,
     "y": 350,
     "hitRadius": 55,
     "wind": 117,
     "windAmp": 0,
     "windSpeed": 0,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    },
    {
     "x": 1037,
     "y": 438,
     "hitRadius": 55,
     "wind": -116,
     "windAmp": 24,
     "windSpeed": 1.2,
     "windPhase": 0,
     "moveAxis": null,
     "moveAmp": 0,
     "moveSpeed": 0,
     "phase": 0
    }
   ]
  }
 }
];

 mergeAndSort('LEVELS_03', EXTRA_03_21_50, 3);
 mergeAndSort('LEVELS_04', EXTRA_04_21_50, 4);
 mergeAndSort('LEVELS_05', EXTRA_05_21_50, 5);

 window.EXTRA_CATALOG_TITLES = window.EXTRA_CATALOG_TITLES || {};
 window.EXTRA_CATALOG_TITLES[3] = Object.assign({}, window.EXTRA_CATALOG_TITLES[3] || {}, {
 "1": "Khởi hành săn sao",
 "2": "Rẽ nhánh chữ U",
 "3": "Hai đảo tường",
 "4": "Ngã tư chữ H",
 "5": "Xoắn ốc săn sao",
 "6": "Công tắc ánh lam",
 "7": "Chìa khoá hồng",
 "8": "Công tắc đảo chiều",
 "9": "Cổng chéo Hồng Lam",
 "10": "Hai cổng ánh sáng",
 "11": "Bước nhảy lặp đơn",
 "12": "Chu vi bốn góc",
 "13": "Kho sao giữa đảo",
 "14": "Lối rẽ đảo chiều",
 "15": "Cổng kép lặp bước",
 "16": "Khối lặp bậc thang",
 "17": "Hai nhịp cầu thang",
 "18": "Cầu thang mở cổng",
 "19": "Vòng lặp lồng ×2",
 "20": "Mê cung bậc thầy",
 "21": "Ngã rẽ cầu vồng",
 "22": "Hành lang ánh lam",
 "23": "Bước nhảy sườn đồi",
 "24": "Kho báu hai cổng",
 "25": "Khúc quanh rừng trúc",
 "26": "Tín hiệu hổ phách",
 "27": "Bến cảng sao đêm",
 "28": "Công tắc song hành",
 "29": "Đảo tường liên hoàn",
 "30": "Cửa ải chặng ba",
 "31": "Vòng lặp cầu thang",
 "32": "Đường hầm pha lê",
 "33": "Nút thắt ba màu",
 "34": "Tháp sao đối xứng",
 "35": "Bậc thang ánh sáng",
 "36": "Vòng xoay đảo chiều",
 "37": "Lưới sao bắc đẩu",
 "38": "Cổng kép thử thách",
 "39": "Bản đồ hải trình",
 "40": "Mê cung ánh dương",
 "41": "Đường ray sao chổi",
 "42": "Cổng ngọc ba tầng",
 "43": "Bước nhảy siêu tốc",
 "44": "Đảo sao song sinh",
 "45": "Khóa đôi chuyển mạch",
 "46": "Đường xoắn thiên hà",
 "47": "Chiến dịch sao vàng",
 "48": "Mạch điện không gian",
 "49": "Hành trình kỳ diệu",
 "50": "Đỉnh cao săn sao"
});
 window.EXTRA_CATALOG_TITLES[4] = Object.assign({}, window.EXTRA_CATALOG_TITLES[4] || {}, {
 "1": "Dòng suối đầu tiên",
 "2": "Khúc quanh qua đá",
 "3": "Nhịp ống cố định",
 "4": "Cầu chữ Z kép",
 "5": "Suối vòng qua đồi",
 "6": "Ngã ba đầu tiên",
 "7": "Ngã ba qua cầu",
 "8": "Hai nhánh xuyên đá",
 "9": "Hai suối hợp lưu",
 "10": "Chia đôi dòng suối",
 "11": "Khóa van giữ áp",
 "12": "Hai van đổi chiều",
 "13": "Đường ống nứt vỡ",
 "14": "Ngã ba khóa xả",
 "15": "Vá rò nối nhánh",
 "16": "Ba vườn hội tụ",
 "17": "Ba vườn khóa van",
 "18": "Ba tầng vá rò",
 "19": "Song suối ba vườn",
 "20": "Tổng công trình suối",
 "21": "Khe đá hai van",
 "22": "Dòng chảy chia ba",
 "23": "Suối ngầm tầng hai",
 "24": "Mạch nước song đôi",
 "25": "Cửa van giữ áp",
 "26": "Ống nứt sườn đồi",
 "27": "Ba nhánh hội tụ",
 "28": "Khóa xả thượng nguồn",
 "29": "Đập tràn ba vườn",
 "30": "Hợp lưu chặng ba",
 "31": "Mạng lưới chữ T",
 "32": "Áp lực đỉnh dốc",
 "33": "Hai nguồn song song",
 "34": "Khúc quanh bốn van",
 "35": "Vườn hoa tầng mây",
 "36": "Đường ống xuyên đá",
 "37": "Đập ngăn bốn nhánh",
 "38": "Suối nguồn liên kết",
 "39": "Mạch ngầm áp cao",
 "40": "Bản giao hưởng nước",
 "41": "Kênh dẫn ba tầng",
 "42": "Hợp lưu hai thung lũng",
 "43": "Van khóa liên hoàn",
 "44": "Đường ống pha lê",
 "45": "Cửa xả áp kép",
 "46": "Dòng suối trăm hoa",
 "47": "Hệ thống tuần hoàn",
 "48": "Đập thủy lợi vàng",
 "49": "Mạng lưới đại ngàn",
 "50": "Kỳ quan suối vườn"
});
 window.EXTRA_CATALOG_TITLES[5] = Object.assign({}, window.EXTRA_CATALOG_TITLES[5] || {}, {
 "1": "Vườn nắng đầu tiên",
 "2": "Nhịp Gieo Đều Tay",
 "3": "Luống Hoa Bậc Thang",
 "4": "Làn Gió Nhẹ Đầu Mùa",
 "5": "Vườn Cải Xanh Mát",
 "6": "Mái Che Vườn Nắng",
 "7": "Gió Ngược Triền Đồi",
 "8": "Hai Nhịp Vượt Tán",
 "9": "Thung Lũng Bốn Chậu",
 "10": "Gió đổi chiều",
 "11": "Chậu Trượt Đường Ray",
 "12": "Thang Nâng Hạt Nắng",
 "13": "Song Mái Che Vườn",
 "14": "Cơn Gió Chập Chờn",
 "15": "Vườn Treo Gió Mạnh",
 "16": "Khúc Dạo Gió Đêm",
 "17": "Đài Hoa Hai Tầng",
 "18": "Gió Lốc Thảo Nguyên",
 "19": "Vườn Mây Hoàng Hôn",
 "20": "Vườn mây lướt gió",
 "21": "Ngọn đồi gió mát",
 "22": "Vườn hoa sườn dốc",
 "23": "Bốn chậu vượt mái",
 "24": "Cơn gió xoay chiều",
 "25": "Cánh đồng nắng mới",
 "26": "Thung lũng song tán",
 "27": "Chậu treo gió lộng",
 "28": "Đường ray thung lũng",
 "29": "Nhịp gió buổi chiều",
 "30": "Vườn mây chặng ba",
 "31": "Năm chậu bậc thang",
 "32": "Mái ngói vườn xuân",
 "33": "Gió ngược dốc đá",
 "34": "Sân thượng lộng gió",
 "35": "Năm nhành hoa nắng",
 "36": "Cầu vồng năm chậu",
 "37": "Đoàn tàu hạt giống",
 "38": "Gió lốc hẻm núi",
 "39": "Tháp hoa bốn tầng",
 "40": "Vườn gió chặng bốn",
 "41": "Sân vườn năm sắc",
 "42": "Cơn gió bất chợt",
 "43": "Bầu trời sáu chậu",
 "44": "Đỉnh đồi song mái",
 "45": "Vườn treo sáu tầng",
 "46": "Hải trình hạt nắng",
 "47": "Thung lũng gió xoáy",
 "48": "Vũ điệu sáu chậu",
 "49": "Đại lộ mùa hoa",
 "50": "Bậc thầy gieo hạt"
});
})();
