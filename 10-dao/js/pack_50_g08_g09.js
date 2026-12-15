// Dữ liệu màn chơi mở rộng lên đủ 50 màn (num: 21..50, G08_L21..L50 & G09_L21..L50)
// cho Đảo 8 (Thợ lát sàn) và Đảo 9 (Ngân hà phân số).
(() => {
 function mergeAndSort(arrName, extras, specId) {
  const w = typeof window !== 'undefined' ? window : globalThis;
  const base = Array.isArray(w[arrName]) ? w[arrName] : (w[arrName] = []);
  const byNum = new Map();
  for (const lv of base) {
   if (lv && typeof lv.num === 'number') {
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

 const EXTRA_08_PACK50 = [
 {
  "code": "G08_L21",
  "num": 21,
  "stage": 3,
  "isSafeIntro": true,
  "origin": "new",
  "title": "Sân Chữ U Mở Rộng",
  "goal": "Lát kín 22 ô sàn 6×4 đối xứng trục đứng bằng 6 khối",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Nhấn H nếu cần gợi ý vị trí",
  "skillTag": "G08_S3_L21_6X4",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 22 ô trên khung 6×4",
  "novelty": "Mở đầu Chặng 3 nâng cao: sân 6×4 đối xứng dọc với hai ô khuyết tạo khe chữ U",
  "winRule": "Phủ kín toàn bộ 22 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 8 lượt đặt và tối đa 1 lỗi",
  "seed": 1821,
  "signature": "G08_SIG_21_6X4_C22",
  "config": {
   "cols": 6,
   "rows": 4,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 6,
   "gridMask": [
    "......",
    ".X..X.",
    "......",
    "......"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ],
      [
       1,
       2
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       -1,
       1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       1,
       -1
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       -1,
       1
      ],
      [
       -2,
       1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 2,
     "cells": [
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 0,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 1,
     "x": 4,
     "y": 3,
     "rot": 2
    },
    {
     "idx": 2,
     "x": 4,
     "y": 0,
     "rot": 1
    },
    {
     "idx": 3,
     "x": 1,
     "y": 0,
     "rot": 3
    },
    {
     "idx": 4,
     "x": 3,
     "y": 1,
     "rot": 2
    },
    {
     "idx": 5,
     "x": 1,
     "y": 3,
     "rot": 0
    }
   ],
   "symmetry": "vertical"
  }
 },
 {
  "code": "G08_L22",
  "num": 22,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cầu Đá Ngũ Giác",
  "goal": "Lát kín 22 ô sàn 6×4 vượt chướng ngại vật bằng 6 khối (loại 1 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S3_L22_6X4",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 22 ô trên khung 6×4",
  "novelty": "Hai cột đá lệch chéo trên sàn 6×4 kèm 1 khối dự phòng thử thách khả năng xoay",
  "winRule": "Phủ kín toàn bộ 22 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 8 lượt đặt và tối đa 1 lỗi",
  "seed": 1822,
  "signature": "G08_SIG_22_6X4_C22",
  "config": {
   "cols": 6,
   "rows": 4,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 6,
   "gridMask": [
    "..#...",
    "......",
    "......",
    "...#.."
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       1,
       1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       -1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 3,
     "cells": [
      [
       1,
       -1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 1,
     "cells": [
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       1,
       -1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       2,
       1
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       0
      ],
      [
       0,
       2
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 3,
     "y": 2,
     "rot": 1
    },
    {
     "idx": 1,
     "x": 1,
     "y": 2,
     "rot": 1
    },
    {
     "idx": 2,
     "x": 4,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 3,
     "x": 3,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 4,
     "x": 5,
     "y": 1,
     "rot": 3
    },
    {
     "idx": 6,
     "x": 0,
     "y": 0,
     "rot": 0
    }
   ],
   "hasReserve": true
  }
 },
 {
  "code": "G08_L23",
  "num": 23,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vườn Hoa Bốn Cánh",
  "goal": "Lát kín 24 ô sàn 6×5 đối xứng hai chiều bằng 6 khối (loại 1 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S3_L23_6X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 24 ô trên khung 6×5",
  "novelty": "Sân 6×5 đối xứng hai chiều với lõi cột đá đôi và bốn góc khuyết",
  "winRule": "Phủ kín toàn bộ 24 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 8 lượt đặt và tối đa 1 lỗi",
  "seed": 1823,
  "signature": "G08_SIG_23_6X5_C24",
  "config": {
   "cols": 6,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 6,
   "gridMask": [
    "X....X",
    "......",
    "..##..",
    "......",
    "X....X"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       -1,
       0
      ],
      [
       -1,
       1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 1,
     "cells": [
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       2,
       1
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       1,
       -1
      ],
      [
       0,
       -2
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       -1,
       1
      ],
      [
       -1,
       0
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 1,
     "x": 3,
     "y": 0,
     "rot": 3
    },
    {
     "idx": 2,
     "x": 1,
     "y": 2,
     "rot": 3
    },
    {
     "idx": 3,
     "x": 1,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 4,
     "x": 5,
     "y": 1,
     "rot": 1
    },
    {
     "idx": 5,
     "x": 4,
     "y": 4,
     "rot": 3
    },
    {
     "idx": 6,
     "x": 1,
     "y": 1,
     "rot": 2
    }
   ],
   "symmetry": "both",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L24",
  "num": 24,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Khe Nắng Ngang Đôi",
  "goal": "Lát kín 22 ô sàn 6×4 đối xứng trục ngang bằng 5 khối (loại 1 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S3_L24_6X4",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 22 ô trên khung 6×4",
  "novelty": "Hai cột đá ghép đứng bên trái buộc lách khối hình chữ L qua hành lang trên dưới",
  "winRule": "Phủ kín toàn bộ 22 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 7 lượt đặt và tối đa 1 lỗi",
  "seed": 1824,
  "signature": "G08_SIG_24_6X4_C22",
  "config": {
   "cols": 6,
   "rows": 4,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 5,
   "gridMask": [
    "......",
    ".#....",
    ".#....",
    "......"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 1,
     "cells": [
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       -1,
       1
      ],
      [
       1,
       0
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       -1
      ],
      [
       1,
       -2
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 3,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       2,
       -1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       -2,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       -1,
       1
      ],
      [
       -2,
       1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 1,
     "x": 1,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 3,
     "y": 2,
     "rot": 1
    },
    {
     "idx": 3,
     "x": 0,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 4,
     "x": 5,
     "y": 0,
     "rot": 3
    },
    {
     "idx": 5,
     "x": 3,
     "y": 0,
     "rot": 3
    }
   ],
   "symmetry": "horizontal",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L25",
  "num": 25,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Sàn Thoi Bảy Cột",
  "goal": "Lát kín 20 ô sàn 7×4 đối xứng trục đứng bằng 5 khối (loại 1 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S3_L25_7X4",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 20 ô trên khung 7×4",
  "novelty": "Sân 7×4 vát bốn góc tạo hình thoi bậc thang đối xứng trục đứng",
  "winRule": "Phủ kín toàn bộ 20 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 7 lượt đặt và tối đa 1 lỗi",
  "seed": 1825,
  "signature": "G08_SIG_25_7X4_C20",
  "config": {
   "cols": 7,
   "rows": 4,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 5,
   "gridMask": [
    "XX...XX",
    "X.....X",
    ".......",
    "X.....X"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 3,
     "cells": [
      [
       1,
       -1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       -1,
       -1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       1,
       -1
      ],
      [
       1,
       -2
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       1,
       1
      ],
      [
       0,
       1
      ],
      [
       -1,
       1
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 1,
     "x": 4,
     "y": 2,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 1,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 3,
     "x": 1,
     "y": 2,
     "rot": 1
    },
    {
     "idx": 4,
     "x": 6,
     "y": 2,
     "rot": 3
    },
    {
     "idx": 5,
     "x": 3,
     "y": 1,
     "rot": 2
    }
   ],
   "symmetry": "vertical",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L26",
  "num": 26,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hành Lang Đảo Đá",
  "goal": "Lát kín 24 ô sàn 7×4 vượt chướng ngại vật bằng 6 khối (loại 1 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S3_L26_7X4",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 24 ô trên khung 7×4",
  "novelty": "Sàn 7×4 hai góc khuyết chéo và hai cột đá đặt lệch đòi hỏi xoay góc chính xác",
  "winRule": "Phủ kín toàn bộ 24 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 8 lượt đặt và tối đa 1 lỗi",
  "seed": 1826,
  "signature": "G08_SIG_26_7X4_C24",
  "config": {
   "cols": 7,
   "rows": 4,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 6,
   "gridMask": [
    "......X",
    "..#....",
    "....#..",
    "X......"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 2,
     "cells": [
      [
       1,
       -2
      ],
      [
       1,
       -1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       -1,
       1
      ],
      [
       -2,
       1
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 3,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       1,
       -2
      ],
      [
       1,
       -1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       -1
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       2,
       1
      ],
      [
       1,
       1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 1,
     "y": 2,
     "rot": 2
    },
    {
     "idx": 1,
     "x": 5,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 4,
     "y": 0,
     "rot": 3
    },
    {
     "idx": 3,
     "x": 0,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 4,
     "x": 3,
     "y": 1,
     "rot": 3
    },
    {
     "idx": 5,
     "x": 3,
     "y": 3,
     "rot": 3
    }
   ],
   "hasReserve": true
  }
 },
 {
  "code": "G08_L27",
  "num": 27,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bậc Thềm Tam Cấp",
  "goal": "Lát kín 24 ô sàn 6×5 vượt chướng ngại vật bằng 5 khối (loại 1 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S3_L27_6X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 24 ô trên khung 6×5",
  "novelty": "Sàn 6×5 bậc thang tam cấp 24 ô kết hợp khối 5 ô và 1 mảnh dự phòng",
  "winRule": "Phủ kín toàn bộ 24 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 7 lượt đặt và tối đa 1 lỗi",
  "seed": 1827,
  "signature": "G08_SIG_27_6X5_C24",
  "config": {
   "cols": 6,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 5,
   "gridMask": [
    "...XXX",
    "....XX",
    ".....X",
    "......",
    "......"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       -1,
       3
      ],
      [
       0,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ],
      [
       0,
       0
      ],
      [
       -2,
       -1
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       -1,
       1
      ],
      [
       -1,
       2
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ],
      [
       -1,
       2
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 1,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       -1
      ],
      [
       1,
       0
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 4,
     "y": 4,
     "rot": 1
    },
    {
     "idx": 1,
     "x": 1,
     "y": 2,
     "rot": 3
    },
    {
     "idx": 2,
     "x": 2,
     "y": 1,
     "rot": 3
    },
    {
     "idx": 3,
     "x": 3,
     "y": 3,
     "rot": 3
    },
    {
     "idx": 5,
     "x": 0,
     "y": 1,
     "rot": 0
    }
   ],
   "hasReserve": true
  }
 },
 {
  "code": "G08_L28",
  "num": 28,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đồi Gió Đối Xứng",
  "goal": "Lát kín 24 ô sàn 7×4 đối xứng trục đứng bằng 6 khối (loại 1 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S3_L28_7X4",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 24 ô trên khung 7×4",
  "novelty": "Hai cột đá tách nhịp trên sân 7×4 mở lối đi hẹp ở chính giữa",
  "winRule": "Phủ kín toàn bộ 24 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 8 lượt đặt và tối đa 1 lỗi",
  "seed": 1828,
  "signature": "G08_SIG_28_7X4_C24",
  "config": {
   "cols": 7,
   "rows": 4,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 6,
   "gridMask": [
    ".X...X.",
    ".......",
    "..#.#..",
    "......."
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 2,
     "cells": [
      [
       2,
       -1
      ],
      [
       1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 2,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       0
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       -2
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 2,
     "cells": [
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       2,
       1
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       0,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 3,
     "cells": [
      [
       2,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 2,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 1,
     "x": 0,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 2,
     "y": 3,
     "rot": 3
    },
    {
     "idx": 3,
     "x": 6,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 5,
     "x": 6,
     "y": 2,
     "rot": 2
    },
    {
     "idx": 6,
     "x": 3,
     "y": 1,
     "rot": 0
    }
   ],
   "symmetry": "vertical",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L29",
  "num": 29,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Lâu Đài Hai Tháp",
  "goal": "Lát kín 30 ô sàn 7×5 đối xứng trục đứng bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S3_L29_7X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 30 ô trên khung 7×5",
  "novelty": "Hai tháp đối xứng 7×5 cùng 2 mảnh đánh lừa kích thước tương đương",
  "winRule": "Phủ kín toàn bộ 30 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1829,
  "signature": "G08_SIG_29_7X5_C30",
  "config": {
   "cols": 7,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    "..XXX..",
    ".......",
    ".#...#.",
    ".......",
    "......."
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       -1,
       1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       1,
       -1
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 2,
     "cells": [
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       2,
       -1
      ],
      [
       1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       -1,
       -2
      ],
      [
       -1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 1,
     "cells": [
      [
       -1,
       -2
      ],
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 1,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       -1,
       0
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 1,
     "x": 1,
     "y": 0,
     "rot": 3
    },
    {
     "idx": 2,
     "x": 4,
     "y": 4,
     "rot": 3
    },
    {
     "idx": 3,
     "x": 6,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 4,
     "x": 2,
     "y": 3,
     "rot": 2
    },
    {
     "idx": 5,
     "x": 3,
     "y": 1,
     "rot": 2
    },
    {
     "idx": 6,
     "x": 1,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 8,
     "x": 6,
     "y": 3,
     "rot": 0
    }
   ],
   "symmetry": "vertical",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L30",
  "num": 30,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Sảnh Ngọc Chặng Ba",
  "goal": "Lát kín 29 ô sàn 7×5 đối xứng hai chiều bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S3_L30_7X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 29 ô trên khung 7×5",
  "novelty": "Tổng kết Chặng 3: sảnh 7×5 đối xứng hai trục với 2 cột đá trục giữa và 2 khối dự phòng",
  "winRule": "Phủ kín toàn bộ 29 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1830,
  "signature": "G08_SIG_30_7X5_C29",
  "config": {
   "cols": 7,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    "X.....X",
    "...#...",
    ".......",
    "...#...",
    "X.....X"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 1,
     "cells": [
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       -1,
       1
      ],
      [
       -1,
       2
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       -1,
       -1
      ],
      [
       0,
       -1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       2,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       -1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 0,
     "cells": [
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       -1
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       -1,
       1
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ],
      [
       0,
       0
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 2,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 1,
     "x": 4,
     "y": 0,
     "rot": 2
    },
    {
     "idx": 3,
     "x": 6,
     "y": 2,
     "rot": 2
    },
    {
     "idx": 4,
     "x": 3,
     "y": 4,
     "rot": 2
    },
    {
     "idx": 6,
     "x": 4,
     "y": 3,
     "rot": 3
    },
    {
     "idx": 7,
     "x": 0,
     "y": 2,
     "rot": 1
    },
    {
     "idx": 8,
     "x": 3,
     "y": 2,
     "rot": 1
    }
   ],
   "symmetry": "both",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L31",
  "num": 31,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cửa Khẩu Tám Nhịp",
  "goal": "Lát kín 28 ô sàn 8×4 đối xứng trục đứng bằng 6 khối (loại 1 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S4_L31_8X4",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 28 ô trên khung 8×4",
  "novelty": "Mở đầu Chặng 4 trên sàn dài 8×4: khe cửa đối xứng kẹp hai cột đá giữa",
  "winRule": "Phủ kín toàn bộ 28 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 8 lượt đặt và tối đa 1 lỗi",
  "seed": 1831,
  "signature": "G08_SIG_31_8X4_C28",
  "config": {
   "cols": 8,
   "rows": 4,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 6,
   "gridMask": [
    "........",
    ".X....X.",
    "...##...",
    "........"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       -1,
       -1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       -1,
       3
      ],
      [
       -1,
       2
      ],
      [
       -1,
       1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 2,
     "cells": [
      [
       -1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       0,
       0
      ],
      [
       1,
       2
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       -1,
       1
      ],
      [
       -1,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       -1
      ],
      [
       -1,
       0
      ],
      [
       -1,
       -1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 5,
     "y": 2,
     "rot": 2
    },
    {
     "idx": 1,
     "x": 2,
     "y": 2,
     "rot": 3
    },
    {
     "idx": 2,
     "x": 7,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 3,
     "x": 3,
     "y": 1,
     "rot": 3
    },
    {
     "idx": 4,
     "x": 1,
     "y": 3,
     "rot": 1
    },
    {
     "idx": 6,
     "x": 1,
     "y": 0,
     "rot": 2
    }
   ],
   "symmetry": "vertical",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L32",
  "num": 32,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Con Đường Hình Chữ S",
  "goal": "Lát kín 27 ô sàn 8×4 vượt chướng ngại vật bằng 6 khối (loại 1 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S4_L32_8X4",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 27 ô trên khung 8×4",
  "novelty": "Ba cột đá tạo dải chắn buộc luồn các khối lát vòng chữ S qua sàn 8×4",
  "winRule": "Phủ kín toàn bộ 27 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 8 lượt đặt và tối đa 1 lỗi",
  "seed": 1832,
  "signature": "G08_SIG_32_8X4_C27",
  "config": {
   "cols": 8,
   "rows": 4,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 6,
   "gridMask": [
    ".......X",
    "..###...",
    "........",
    "X......."
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 3,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ],
      [
       1,
       -1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 1,
     "cells": [
      [
       -3,
       0
      ],
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       -1,
       1
      ],
      [
       -1,
       2
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       -1,
       -1
      ],
      [
       -2,
       -1
      ],
      [
       -2,
       -2
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ],
      [
       0,
       0
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 0,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 1,
     "x": 6,
     "y": 2,
     "rot": 2
    },
    {
     "idx": 3,
     "x": 4,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 4,
     "x": 4,
     "y": 3,
     "rot": 2
    },
    {
     "idx": 5,
     "x": 5,
     "y": 0,
     "rot": 2
    },
    {
     "idx": 6,
     "x": 2,
     "y": 2,
     "rot": 2
    }
   ],
   "hasReserve": true
  }
 },
 {
  "code": "G08_L33",
  "num": 33,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Quảng Trường Bốn Góc",
  "goal": "Lát kín 29 ô sàn 7×5 đối xứng hai chiều bằng 6 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S4_L33_7X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 29 ô trên khung 7×5",
  "novelty": "Quảng trường 7×5 với 6 ô khuyết tạo mạng lưới eo nối liền quanh tâm",
  "winRule": "Phủ kín toàn bộ 29 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 8 lượt đặt và tối đa 1 lỗi",
  "seed": 1833,
  "signature": "G08_SIG_33_7X5_C29",
  "config": {
   "cols": 7,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 6,
   "gridMask": [
    "X.....X",
    ".......",
    "..X.X..",
    ".......",
    "X.....X"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 2,
     "cells": [
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       1,
       -1
      ],
      [
       1,
       0
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       -1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       -1
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       -1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       -1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       0,
       -2
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       -1,
       1
      ],
      [
       -1,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       1,
       0
      ],
      [
       1,
       -1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 1,
     "x": 5,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 0,
     "y": 1,
     "rot": 1
    },
    {
     "idx": 3,
     "x": 5,
     "y": 0,
     "rot": 2
    },
    {
     "idx": 5,
     "x": 3,
     "y": 4,
     "rot": 1
    },
    {
     "idx": 6,
     "x": 3,
     "y": 1,
     "rot": 1
    },
    {
     "idx": 7,
     "x": 1,
     "y": 3,
     "rot": 1
    }
   ],
   "symmetry": "both",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L34",
  "num": 34,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hành Lang Ngược Gió",
  "goal": "Lát kín 28 ô sàn 8×4 đối xứng trục ngang bằng 6 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S4_L34_8X4",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 28 ô trên khung 8×4",
  "novelty": "Sàn 8×4 đối xứng ngang với đôi cột đá trái và hai góc phải khuyết",
  "winRule": "Phủ kín toàn bộ 28 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 8 lượt đặt và tối đa 1 lỗi",
  "seed": 1834,
  "signature": "G08_SIG_34_8X4_C28",
  "config": {
   "cols": 8,
   "rows": 4,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 6,
   "gridMask": [
    ".......X",
    "..#.....",
    "..#.....",
    ".......X"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 2,
     "cells": [
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       -2,
       1
      ],
      [
       -2,
       2
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       2,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       3,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       -3,
       1
      ],
      [
       -2,
       1
      ],
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 2,
     "cells": [
      [
       -1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       1,
       0
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       1,
       1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 1,
     "x": 2,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 1,
     "y": 3,
     "rot": 3
    },
    {
     "idx": 3,
     "x": 6,
     "y": 1,
     "rot": 3
    },
    {
     "idx": 5,
     "x": 4,
     "y": 3,
     "rot": 2
    },
    {
     "idx": 6,
     "x": 3,
     "y": 2,
     "rot": 0
    },
    {
     "idx": 7,
     "x": 3,
     "y": 0,
     "rot": 0
    }
   ],
   "symmetry": "horizontal",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L35",
  "num": 35,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mái Đình Năm Cột",
  "goal": "Lát kín 28 ô sàn 7×5 đối xứng trục đứng bằng 6 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S4_L35_7X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 28 ô trên khung 7×5",
  "novelty": "Ba cột đá xếp tam giác ngược trên nền 7×5 đối xứng đứng",
  "winRule": "Phủ kín toàn bộ 28 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 8 lượt đặt và tối đa 1 lỗi",
  "seed": 1835,
  "signature": "G08_SIG_35_7X5_C28",
  "config": {
   "cols": 7,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 6,
   "gridMask": [
    "X..#..X",
    ".......",
    ".#...#.",
    ".......",
    "..X.X.."
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 3,
     "cells": [
      [
       1,
       1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       2,
       0
      ],
      [
       0,
       -1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       2,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 3,
     "cells": [
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       -1,
       1
      ],
      [
       -1,
       2
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 3,
     "cells": [
      [
       0,
       -1
      ],
      [
       1,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 1,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       -1
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 2,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 1,
     "x": 6,
     "y": 4,
     "rot": 3
    },
    {
     "idx": 3,
     "x": 3,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 5,
     "x": 1,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 6,
     "x": 0,
     "y": 4,
     "rot": 0
    },
    {
     "idx": 7,
     "x": 4,
     "y": 1,
     "rot": 0
    }
   ],
   "symmetry": "vertical",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L36",
  "num": 36,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đại Lộ Đá Xanh",
  "goal": "Lát kín 28 ô sàn 8×4 vượt chướng ngại vật bằng 6 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S4_L36_8X4",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 28 ô trên khung 8×4",
  "novelty": "Đại lộ 8×4 với hai ô khuyết tâm và hai cột đá chắn hai đầu",
  "winRule": "Phủ kín toàn bộ 28 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 8 lượt đặt và tối đa 1 lỗi",
  "seed": 1836,
  "signature": "G08_SIG_36_8X4_C28",
  "config": {
   "cols": 8,
   "rows": 4,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 6,
   "gridMask": [
    "........",
    ".#....#.",
    "...XX...",
    "........"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 3,
     "cells": [
      [
       0,
       -2
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       2,
       1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 3,
     "cells": [
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       -1,
       1
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       0,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       -1,
       1
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 2,
     "cells": [
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       -1,
       1
      ],
      [
       -1,
       2
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 0,
     "cells": [
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 7,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 3,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 3,
     "x": 5,
     "y": 3,
     "rot": 1
    },
    {
     "idx": 4,
     "x": 1,
     "y": 3,
     "rot": 2
    },
    {
     "idx": 6,
     "x": 1,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 7,
     "x": 5,
     "y": 0,
     "rot": 3
    }
   ],
   "hasReserve": true
  }
 },
 {
  "code": "G08_L37",
  "num": 37,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vườn Treo Tám Năm",
  "goal": "Lát kín 32 ô sàn 8×5 đối xứng trục đứng bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S4_L37_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 32 ô trên khung 8×5",
  "novelty": "Lần đầu mở rộng lên khung 8×5 đối xứng dọc 32 ô sàn thoáng",
  "winRule": "Phủ kín toàn bộ 32 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1837,
  "signature": "G08_SIG_37_8X5_C32",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    "XX....XX",
    "........",
    "..#..#..",
    "........",
    "X......X"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       -1,
       2
      ],
      [
       -1,
       1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       2,
       1
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       2,
       2
      ],
      [
       2,
       1
      ],
      [
       1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 1,
     "cells": [
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       1,
       -2
      ],
      [
       1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 0,
     "cells": [
      [
       2,
       1
      ],
      [
       2,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       -1
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 1,
     "x": 6,
     "y": 3,
     "rot": 2
    },
    {
     "idx": 2,
     "x": 6,
     "y": 4,
     "rot": 2
    },
    {
     "idx": 3,
     "x": 3,
     "y": 0,
     "rot": 2
    },
    {
     "idx": 4,
     "x": 4,
     "y": 2,
     "rot": 1
    },
    {
     "idx": 5,
     "x": 1,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 6,
     "x": 6,
     "y": 1,
     "rot": 3
    },
    {
     "idx": 7,
     "x": 2,
     "y": 3,
     "rot": 2
    }
   ],
   "symmetry": "vertical",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L38",
  "num": 38,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cầu Vồng Đá Cuội",
  "goal": "Lát kín 32 ô sàn 8×5 đối xứng hai chiều bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S4_L38_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 32 ô trên khung 8×5",
  "novelty": "Khung 8×5 bốn cột đá tạo 4 hành lang xung quanh trung tâm",
  "winRule": "Phủ kín toàn bộ 32 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1838,
  "signature": "G08_SIG_38_8X5_C32",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    "X......X",
    "..#..#..",
    "........",
    "..#..#..",
    "X......X"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 2,
     "cells": [
      [
       1,
       -1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       -1,
       -1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ],
      [
       -1,
       2
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       -1,
       1
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       -2,
       0
      ],
      [
       -2,
       1
      ],
      [
       -3,
       1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 3,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 1,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       -2,
       2
      ],
      [
       -2,
       1
      ],
      [
       -1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 5,
     "y": 4,
     "rot": 0
    },
    {
     "idx": 1,
     "x": 4,
     "y": 0,
     "rot": 3
    },
    {
     "idx": 2,
     "x": 6,
     "y": 2,
     "rot": 3
    },
    {
     "idx": 3,
     "x": 0,
     "y": 1,
     "rot": 3
    },
    {
     "idx": 4,
     "x": 3,
     "y": 4,
     "rot": 0
    },
    {
     "idx": 5,
     "x": 1,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 8,
     "x": 4,
     "y": 2,
     "rot": 1
    }
   ],
   "symmetry": "both",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L39",
  "num": 39,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Khe Núi Lệch Nhịp",
  "goal": "Lát kín 34 ô sàn 8×5 vượt chướng ngại vật bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S4_L39_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 34 ô trên khung 8×5",
  "novelty": "Mê cung 8×5 lệch tâm gồm 4 cột đá và 2 hố nhỏ đan xen",
  "winRule": "Phủ kín toàn bộ 34 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1839,
  "signature": "G08_SIG_39_8X5_C34",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    "...X....",
    ".#...#..",
    "....X...",
    "..#...#.",
    "........"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       -2,
       0
      ],
      [
       0,
       -1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       1,
       1
      ],
      [
       2,
       1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       -1,
       2
      ],
      [
       -1,
       1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       -1
      ],
      [
       1,
       -1
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       0,
       -2
      ],
      [
       0,
       -3
      ],
      [
       0,
       -4
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       0,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       -1,
       0
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 2,
     "y": 1,
     "rot": 2
    },
    {
     "idx": 1,
     "x": 1,
     "y": 0,
     "rot": 1
    },
    {
     "idx": 2,
     "x": 6,
     "y": 1,
     "rot": 1
    },
    {
     "idx": 5,
     "x": 1,
     "y": 3,
     "rot": 3
    },
    {
     "idx": 6,
     "x": 3,
     "y": 3,
     "rot": 2
    },
    {
     "idx": 7,
     "x": 7,
     "y": 0,
     "rot": 2
    },
    {
     "idx": 8,
     "x": 5,
     "y": 4,
     "rot": 2
    }
   ],
   "hasReserve": true
  }
 },
 {
  "code": "G08_L40",
  "num": 40,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cung Điện Chặng Bốn",
  "goal": "Lát kín 32 ô sàn 8×5 đối xứng trục đứng bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S4_L40_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 32 ô trên khung 8×5",
  "novelty": "Tổng kết Chặng 4: 4 cột đá dải ngang trên nền 8×5 cùng 2 mảnh dự phòng đánh lừa",
  "winRule": "Phủ kín toàn bộ 32 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1840,
  "signature": "G08_SIG_40_8X5_C32",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    ".X....X.",
    "........",
    ".#.##.#.",
    "........",
    "X......X"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 2,
     "cells": [
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       -1,
       1
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       2,
       2
      ],
      [
       2,
       1
      ],
      [
       1,
       1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       1,
       -2
      ],
      [
       0,
       -2
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ],
      [
       2,
       2
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 3,
     "cells": [
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ],
      [
       0,
       3
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 1,
     "cells": [
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       -1
      ],
      [
       0,
       -1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 1,
     "x": 4,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 2,
     "y": 4,
     "rot": 2
    },
    {
     "idx": 3,
     "x": 4,
     "y": 3,
     "rot": 3
    },
    {
     "idx": 5,
     "x": 5,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 6,
     "x": 1,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 7,
     "x": 7,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 8,
     "x": 5,
     "y": 4,
     "rot": 0
    }
   ],
   "symmetry": "vertical",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L41",
  "num": 41,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cửa Biển Tám Năm",
  "goal": "Lát kín 34 ô sàn 8×5 đối xứng hai chiều bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S5_L41_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 34 ô trên khung 8×5",
  "novelty": "Mở đầu Chặng 5 đỉnh cao: 4 cột đá góc và 2 ô khuyết trên sàn rộng 8×5",
  "winRule": "Phủ kín toàn bộ 34 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1841,
  "signature": "G08_SIG_41_8X5_C34",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    "........",
    ".#....#.",
    "..X..X..",
    ".#....#.",
    "........"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ],
      [
       -2,
       -1
      ],
      [
       -2,
       0
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 3,
     "cells": [
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ],
      [
       2,
       2
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 3,
     "cells": [
      [
       2,
       0
      ],
      [
       2,
       1
      ],
      [
       1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       -1,
       1
      ],
      [
       -1,
       2
      ],
      [
       0,
       2
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 3,
     "cells": [
      [
       1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       -2
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       3,
       0
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 3,
     "y": 4,
     "rot": 1
    },
    {
     "idx": 1,
     "x": 2,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 4,
     "y": 0,
     "rot": 2
    },
    {
     "idx": 4,
     "x": 5,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 5,
     "x": 6,
     "y": 2,
     "rot": 2
    },
    {
     "idx": 6,
     "x": 0,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 8,
     "x": 1,
     "y": 4,
     "rot": 3
    }
   ],
   "symmetry": "both",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L42",
  "num": 42,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bến Đá Hai Tầng",
  "goal": "Lát kín 31 ô sàn 8×5 đối xứng trục ngang bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S5_L42_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 31 ô trên khung 8×5",
  "novelty": "Khung 8×5 giữ hố tâm kết hợp 4 cột đá buộc chọn mảnh 5 ô chính xác",
  "winRule": "Phủ kín toàn bộ 31 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1842,
  "signature": "G08_SIG_42_8X5_C31",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    "X......X",
    "..#..#..",
    "....X...",
    "..#..#..",
    "X......X"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       1,
       1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 2,
     "cells": [
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       -1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       -1,
       -2
      ],
      [
       0,
       -2
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       1,
       -1
      ],
      [
       1,
       -2
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       0,
       -2
      ],
      [
       -1,
       -2
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       0,
       -2
      ],
      [
       1,
       -2
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       2,
       1
      ],
      [
       1,
       1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 1,
     "y": 1,
     "rot": 1
    },
    {
     "idx": 1,
     "x": 7,
     "y": 2,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 4,
     "y": 4,
     "rot": 1
    },
    {
     "idx": 3,
     "x": 0,
     "y": 3,
     "rot": 1
    },
    {
     "idx": 4,
     "x": 3,
     "y": 3,
     "rot": 2
    },
    {
     "idx": 5,
     "x": 6,
     "y": 0,
     "rot": 3
    },
    {
     "idx": 6,
     "x": 1,
     "y": 0,
     "rot": 1
    }
   ],
   "symmetry": "horizontal",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L43",
  "num": 43,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đường Hầm Chữ Z",
  "goal": "Lát kín 32 ô sàn 8×5 vượt chướng ngại vật bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S5_L43_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 32 ô trên khung 8×5",
  "novelty": "Sàn 8×5 cắt chéo chữ Z bởi cặp tường cột đá kép và góc khuyết đối đầu",
  "winRule": "Phủ kín toàn bộ 32 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1843,
  "signature": "G08_SIG_43_8X5_C32",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    ".....XX.",
    ".##.....",
    "........",
    ".....##.",
    ".XX....."
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 2,
     "cells": [
      [
       -1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       -1,
       1
      ],
      [
       -2,
       1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       -2,
       0
      ],
      [
       -1,
       -1
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       2,
       1
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 1,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       2,
       1
      ],
      [
       2,
       2
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 2,
     "cells": [
      [
       -1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 4,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 1,
     "x": 0,
     "y": 1,
     "rot": 2
    },
    {
     "idx": 2,
     "x": 3,
     "y": 3,
     "rot": 1
    },
    {
     "idx": 4,
     "x": 4,
     "y": 4,
     "rot": 0
    },
    {
     "idx": 6,
     "x": 0,
     "y": 4,
     "rot": 3
    },
    {
     "idx": 7,
     "x": 7,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 8,
     "x": 6,
     "y": 1,
     "rot": 3
    }
   ],
   "hasReserve": true
  }
 },
 {
  "code": "G08_L44",
  "num": 44,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Thành Cổ Bốn Cửa",
  "goal": "Lát kín 30 ô sàn 8×5 đối xứng hai chiều bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S5_L44_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 30 ô trên khung 8×5",
  "novelty": "Bốn cửa mở hai cánh trên sân 8×5 đối xứng bốn hướng (30 ô cần lát)",
  "winRule": "Phủ kín toàn bộ 30 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1844,
  "signature": "G08_SIG_44_8X5_C30",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    "X..##..X",
    "........",
    "...XX...",
    "........",
    "X..##..X"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 1,
     "cells": [
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ],
      [
       -1,
       2
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 2,
     "cells": [
      [
       -2,
       -1
      ],
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       -1,
       1
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 1,
     "cells": [
      [
       -1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       -1,
       1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       2,
       1
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 4,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 5,
     "y": 2,
     "rot": 2
    },
    {
     "idx": 3,
     "x": 2,
     "y": 4,
     "rot": 0
    },
    {
     "idx": 4,
     "x": 0,
     "y": 1,
     "rot": 3
    },
    {
     "idx": 5,
     "x": 2,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 6,
     "x": 7,
     "y": 2,
     "rot": 1
    },
    {
     "idx": 8,
     "x": 6,
     "y": 4,
     "rot": 2
    }
   ],
   "symmetry": "both",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L45",
  "num": 45,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vịnh San Hô Khuyết",
  "goal": "Lát kín 32 ô sàn 8×5 đối xứng trục đứng bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S5_L45_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 32 ô trên khung 8×5",
  "novelty": "Bố cục chữ W trên sàn 8×5 với 4 cột đá phân tầng cao thấp",
  "winRule": "Phủ kín toàn bộ 32 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1845,
  "signature": "G08_SIG_45_8X5_C32",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    ".XX..XX.",
    "........",
    ".#....#.",
    "...##...",
    "........"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 2,
     "cells": [
      [
       -1,
       2
      ],
      [
       -1,
       1
      ],
      [
       -1,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       -1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 1,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       1,
       1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ],
      [
       -1,
       -1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 1,
     "cells": [
      [
       -3,
       0
      ],
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       0,
       -3
      ],
      [
       0,
       -2
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 0,
     "cells": [
      [
       1,
       -1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       0,
       -2
      ],
      [
       -1,
       0
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 4,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 1,
     "x": 1,
     "y": 3,
     "rot": 1
    },
    {
     "idx": 3,
     "x": 1,
     "y": 1,
     "rot": 2
    },
    {
     "idx": 4,
     "x": 3,
     "y": 4,
     "rot": 0
    },
    {
     "idx": 5,
     "x": 7,
     "y": 4,
     "rot": 3
    },
    {
     "idx": 7,
     "x": 5,
     "y": 2,
     "rot": 1
    },
    {
     "idx": 8,
     "x": 7,
     "y": 1,
     "rot": 3
    }
   ],
   "symmetry": "vertical",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L46",
  "num": 46,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đỉnh Tháp Đôi Gió",
  "goal": "Lát kín 32 ô sàn 8×5 đối xứng trục đứng bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S5_L46_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 32 ô trên khung 8×5",
  "novelty": "Tháp đôi 8×5 thu hẹp mái vòm trên và mở rộng chân tháp dưới",
  "winRule": "Phủ kín toàn bộ 32 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1846,
  "signature": "G08_SIG_46_8X5_C32",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    "XX....XX",
    ".#....#.",
    "........",
    "..X..X..",
    "........"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 2,
     "cells": [
      [
       -3,
       0
      ],
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 2,
     "cells": [
      [
       -1,
       1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       -2,
       0
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       -1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       1,
       -1
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ],
      [
       -1,
       1
      ],
      [
       -2,
       1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ],
      [
       2,
       2
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       3,
       0
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 3,
     "cells": [
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       -1,
       1
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 3,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       -1,
       -1
      ],
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 5,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 1,
     "x": 4,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 6,
     "y": 2,
     "rot": 1
    },
    {
     "idx": 3,
     "x": 6,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 6,
     "x": 1,
     "y": 2,
     "rot": 0
    },
    {
     "idx": 7,
     "x": 1,
     "y": 4,
     "rot": 0
    },
    {
     "idx": 8,
     "x": 4,
     "y": 3,
     "rot": 3
    }
   ],
   "symmetry": "vertical",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L47",
  "num": 47,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mê Cung Năm Đảo",
  "goal": "Lát kín 33 ô sàn 8×5 vượt chướng ngại vật bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S5_L47_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 33 ô trên khung 8×5",
  "novelty": "Địa hình bất đối xứng 8×5 nhiều eo uốn lượn với 4 cột đá và 3 ô khuyết",
  "winRule": "Phủ kín toàn bộ 33 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1847,
  "signature": "G08_SIG_47_8X5_C33",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    "........",
    ".#..#...",
    "...X..#.",
    ".#......",
    "..X...X."
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       2,
       -1
      ],
      [
       1,
       -1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       -1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       -1,
       2
      ],
      [
       0,
       2
      ],
      [
       1,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ],
      [
       2,
       2
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       -1,
       1
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ],
      [
       0,
       2
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       -1,
       1
      ],
      [
       -2,
       1
      ],
      [
       -2,
       0
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       3,
       0
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       2,
       -1
      ],
      [
       2,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 3,
     "y": 4,
     "rot": 3
    },
    {
     "idx": 1,
     "x": 4,
     "y": 3,
     "rot": 1
    },
    {
     "idx": 2,
     "x": 5,
     "y": 3,
     "rot": 3
    },
    {
     "idx": 4,
     "x": 7,
     "y": 1,
     "rot": 1
    },
    {
     "idx": 5,
     "x": 3,
     "y": 1,
     "rot": 3
    },
    {
     "idx": 6,
     "x": 0,
     "y": 1,
     "rot": 2
    },
    {
     "idx": 8,
     "x": 0,
     "y": 2,
     "rot": 1
    }
   ],
   "hasReserve": true
  }
 },
 {
  "code": "G08_L48",
  "num": 48,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Sảnh Lớn Gương Soi",
  "goal": "Lát kín 34 ô sàn 8×5 đối xứng hai chiều bằng 8 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S5_L48_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 34 ô trên khung 8×5",
  "novelty": "Sảnh gương 8×5 (34 ô) đòi hỏi phối hợp các khối 5 và 4 ô và bỏ qua 2 khối nhiễu",
  "winRule": "Phủ kín toàn bộ 34 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 10 lượt đặt và tối đa 1 lỗi",
  "seed": 1848,
  "signature": "G08_SIG_48_8X5_C34",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 8,
   "gridMask": [
    "........",
    "..#..#..",
    ".X....X.",
    "..#..#..",
    "........"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       1,
       -1
      ],
      [
       0,
       -2
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       0,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       1,
       1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       2,
       1
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 2,
     "cells": [
      [
       -2,
       -1
      ],
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       -1,
       1
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ],
      [
       2,
       2
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       0,
       -2
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 0,
     "cells": [
      [
       2,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 3,
     "cells": [
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ],
      [
       -1,
       -1
      ],
      [
       0,
       -2
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       -1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 5,
     "y": 0,
     "rot": 1
    },
    {
     "idx": 1,
     "x": 0,
     "y": 3,
     "rot": 2
    },
    {
     "idx": 2,
     "x": 2,
     "y": 4,
     "rot": 2
    },
    {
     "idx": 4,
     "x": 4,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 6,
     "x": 5,
     "y": 4,
     "rot": 1
    },
    {
     "idx": 7,
     "x": 7,
     "y": 3,
     "rot": 3
    },
    {
     "idx": 8,
     "x": 4,
     "y": 2,
     "rot": 0
    },
    {
     "idx": 9,
     "x": 2,
     "y": 0,
     "rot": 2
    }
   ],
   "symmetry": "both",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L49",
  "num": 49,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hành Lang Kim Cương",
  "goal": "Lát kín 30 ô sàn 8×5 đối xứng hai chiều bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S5_L49_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 30 ô trên khung 8×5",
  "novelty": "Áp chót Chặng 5: 6 cột đá tạo khung kim cương quanh lõi giữa 8×5",
  "winRule": "Phủ kín toàn bộ 30 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1849,
  "signature": "G08_SIG_49_8X5_C30",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    "X......X",
    ".#....#.",
    "...##...",
    ".#....#.",
    "X......X"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       2,
       1
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 3,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       0,
       2
      ],
      [
       -1,
       1
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 3,
     "cells": [
      [
       0,
       -1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       -1,
       -2
      ],
      [
       -1,
       -1
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 0,
     "cells": [
      [
       3,
       0
      ],
      [
       2,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 0,
     "cells": [
      [
       1,
       -1
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       0,
       0
      ],
      [
       -1,
       0
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 1,
     "x": 7,
     "y": 1,
     "rot": 0
    },
    {
     "idx": 2,
     "x": 1,
     "y": 4,
     "rot": 3
    },
    {
     "idx": 3,
     "x": 0,
     "y": 2,
     "rot": 0
    },
    {
     "idx": 5,
     "x": 4,
     "y": 1,
     "rot": 1
    },
    {
     "idx": 6,
     "x": 6,
     "y": 4,
     "rot": 2
    },
    {
     "idx": 7,
     "x": 2,
     "y": 1,
     "rot": 3
    },
    {
     "idx": 8,
     "x": 5,
     "y": 3,
     "rot": 1
    }
   ],
   "symmetry": "both",
   "hasReserve": true
  }
 },
 {
  "code": "G08_L50",
  "num": 50,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đại Sảnh Hoàng Kim",
  "goal": "Lát kín 34 ô sàn 8×5 đối xứng hai chiều bằng 7 khối (loại 2 khối dự phòng)",
  "hint": "Xoay (R) đúng góc rồi đặt vào sàn • Chú ý bỏ khối dự phòng không khớp",
  "skillTag": "G08_S5_L50_8X5",
  "skillLabel": "Phân tích hình học & xoay 90° ghép kín 34 ô trên khung 8×5",
  "novelty": "Màn kết Đảo 8: toàn bộ 34 ô sàn 8×5 quanh 6 cột đá đối xứng hai chiều cùng 2 mảnh đánh lừa",
  "winRule": "Phủ kín toàn bộ 34 ô sàn mà không đè lên cột đá hay ô khuyết",
  "bonusRule": "Đạt 3 sao khi lát xong trong tối đa 9 lượt đặt và tối đa 1 lỗi",
  "seed": 1850,
  "signature": "G08_SIG_50_8X5_C34",
  "config": {
   "cols": 8,
   "rows": 5,
   "allowRotate": true,
   "allowUndo": true,
   "optimalMoves": 7,
   "gridMask": [
    "........",
    ".#....#.",
    "...##...",
    ".#....#.",
    "........"
   ],
   "pieces": [
    {
     "color": "#ff6c53",
     "rot": 2,
     "cells": [
      [
       -2,
       0
      ],
      [
       -1,
       0
      ],
      [
       -2,
       1
      ],
      [
       0,
       0
      ],
      [
       -2,
       2
      ]
     ]
    },
    {
     "color": "#309ddd",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       0,
       1
      ],
      [
       -1,
       1
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ]
     ]
    },
    {
     "color": "#00b597",
     "rot": 0,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       1,
       2
      ],
      [
       2,
       2
      ]
     ]
    },
    {
     "color": "#fcb325",
     "rot": 0,
     "cells": [
      [
       2,
       -2
      ],
      [
       2,
       -1
      ],
      [
       1,
       -1
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#996add",
     "rot": 0,
     "cells": [
      [
       -1,
       3
      ],
      [
       0,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       0
      ]
     ]
    },
    {
     "color": "#ef6195",
     "rot": 0,
     "cells": [
      [
       0,
       1
      ],
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       2,
       0
      ],
      [
       2,
       1
      ]
     ]
    },
    {
     "color": "#5cc9f5",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       1,
       1
      ],
      [
       2,
       1
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#a6d854",
     "rot": 2,
     "cells": [
      [
       0,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       1
      ],
      [
       1,
       1
      ],
      [
       2,
       0
      ]
     ]
    },
    {
     "color": "#ff6c53",
     "rot": 0,
     "cells": [
      [
       2,
       0
      ],
      [
       1,
       0
      ],
      [
       0,
       0
      ],
      [
       0,
       -1
      ]
     ]
    }
   ],
   "solution": [
    {
     "idx": 0,
     "x": 2,
     "y": 0,
     "rot": 0
    },
    {
     "idx": 1,
     "x": 1,
     "y": 2,
     "rot": 3
    },
    {
     "idx": 3,
     "x": 5,
     "y": 2,
     "rot": 3
    },
    {
     "idx": 4,
     "x": 3,
     "y": 4,
     "rot": 1
    },
    {
     "idx": 5,
     "x": 7,
     "y": 2,
     "rot": 1
    },
    {
     "idx": 6,
     "x": 3,
     "y": 3,
     "rot": 0
    },
    {
     "idx": 8,
     "x": 7,
     "y": 0,
     "rot": 2
    }
   ],
   "symmetry": "both",
   "hasReserve": true
  }
 }
];

 const EXTRA_09_PACK50 = [
 {
  "code": "G09_L21",
  "num": 21,
  "stage": 3,
  "isSafeIntro": true,
  "origin": "new",
  "title": "Cánh Cửa Phần Sáu",
  "goal": "Phá sạch 14 khối phân số (1/2, 1/3, 1/4, 1/6) trước khi hết 5 bóng",
  "hint": "Khối phần sáu (6/6) có 6 vạch • Hứng đủ 6 mảnh 1/6 để kích hoạt tia phá lan!",
  "skillTag": "G09_S3_L21_D2_3_4_6",
  "skillLabel": "Làm chủ phân số mẫu 2, 3, 4, 6 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Mở đầu Chặng 3 mở rộng: làm quen mẫu số 1/6 cùng cặp cổng A↔A",
  "winRule": "Phá sạch cả 14 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1921,
  "signature": "G09_SIG_21_B14_D2_3_4_6",
  "config": {
   "lives": 5,
   "paddleW": 242,
   "ballR": 16,
   "ballSpeed": 910,
   "launchDeg": 22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 390,
     "y": 294,
     "w": 500,
     "h": 22
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 640,
     "y": 400,
     "r": 28,
     "pairId": "A",
     "outAngleDeg": -24,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 640,
     "y": 244,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": 24,
     "color": "#53f3ff"
    }
   ],
   "blocks": [
    {
     "x": 193,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 104,
     "bh": 48
    },
    {
     "x": 351,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 104,
     "bh": 48
    },
    {
     "x": 509,
     "y": 120,
     "h": 3,
     "n": 3,
     "bw": 104,
     "bh": 48
    },
    {
     "x": 667,
     "y": 120,
     "h": 3,
     "n": 3,
     "bw": 104,
     "bh": 48
    },
    {
     "x": 825,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 104,
     "bh": 48
    },
    {
     "x": 983,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 104,
     "bh": 48
    },
    {
     "x": 252,
     "y": 184,
     "h": 3,
     "n": 3,
     "bw": 104,
     "bh": 48
    },
    {
     "x": 476,
     "y": 184,
     "h": 6,
     "n": 6,
     "bw": 104,
     "bh": 48
    },
    {
     "x": 700,
     "y": 184,
     "h": 6,
     "n": 6,
     "bw": 104,
     "bh": 48
    },
    {
     "x": 924,
     "y": 184,
     "h": 3,
     "n": 3,
     "bw": 104,
     "bh": 48
    },
    {
     "x": 312,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 104,
     "bh": 46
    },
    {
     "x": 496,
     "y": 338,
     "h": 4,
     "n": 4,
     "bw": 104,
     "bh": 46
    },
    {
     "x": 680,
     "y": 338,
     "h": 4,
     "n": 4,
     "bw": 104,
     "bh": 46
    },
    {
     "x": 864,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 104,
     "bh": 46
    }
   ]
  }
 },
 {
  "code": "G09_L22",
  "num": 22,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đảo Ngược Tỷ Lệ",
  "goal": "Phá sạch 15 khối phân số (1/1, 1/2, 1/3, 1/4, 1/6) trước khi hết 5 bóng",
  "hint": "Khối 1/1 vỡ ngay và làm đầy đĩa 6/6 tức thì! Tận dụng để mở rộng thanh đỡ!",
  "skillTag": "G09_S3_L22_D1_2_3_4_6",
  "skillLabel": "Làm chủ phân số mẫu 1, 2, 3, 4, 6 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Kết hợp phân số khuyết (3/6, 2/4, 1/1) và hai đệm tròn hai cánh",
  "winRule": "Phá sạch cả 15 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1922,
  "signature": "G09_SIG_22_B15_D1_2_3_4_6",
  "config": {
   "lives": 5,
   "paddleW": 242,
   "ballR": 16,
   "ballSpeed": 915,
   "launchDeg": -22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 200,
     "y": 312,
     "w": 250,
     "h": 22
    },
    {
     "type": "wall",
     "x": 830,
     "y": 312,
     "w": 250,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 520,
     "y": 386,
     "r": 22
    },
    {
     "type": "bumper",
     "x": 760,
     "y": 386,
     "r": 22
    }
   ],
   "gates": [],
   "blocks": [
    {
     "x": 194,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 352,
     "y": 120,
     "h": 3,
     "n": 6,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 510,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 668,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 826,
     "y": 120,
     "h": 3,
     "n": 6,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 984,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 249,
     "y": 186,
     "h": 1,
     "n": 1,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 419,
     "y": 186,
     "h": 3,
     "n": 3,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 589,
     "y": 186,
     "h": 2,
     "n": 4,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 759,
     "y": 186,
     "h": 3,
     "n": 3,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 929,
     "y": 186,
     "h": 1,
     "n": 1,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 310,
     "y": 252,
     "h": 2,
     "n": 2,
     "bw": 102,
     "bh": 46
    },
    {
     "x": 496,
     "y": 252,
     "h": 4,
     "n": 6,
     "bw": 102,
     "bh": 46
    },
    {
     "x": 682,
     "y": 252,
     "h": 4,
     "n": 6,
     "bw": 102,
     "bh": 46
    },
    {
     "x": 868,
     "y": 252,
     "h": 2,
     "n": 2,
     "bw": 102,
     "bh": 46
    }
   ]
  }
 },
 {
  "code": "G09_L23",
  "num": 23,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cầu Nối Lục Giác",
  "goal": "Phá sạch 14 khối phân số (1/2, 1/3, 1/4, 1/5, 1/6) trước khi hết 5 bóng",
  "hint": "Chạm cổng ↻ hoặc bấm C để xoay góc tia bóng sang trái hoặc phải!",
  "skillTag": "G09_S3_L23_D2_3_4_5_6",
  "skillLabel": "Làm chủ phân số mẫu 2, 3, 4, 5, 6 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Cổng xoay ↻ trung tâm giữa hai tường lệch chiếu thẳng vào hàng khối 6/6",
  "winRule": "Phá sạch cả 14 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1923,
  "signature": "G09_SIG_23_B14_D2_3_4_5_6",
  "config": {
   "lives": 5,
   "paddleW": 242,
   "ballR": 16,
   "ballSpeed": 920,
   "launchDeg": 20,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 260,
     "y": 298,
     "w": 260,
     "h": 22
    },
    {
     "type": "wall",
     "x": 760,
     "y": 298,
     "w": 260,
     "h": 22
    }
   ],
   "gates": [
    {
     "type": "redirect",
     "x": 640,
     "y": 310,
     "r": 28,
     "angleDeg": -38,
     "rotatable": true,
     "angles": [
      -52,
      -38,
      0,
      38,
      52
     ]
    }
   ],
   "blocks": [
    {
     "x": 204,
     "y": 120,
     "h": 5,
     "n": 5,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 358,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 512,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 666,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 820,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 974,
     "y": 120,
     "h": 5,
     "n": 5,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 244,
     "y": 186,
     "h": 3,
     "n": 3,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 474,
     "y": 186,
     "h": 5,
     "n": 6,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 704,
     "y": 186,
     "h": 5,
     "n": 6,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 934,
     "y": 186,
     "h": 3,
     "n": 3,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 280,
     "y": 342,
     "h": 2,
     "n": 2,
     "bw": 102,
     "bh": 46
    },
    {
     "x": 410,
     "y": 342,
     "h": 3,
     "n": 3,
     "bw": 102,
     "bh": 46
    },
    {
     "x": 768,
     "y": 342,
     "h": 3,
     "n": 3,
     "bw": 102,
     "bh": 46
    },
    {
     "x": 898,
     "y": 342,
     "h": 2,
     "n": 2,
     "bw": 102,
     "bh": 46
    }
   ]
  }
 },
 {
  "code": "G09_L24",
  "num": 24,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mạch Nước Phần Tám",
  "goal": "Phá sạch 12 khối phân số (1/2, 1/4, 1/8) trước khi hết 5 bóng",
  "hint": "Mẫu số 1/8 cần 8 mảnh để ghép 1 đơn vị và phóng tia phá lan mạnh mẽ!",
  "skillTag": "G09_S3_L24_D2_4_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 4, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Lần đầu xuất hiện mẫu số 1/8 bên cạnh 1/4 và 1/2 giúp làm quen bội số 2-4-8",
  "winRule": "Phá sạch cả 12 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1924,
  "signature": "G09_SIG_24_B12_D2_4_8",
  "config": {
   "lives": 5,
   "paddleW": 242,
   "ballR": 16,
   "ballSpeed": 920,
   "launchDeg": -24,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 420,
     "y": 298,
     "w": 440,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 280,
     "y": 360,
     "r": 22
    },
    {
     "type": "bumper",
     "x": 1000,
     "y": 360,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 640,
     "y": 412,
     "r": 28,
     "pairId": "A",
     "outAngleDeg": 24,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 640,
     "y": 244,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -24,
     "color": "#53f3ff"
    }
   ],
   "blocks": [
    {
     "x": 194,
     "y": 120,
     "h": 8,
     "n": 8,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 352,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 510,
     "y": 120,
     "h": 2,
     "n": 2,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 668,
     "y": 120,
     "h": 2,
     "n": 2,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 826,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 984,
     "y": 120,
     "h": 8,
     "n": 8,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 256,
     "y": 184,
     "h": 4,
     "n": 8,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 478,
     "y": 184,
     "h": 4,
     "n": 4,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 700,
     "y": 184,
     "h": 4,
     "n": 4,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 922,
     "y": 184,
     "h": 4,
     "n": 8,
     "bw": 102,
     "bh": 48
    },
    {
     "x": 430,
     "y": 342,
     "h": 2,
     "n": 2,
     "bw": 102,
     "bh": 46
    },
    {
     "x": 748,
     "y": 342,
     "h": 2,
     "n": 2,
     "bw": 102,
     "bh": 46
    }
   ]
  }
 },
 {
  "code": "G09_L25",
  "num": 25,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hành Lang Năm Sáu",
  "goal": "Phá sạch 14 khối phân số (1/1, 1/2, 1/3, 1/4, 1/5, 1/6) trước khi hết 5 bóng",
  "hint": "Bắn bóng qua Cổng A bên trái để đánh trực diện vào hàng trên 5/5 và 6/6!",
  "skillTag": "G09_S3_L25_D1_2_3_4_5_6",
  "skillLabel": "Làm chủ phân số mẫu 1, 2, 3, 4, 5, 6 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Phối hợp khối 1/5 và 1/6 giữa hai tầng tường so le cùng cổng dịch chuyển cánh trái",
  "winRule": "Phá sạch cả 14 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1925,
  "signature": "G09_SIG_25_B14_D1_2_3_4_5_6",
  "config": {
   "lives": 5,
   "paddleW": 240,
   "ballR": 16,
   "ballSpeed": 925,
   "launchDeg": 22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 180,
     "y": 326,
     "w": 310,
     "h": 22
    },
    {
     "type": "wall",
     "x": 790,
     "y": 282,
     "w": 310,
     "h": 22
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 330,
     "y": 404,
     "r": 28,
     "pairId": "A",
     "outAngleDeg": 22,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 640,
     "y": 252,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -26,
     "color": "#53f3ff"
    }
   ],
   "blocks": [
    {
     "x": 200,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 356,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 512,
     "y": 114,
     "h": 4,
     "n": 4,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 668,
     "y": 114,
     "h": 4,
     "n": 4,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 824,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 980,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 258,
     "y": 174,
     "h": 3,
     "n": 5,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 424,
     "y": 174,
     "h": 3,
     "n": 3,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 590,
     "y": 174,
     "h": 2,
     "n": 2,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 756,
     "y": 174,
     "h": 3,
     "n": 3,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 922,
     "y": 174,
     "h": 3,
     "n": 5,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 805,
     "y": 332,
     "h": 2,
     "n": 2,
     "bw": 100,
     "bh": 46
    },
    {
     "x": 945,
     "y": 332,
     "h": 3,
     "n": 3,
     "bw": 100,
     "bh": 46
    },
    {
     "x": 590,
     "y": 332,
     "h": 1,
     "n": 1,
     "bw": 100,
     "bh": 46
    }
   ]
  }
 },
 {
  "code": "G09_L26",
  "num": 26,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Song Đệm Tam Sắc",
  "goal": "Phá sạch 15 khối phân số (1/1, 1/2, 1/3, 1/4, 1/5, 1/6) trước khi hết 5 bóng",
  "hint": "Khối 1/1 ở hai mép phá 1 chạm là mở hành lang • Xoay cổng C để dọn phần lõi!",
  "skillTag": "G09_S3_L26_D1_2_3_4_5_6",
  "skillLabel": "Làm chủ phân số mẫu 1, 2, 3, 4, 5, 6 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Hai đệm nảy và cổng xoay nằm cạnh nhau tạo nhiều đường bật vòng ra hai cánh",
  "winRule": "Phá sạch cả 15 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1926,
  "signature": "G09_SIG_26_B15_D1_2_3_4_5_6",
  "config": {
   "lives": 5,
   "paddleW": 240,
   "ballR": 16,
   "ballSpeed": 925,
   "launchDeg": -20,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 460,
     "y": 300,
     "w": 360,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 300,
     "y": 356,
     "r": 22
    },
    {
     "type": "bumper",
     "x": 980,
     "y": 356,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "redirect",
     "x": 640,
     "y": 386,
     "r": 28,
     "angleDeg": -34,
     "rotatable": true,
     "angles": [
      -50,
      -34,
      0,
      34,
      50
     ]
    }
   ],
   "blocks": [
    {
     "x": 171,
     "y": 120,
     "h": 1,
     "n": 1,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 311,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 451,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 591,
     "y": 120,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 731,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 871,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 1011,
     "y": 120,
     "h": 1,
     "n": 1,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 255,
     "y": 184,
     "h": 3,
     "n": 6,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 423,
     "y": 184,
     "h": 5,
     "n": 5,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 591,
     "y": 184,
     "h": 2,
     "n": 2,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 759,
     "y": 184,
     "h": 5,
     "n": 5,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 927,
     "y": 184,
     "h": 3,
     "n": 6,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 373,
     "y": 246,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 591,
     "y": 246,
     "h": 4,
     "n": 4,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 809,
     "y": 246,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 46
    }
   ]
  }
 },
 {
  "code": "G09_L27",
  "num": 27,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Tháp Đôi Phần Tám",
  "goal": "Phá sạch 14 khối phân số (1/2, 1/4, 1/8) trước khi hết 5 bóng",
  "hint": "Mỗi tháp chia đều 2, 4, 8 phần • Hứng mảnh rơi liên tiếp để tích nổ lan!",
  "skillTag": "G09_S3_L27_D2_4_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 4, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Hai tháp khối 1/2 – 1/4 – 1/8 đối xứng cùng 2 cổng dịch chuyển A↔A ở hai cánh",
  "winRule": "Phá sạch cả 14 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1927,
  "signature": "G09_SIG_27_B14_D2_4_8",
  "config": {
   "lives": 5,
   "paddleW": 240,
   "ballR": 16,
   "ballSpeed": 930,
   "launchDeg": 24,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 165,
     "y": 302,
     "w": 280,
     "h": 22
    },
    {
     "type": "wall",
     "x": 835,
     "y": 302,
     "w": 280,
     "h": 22
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 305,
     "y": 400,
     "r": 28,
     "pairId": "A",
     "outAngleDeg": 18,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 975,
     "y": 256,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -22,
     "color": "#53f3ff"
    }
   ],
   "blocks": [
    {
     "x": 175,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 305,
     "y": 114,
     "h": 4,
     "n": 4,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 435,
     "y": 114,
     "h": 2,
     "n": 2,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 745,
     "y": 114,
     "h": 2,
     "n": 2,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 875,
     "y": 114,
     "h": 4,
     "n": 4,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 1005,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 240,
     "y": 174,
     "h": 6,
     "n": 8,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 370,
     "y": 174,
     "h": 3,
     "n": 4,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 590,
     "y": 174,
     "h": 2,
     "n": 2,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 810,
     "y": 174,
     "h": 3,
     "n": 4,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 940,
     "y": 174,
     "h": 6,
     "n": 8,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 515,
     "y": 254,
     "h": 2,
     "n": 2,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 665,
     "y": 254,
     "h": 2,
     "n": 2,
     "bw": 100,
     "bh": 44
    },
    {
     "x": 590,
     "y": 342,
     "h": 4,
     "n": 4,
     "bw": 100,
     "bh": 46
    }
   ]
  }
 },
 {
  "code": "G09_L28",
  "num": 28,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cổng Xoay Đôi Ngược",
  "goal": "Phá sạch 16 khối phân số (1/2, 1/3, 1/4, 1/5, 1/6) trước khi hết 5 bóng",
  "hint": "Chạm từng cổng ↻ để bẻ hướng bóng luồn ra phía sau tường chắn giữa!",
  "skillTag": "G09_S3_L28_D2_3_4_5_6",
  "skillLabel": "Làm chủ phân số mẫu 2, 3, 4, 5, 6 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Hai cổng xoay ↻ bố trí hai cánh cho phép điều hướng bóng đan chéo",
  "winRule": "Phá sạch cả 16 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1928,
  "signature": "G09_SIG_28_B16_D2_3_4_5_6",
  "config": {
   "lives": 5,
   "paddleW": 238,
   "ballR": 16,
   "ballSpeed": 930,
   "launchDeg": -22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 380,
     "y": 292,
     "w": 520,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 640,
     "y": 388,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "redirect",
     "x": 255,
     "y": 356,
     "r": 27,
     "angleDeg": 34,
     "rotatable": true,
     "angles": [
      20,
      34,
      48,
      -24
     ]
    },
    {
     "type": "redirect",
     "x": 1025,
     "y": 356,
     "r": 27,
     "angleDeg": -34,
     "rotatable": true,
     "angles": [
      -48,
      -34,
      -20,
      24
     ]
    }
   ],
   "blocks": [
    {
     "x": 171,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 311,
     "y": 120,
     "h": 5,
     "n": 5,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 451,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 591,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 731,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 871,
     "y": 120,
     "h": 5,
     "n": 5,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 1011,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 251,
     "y": 184,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 421,
     "y": 184,
     "h": 4,
     "n": 6,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 591,
     "y": 184,
     "h": 2,
     "n": 2,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 761,
     "y": 184,
     "h": 4,
     "n": 6,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 931,
     "y": 184,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 315,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 499,
     "y": 338,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 683,
     "y": 338,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 867,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 98,
     "bh": 46
    }
   ]
  }
 },
 {
  "code": "G09_L29",
  "num": 29,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vòm Sao Đủ Mẫu",
  "goal": "Phá sạch 17 khối phân số (1/1, 1/3, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Phá nhanh các khối 1/1 và 1/3 tầng dưới để tích đĩa 6/6 và bóng lớn!",
  "skillTag": "G09_S3_L29_D1_3_6_8",
  "skillLabel": "Làm chủ phân số mẫu 1, 3, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Quy tụ khối 1/1, 1/3, 1/6 và 1/8 trong đội hình vòm cung với 2 cặp tường ngắn",
  "winRule": "Phá sạch cả 17 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1929,
  "signature": "G09_SIG_29_B17_D1_3_6_8",
  "config": {
   "lives": 5,
   "paddleW": 238,
   "ballR": 16,
   "ballSpeed": 935,
   "launchDeg": 22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 170,
     "y": 306,
     "w": 230,
     "h": 22
    },
    {
     "type": "wall",
     "x": 880,
     "y": 306,
     "w": 230,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 640,
     "y": 368,
     "r": 24
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 455,
     "y": 404,
     "r": 26,
     "pairId": "A",
     "outAngleDeg": -26,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 285,
     "y": 260,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": 26,
     "color": "#53f3ff"
    }
   ],
   "blocks": [
    {
     "x": 171,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 98,
     "bh": 44
    },
    {
     "x": 311,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 98,
     "bh": 44
    },
    {
     "x": 451,
     "y": 114,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 44
    },
    {
     "x": 591,
     "y": 114,
     "h": 1,
     "n": 1,
     "bw": 98,
     "bh": 44
    },
    {
     "x": 731,
     "y": 114,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 44
    },
    {
     "x": 871,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 98,
     "bh": 44
    },
    {
     "x": 1011,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 98,
     "bh": 44
    },
    {
     "x": 255,
     "y": 174,
     "h": 4,
     "n": 6,
     "bw": 98,
     "bh": 44
    },
    {
     "x": 423,
     "y": 174,
     "h": 5,
     "n": 8,
     "bw": 98,
     "bh": 44
    },
    {
     "x": 591,
     "y": 174,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 44
    },
    {
     "x": 759,
     "y": 174,
     "h": 5,
     "n": 8,
     "bw": 98,
     "bh": 44
    },
    {
     "x": 927,
     "y": 174,
     "h": 4,
     "n": 6,
     "bw": 98,
     "bh": 44
    },
    {
     "x": 373,
     "y": 246,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 591,
     "y": 246,
     "h": 1,
     "n": 1,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 809,
     "y": 246,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 195,
     "y": 348,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 46
    },
    {
     "x": 987,
     "y": 348,
     "h": 3,
     "n": 3,
     "bw": 98,
     "bh": 46
    }
   ]
  }
 },
 {
  "code": "G09_L30",
  "num": 30,
  "stage": 3,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bến Đỗ Phần Tám",
  "goal": "Phá sạch 16 khối phân số (1/2, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Cổng A đưa bóng vào lõi trên, cổng C lái bóng quét hai cánh!",
  "skillTag": "G09_S3_L30_D2_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Tổng kết Chặng 3: phối hợp cổng A↔A và cổng xoay ↻ trên đủ 5 mẫu 2-4-5-6-8",
  "winRule": "Phá sạch cả 16 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1930,
  "signature": "G09_SIG_30_B16_D2_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 238,
   "ballR": 16,
   "ballSpeed": 935,
   "launchDeg": -22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 350,
     "y": 294,
     "w": 580,
     "h": 22
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 255,
     "y": 386,
     "r": 27,
     "pairId": "A",
     "outAngleDeg": 22,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 640,
     "y": 254,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -22,
     "color": "#53f3ff"
    },
    {
     "type": "redirect",
     "x": 1025,
     "y": 386,
     "r": 27,
     "angleDeg": -32,
     "rotatable": true,
     "angles": [
      -48,
      -32,
      0,
      32,
      48
     ]
    }
   ],
   "blocks": [
    {
     "x": 172,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 312,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 452,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 592,
     "y": 114,
     "h": 4,
     "n": 4,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 732,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 872,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 1012,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 256,
     "y": 174,
     "h": 4,
     "n": 8,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 424,
     "y": 174,
     "h": 3,
     "n": 6,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 592,
     "y": 174,
     "h": 2,
     "n": 2,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 760,
     "y": 174,
     "h": 3,
     "n": 6,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 928,
     "y": 174,
     "h": 4,
     "n": 8,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 331,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 96,
     "bh": 46
    },
    {
     "x": 505,
     "y": 338,
     "h": 4,
     "n": 4,
     "bw": 96,
     "bh": 46
    },
    {
     "x": 679,
     "y": 338,
     "h": 4,
     "n": 4,
     "bw": 96,
     "bh": 46
    },
    {
     "x": 853,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 96,
     "bh": 46
    }
   ]
  }
 },
 {
  "code": "G09_L31",
  "num": 31,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Song Cổng Bạch Ngân",
  "goal": "Phá sạch 14 khối phân số (1/1, 1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Cổng A màu lam và Cổng B màu hồng nối thẳng lên khoang cánh trái và cánh phải!",
  "skillTag": "G09_S4_L31_D1_2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 1, 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Mở đầu Chặng 4: 2 cặp cổng dịch chuyển A↔A và B↔B vượt hai cánh tường chắn",
  "winRule": "Phá sạch cả 14 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1931,
  "signature": "G09_SIG_31_B14_D1_2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 236,
   "ballR": 16,
   "ballSpeed": 940,
   "launchDeg": 22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 185,
     "y": 298,
     "w": 320,
     "h": 22
    },
    {
     "type": "wall",
     "x": 775,
     "y": 298,
     "w": 320,
     "h": 22
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 345,
     "y": 410,
     "r": 27,
     "pairId": "A",
     "outAngleDeg": -20,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 345,
     "y": 254,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": 25,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 935,
     "y": 410,
     "r": 27,
     "pairId": "B",
     "outAngleDeg": 20,
     "color": "#ff96e6"
    },
    {
     "type": "portal",
     "x": 935,
     "y": 254,
     "r": 24,
     "pairId": "B",
     "outAngleDeg": -25,
     "color": "#ff96e6"
    }
   ],
   "blocks": [
    {
     "x": 172,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 312,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 452,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 592,
     "y": 114,
     "h": 1,
     "n": 1,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 732,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 872,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 1012,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 252,
     "y": 172,
     "h": 4,
     "n": 4,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 422,
     "y": 172,
     "h": 3,
     "n": 6,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 592,
     "y": 172,
     "h": 2,
     "n": 2,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 762,
     "y": 172,
     "h": 3,
     "n": 6,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 932,
     "y": 172,
     "h": 4,
     "n": 4,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 484,
     "y": 344,
     "h": 3,
     "n": 3,
     "bw": 96,
     "bh": 46
    },
    {
     "x": 700,
     "y": 344,
     "h": 3,
     "n": 3,
     "bw": 96,
     "bh": 46
    }
   ]
  }
 },
 {
  "code": "G09_L32",
  "num": 32,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Tam Giác Phần Sáu",
  "goal": "Phá sạch 18 khối phân số (1/2, 1/3, 1/4, 1/5, 1/6) trước khi hết 5 bóng",
  "hint": "Đệm nảy hai bên bật bóng lên tầng đỉnh • Tận dụng ghép 6/6 kích hoạt phá lan!",
  "skillTag": "G09_S4_L32_D2_3_4_5_6",
  "skillLabel": "Làm chủ phân số mẫu 2, 3, 4, 5, 6 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Đội hình tam giác ngược tầng cao bảo vệ bởi 3 tường ngắn và 2 đệm nảy",
  "winRule": "Phá sạch cả 18 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1932,
  "signature": "G09_SIG_32_B18_D2_3_4_5_6",
  "config": {
   "lives": 5,
   "paddleW": 236,
   "ballR": 16,
   "ballSpeed": 940,
   "launchDeg": -24,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 460,
     "y": 316,
     "w": 360,
     "h": 22
    },
    {
     "type": "wall",
     "x": 130,
     "y": 290,
     "w": 170,
     "h": 20
    },
    {
     "type": "wall",
     "x": 980,
     "y": 290,
     "w": 170,
     "h": 20
    },
    {
     "type": "bumper",
     "x": 375,
     "y": 376,
     "r": 22
    },
    {
     "type": "bumper",
     "x": 905,
     "y": 376,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "redirect",
     "x": 640,
     "y": 404,
     "r": 27,
     "angleDeg": 32,
     "rotatable": true,
     "angles": [
      -46,
      -32,
      0,
      32,
      46
     ]
    }
   ],
   "blocks": [
    {
     "x": 153,
     "y": 118,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 279,
     "y": 118,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 405,
     "y": 118,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 531,
     "y": 118,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 657,
     "y": 118,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 783,
     "y": 118,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 909,
     "y": 118,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 1035,
     "y": 118,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 234,
     "y": 178,
     "h": 5,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 378,
     "y": 178,
     "h": 2,
     "n": 2,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 522,
     "y": 178,
     "h": 5,
     "n": 5,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 666,
     "y": 178,
     "h": 5,
     "n": 5,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 810,
     "y": 178,
     "h": 2,
     "n": 2,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 954,
     "y": 178,
     "h": 5,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 342,
     "y": 238,
     "h": 3,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 510,
     "y": 238,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 678,
     "y": 238,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 846,
     "y": 238,
     "h": 3,
     "n": 6,
     "bw": 92,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L33",
  "num": 33,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Vành Đai Tám Mảnh",
  "goal": "Phá sạch 18 khối phân số (1/2, 1/4, 1/8) trước khi hết 5 bóng",
  "hint": "Mẫu số 2, 4, 8 hỗ trợ nhau rất nhanh • Hứng đủ mảnh 1/8 phóng nổ lan dọn cả cụm!",
  "skillTag": "G09_S4_L33_D2_4_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 4, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Khối 8/8 dàn hàng dài trên đỉnh, kẹp giữa là 1/4 và 1/2 để dễ tích buff",
  "winRule": "Phá sạch cả 18 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1933,
  "signature": "G09_SIG_33_B18_D2_4_8",
  "config": {
   "lives": 5,
   "paddleW": 236,
   "ballR": 16,
   "ballSpeed": 945,
   "launchDeg": 24,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 350,
     "y": 282,
     "w": 580,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 230,
     "y": 358,
     "r": 22
    },
    {
     "type": "bumper",
     "x": 1050,
     "y": 358,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 640,
     "y": 416,
     "r": 27,
     "pairId": "A",
     "outAngleDeg": -26,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 640,
     "y": 232,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": 26,
     "color": "#53f3ff"
    }
   ],
   "blocks": [
    {
     "x": 160,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 284,
     "y": 116,
     "h": 6,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 408,
     "y": 116,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 532,
     "y": 116,
     "h": 2,
     "n": 2,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 656,
     "y": 116,
     "h": 2,
     "n": 2,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 780,
     "y": 116,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 904,
     "y": 116,
     "h": 6,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 1028,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 229,
     "y": 176,
     "h": 5,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 375,
     "y": 176,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 521,
     "y": 176,
     "h": 3,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 667,
     "y": 176,
     "h": 3,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 813,
     "y": 176,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 959,
     "y": 176,
     "h": 5,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 319,
     "y": 328,
     "h": 2,
     "n": 2,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 501,
     "y": 328,
     "h": 4,
     "n": 8,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 683,
     "y": 328,
     "h": 4,
     "n": 8,
     "bw": 96,
     "bh": 44
    },
    {
     "x": 865,
     "y": 328,
     "h": 2,
     "n": 2,
     "bw": 96,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L34",
  "num": 34,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cánh Chim Bốn Nhịp",
  "goal": "Phá sạch 17 khối phân số (1/1, 1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Chỉnh thanh đỡ nghiêng ±18° bắn xuyên hành lang giữa lên đỉnh vòm!",
  "skillTag": "G09_S4_L34_D1_2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 1, 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Đội hình hai cánh chim đối xứng tách bởi hành lang thẳng giữa tâm",
  "winRule": "Phá sạch cả 17 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1934,
  "signature": "G09_SIG_34_B17_D1_2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 236,
   "ballR": 16,
   "ballSpeed": 945,
   "launchDeg": -20,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 250,
     "y": 312,
     "w": 260,
     "h": 22
    },
    {
     "type": "wall",
     "x": 770,
     "y": 312,
     "w": 260,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 640,
     "y": 276,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "redirect",
     "x": 640,
     "y": 396,
     "r": 27,
     "angleDeg": -30,
     "rotatable": true,
     "angles": [
      -45,
      -30,
      0,
      30,
      45
     ]
    }
   ],
   "blocks": [
    {
     "x": 140,
     "y": 118,
     "h": 6,
     "n": 6,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 256,
     "y": 118,
     "h": 5,
     "n": 5,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 372,
     "y": 118,
     "h": 4,
     "n": 4,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 814,
     "y": 118,
     "h": 4,
     "n": 4,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 930,
     "y": 118,
     "h": 5,
     "n": 5,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 1046,
     "y": 118,
     "h": 6,
     "n": 6,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 198,
     "y": 178,
     "h": 8,
     "n": 8,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 314,
     "y": 178,
     "h": 3,
     "n": 3,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 593,
     "y": 178,
     "h": 1,
     "n": 1,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 872,
     "y": 178,
     "h": 3,
     "n": 3,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 988,
     "y": 178,
     "h": 8,
     "n": 8,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 256,
     "y": 238,
     "h": 2,
     "n": 2,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 930,
     "y": 238,
     "h": 2,
     "n": 2,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 256,
     "y": 354,
     "h": 2,
     "n": 2,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 400,
     "y": 354,
     "h": 3,
     "n": 3,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 786,
     "y": 354,
     "h": 3,
     "n": 3,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 930,
     "y": 354,
     "h": 2,
     "n": 2,
     "bw": 94,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L35",
  "num": 35,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cổng Chéo Sao Hỏa",
  "goal": "Phá sạch 16 khối phân số (1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Cổng lam bên trái đưa bóng sang cánh phải, cổng hồng bên phải đưa sang cánh trái!",
  "skillTag": "G09_S4_L35_D2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Hai cặp cổng A↔A và B↔B bắt chéo từ cánh trái sang khoang phải và ngược lại",
  "winRule": "Phá sạch cả 16 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1935,
  "signature": "G09_SIG_35_B16_D2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 234,
   "ballR": 16,
   "ballSpeed": 950,
   "launchDeg": 22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 160,
     "y": 294,
     "w": 300,
     "h": 22
    },
    {
     "type": "wall",
     "x": 820,
     "y": 294,
     "w": 300,
     "h": 22
    },
    {
     "type": "wall",
     "x": 530,
     "y": 268,
     "w": 220,
     "h": 20
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 310,
     "y": 396,
     "r": 27,
     "pairId": "A",
     "outAngleDeg": 22,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 970,
     "y": 252,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -26,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 970,
     "y": 396,
     "r": 27,
     "pairId": "B",
     "outAngleDeg": -22,
     "color": "#ff96e6"
    },
    {
     "type": "portal",
     "x": 310,
     "y": 252,
     "r": 24,
     "pairId": "B",
     "outAngleDeg": 26,
     "color": "#ff96e6"
    }
   ],
   "blocks": [
    {
     "x": 173,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 313,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 453,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 593,
     "y": 114,
     "h": 3,
     "n": 3,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 733,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 873,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 1013,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 223,
     "y": 172,
     "h": 4,
     "n": 4,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 371,
     "y": 172,
     "h": 6,
     "n": 8,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 519,
     "y": 172,
     "h": 2,
     "n": 2,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 667,
     "y": 172,
     "h": 2,
     "n": 2,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 815,
     "y": 172,
     "h": 6,
     "n": 8,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 963,
     "y": 172,
     "h": 4,
     "n": 4,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 451,
     "y": 336,
     "h": 2,
     "n": 2,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 593,
     "y": 336,
     "h": 3,
     "n": 6,
     "bw": 94,
     "bh": 44
    },
    {
     "x": 735,
     "y": 336,
     "h": 2,
     "n": 2,
     "bw": 94,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L36",
  "num": 36,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Lâu Đài Khiên Kép",
  "goal": "Phá sạch 18 khối phân số (1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Phá khối 1/2 và 1/3 ở tầng dưới để nhận bóng to dễ lách qua khe tường!",
  "skillTag": "G09_S4_L36_D2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Hai tầng tường chắn lệch nhịp bảo vệ khoang 8/8 và 5/5 ở giữa",
  "winRule": "Phá sạch cả 18 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1936,
  "signature": "G09_SIG_36_B18_D2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 234,
   "ballR": 16,
   "ballSpeed": 950,
   "launchDeg": -22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 400,
     "y": 294,
     "w": 480,
     "h": 22
    },
    {
     "type": "wall",
     "x": 50,
     "y": 318,
     "w": 140,
     "h": 20
    },
    {
     "type": "wall",
     "x": 1090,
     "y": 318,
     "w": 140,
     "h": 20
    },
    {
     "type": "bumper",
     "x": 310,
     "y": 374,
     "r": 22
    },
    {
     "type": "bumper",
     "x": 970,
     "y": 374,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "redirect",
     "x": 640,
     "y": 398,
     "r": 27,
     "angleDeg": -36,
     "rotatable": true,
     "angles": [
      -52,
      -36,
      0,
      36,
      52
     ]
    }
   ],
   "blocks": [
    {
     "x": 153,
     "y": 118,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 279,
     "y": 118,
     "h": 5,
     "n": 5,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 405,
     "y": 118,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 531,
     "y": 118,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 657,
     "y": 118,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 783,
     "y": 118,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 909,
     "y": 118,
     "h": 5,
     "n": 5,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 1035,
     "y": 118,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 229,
     "y": 178,
     "h": 5,
     "n": 5,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 375,
     "y": 178,
     "h": 4,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 521,
     "y": 178,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 667,
     "y": 178,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 813,
     "y": 178,
     "h": 4,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 959,
     "y": 178,
     "h": 5,
     "n": 5,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 354,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 514,
     "y": 338,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 674,
     "y": 338,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 834,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 92,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L37",
  "num": 37,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đỉnh Núi Phân Số",
  "goal": "Phá sạch 18 khối phân số (1/1, 1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Tập trung phá hai chân tháp ở hai bên để mở đường vào tầng lõi 8/8!",
  "skillTag": "G09_S4_L37_D1_2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 1, 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Đội hình kim tự tháp 4 tầng trên sân kết hợp cổng dịch chuyển và 2 đệm nảy",
  "winRule": "Phá sạch cả 18 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1937,
  "signature": "G09_SIG_37_B18_D1_2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 234,
   "ballR": 16,
   "ballSpeed": 955,
   "launchDeg": 20,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 440,
     "y": 304,
     "w": 400,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 250,
     "y": 356,
     "r": 22
    },
    {
     "type": "bumper",
     "x": 1030,
     "y": 356,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 640,
     "y": 416,
     "r": 27,
     "pairId": "A",
     "outAngleDeg": 22,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 640,
     "y": 248,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -22,
     "color": "#53f3ff"
    }
   ],
   "blocks": [
    {
     "x": 374,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 520,
     "y": 116,
     "h": 6,
     "n": 6,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 666,
     "y": 116,
     "h": 6,
     "n": 6,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 812,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 238,
     "y": 172,
     "h": 6,
     "n": 6,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 380,
     "y": 172,
     "h": 5,
     "n": 5,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 522,
     "y": 172,
     "h": 4,
     "n": 4,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 664,
     "y": 172,
     "h": 4,
     "n": 4,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 806,
     "y": 172,
     "h": 5,
     "n": 5,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 948,
     "y": 172,
     "h": 6,
     "n": 6,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 227,
     "y": 228,
     "h": 3,
     "n": 3,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 471,
     "y": 228,
     "h": 4,
     "n": 4,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 715,
     "y": 228,
     "h": 4,
     "n": 4,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 959,
     "y": 228,
     "h": 3,
     "n": 3,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 344,
     "y": 346,
     "h": 1,
     "n": 1,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 510,
     "y": 346,
     "h": 2,
     "n": 2,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 676,
     "y": 346,
     "h": 2,
     "n": 2,
     "bw": 94,
     "bh": 42
    },
    {
     "x": 842,
     "y": 346,
     "h": 1,
     "n": 1,
     "bw": 94,
     "bh": 42
    }
   ]
  }
 },
 {
  "code": "G09_L38",
  "num": 38,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cụm Sao Ba Nhánh",
  "goal": "Phá sạch 15 khối phân số (1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Xoay cổng C và nghiêng thanh đỡ để đưa bóng nảy vào từng khoang sao!",
  "skillTag": "G09_S4_L38_D2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Ba cụm sao trái – giữa – phải ngăn bởi hai tường dọc ngắn và cổng xoay giữa",
  "winRule": "Phá sạch cả 15 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1938,
  "signature": "G09_SIG_38_B15_D2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 232,
   "ballR": 16,
   "ballSpeed": 955,
   "launchDeg": -24,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 370,
     "y": 200,
     "w": 22,
     "h": 120
    },
    {
     "type": "wall",
     "x": 888,
     "y": 200,
     "w": 22,
     "h": 120
    },
    {
     "type": "wall",
     "x": 460,
     "y": 308,
     "w": 360,
     "h": 22
    }
   ],
   "gates": [
    {
     "type": "redirect",
     "x": 640,
     "y": 394,
     "r": 27,
     "angleDeg": 35,
     "rotatable": true,
     "angles": [
      -50,
      -35,
      0,
      35,
      50
     ]
    },
    {
     "type": "portal",
     "x": 240,
     "y": 388,
     "r": 26,
     "pairId": "A",
     "outAngleDeg": -20,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 640,
     "y": 256,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": 20,
     "color": "#53f3ff"
    }
   ],
   "blocks": [
    {
     "x": 135,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 245,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 190,
     "y": 180,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 190,
     "y": 240,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 465,
     "y": 120,
     "h": 5,
     "n": 5,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 594,
     "y": 120,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 723,
     "y": 120,
     "h": 5,
     "n": 5,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 525,
     "y": 180,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 663,
     "y": 180,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 943,
     "y": 120,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 1053,
     "y": 120,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 998,
     "y": 180,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 998,
     "y": 240,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 470,
     "y": 344,
     "h": 2,
     "n": 2,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 718,
     "y": 344,
     "h": 2,
     "n": 2,
     "bw": 92,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L39",
  "num": 39,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Mạng Nhện Tám Phần",
  "goal": "Phá sạch 18 khối phân số (1/2, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Chạm cổng ↻ bên trái hoặc phải để điều chỉnh góc dọn sạch hai hàng trên!",
  "skillTag": "G09_S4_L39_D2_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Màn áp chót Chặng 4: nhiều khối 1/8, 1/6, 1/5 kết hợp 2 cổng xoay ở hai cánh",
  "winRule": "Phá sạch cả 18 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1939,
  "signature": "G09_SIG_39_B18_D2_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 232,
   "ballR": 16,
   "ballSpeed": 960,
   "launchDeg": 22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 350,
     "y": 294,
     "w": 580,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 640,
     "y": 374,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "redirect",
     "x": 240,
     "y": 364,
     "r": 26,
     "angleDeg": 36,
     "rotatable": true,
     "angles": [
      18,
      36,
      52,
      -24
     ]
    },
    {
     "type": "redirect",
     "x": 1040,
     "y": 364,
     "r": 26,
     "angleDeg": -36,
     "rotatable": true,
     "angles": [
      -52,
      -36,
      -18,
      24
     ]
    }
   ],
   "blocks": [
    {
     "x": 153,
     "y": 118,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 279,
     "y": 118,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 405,
     "y": 118,
     "h": 5,
     "n": 5,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 531,
     "y": 118,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 657,
     "y": 118,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 783,
     "y": 118,
     "h": 5,
     "n": 5,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 909,
     "y": 118,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 1035,
     "y": 118,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 224,
     "y": 178,
     "h": 4,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 372,
     "y": 178,
     "h": 4,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 520,
     "y": 178,
     "h": 3,
     "n": 5,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 668,
     "y": 178,
     "h": 3,
     "n": 5,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 816,
     "y": 178,
     "h": 4,
     "n": 6,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 964,
     "y": 178,
     "h": 4,
     "n": 8,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 333,
     "y": 336,
     "h": 2,
     "n": 2,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 507,
     "y": 336,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 681,
     "y": 336,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 855,
     "y": 336,
     "h": 2,
     "n": 2,
     "bw": 92,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L40",
  "num": 40,
  "stage": 4,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đại Vòm Ngân Hà",
  "goal": "Phá sạch 18 khối phân số (1/1, 1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Gom mảnh cùng mẫu 1/6 hoặc 1/8 để phóng tia nổ lan dọn nhanh vòm trên!",
  "skillTag": "G09_S4_L40_D1_2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 1, 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Tổng kết Chặng 4: kết hợp đầy đủ tường đôi, đệm tròn, 2 cổng dịch chuyển và cổng xoay",
  "winRule": "Phá sạch cả 18 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1940,
  "signature": "G09_SIG_40_B18_D1_2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 232,
   "ballR": 16,
   "ballSpeed": 960,
   "launchDeg": -22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 200,
     "y": 296,
     "w": 280,
     "h": 22
    },
    {
     "type": "wall",
     "x": 800,
     "y": 296,
     "w": 280,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 640,
     "y": 296,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 340,
     "y": 402,
     "r": 27,
     "pairId": "A",
     "outAngleDeg": 22,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 340,
     "y": 244,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -24,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 940,
     "y": 402,
     "r": 27,
     "pairId": "B",
     "outAngleDeg": -22,
     "color": "#ff96e6"
    },
    {
     "type": "portal",
     "x": 940,
     "y": 244,
     "r": 24,
     "pairId": "B",
     "outAngleDeg": 24,
     "color": "#ff96e6"
    },
    {
     "type": "redirect",
     "x": 640,
     "y": 406,
     "r": 27,
     "angleDeg": 28,
     "rotatable": true,
     "angles": [
      -46,
      -28,
      0,
      28,
      46
     ]
    }
   ],
   "blocks": [
    {
     "x": 154,
     "y": 118,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 280,
     "y": 118,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 406,
     "y": 118,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 532,
     "y": 118,
     "h": 1,
     "n": 1,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 658,
     "y": 118,
     "h": 1,
     "n": 1,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 784,
     "y": 118,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 910,
     "y": 118,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 1036,
     "y": 118,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 225,
     "y": 178,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 373,
     "y": 178,
     "h": 5,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 521,
     "y": 178,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 669,
     "y": 178,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 817,
     "y": 178,
     "h": 5,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 965,
     "y": 178,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 367,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 519,
     "y": 338,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 671,
     "y": 338,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 823,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L41",
  "num": 41,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hải Trình Vượt Cổng",
  "goal": "Phá sạch 18 khối phân số (1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Mở đầu Chặng 5! Hãy tận dụng cổng A và chỉnh góc nghiêng để luồn qua 3 lớp tường!",
  "skillTag": "G09_S5_L41_D2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Mở đầu Chặng 5: 3 tường chắn phân tầng kết hợp cặp cổng A↔A và các khối 1/8",
  "winRule": "Phá sạch cả 18 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1941,
  "signature": "G09_SIG_41_B18_D2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 230,
   "ballR": 16,
   "ballSpeed": 960,
   "launchDeg": 24,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 400,
     "y": 288,
     "w": 480,
     "h": 22
    },
    {
     "type": "wall",
     "x": 70,
     "y": 316,
     "w": 160,
     "h": 20
    },
    {
     "type": "wall",
     "x": 1050,
     "y": 316,
     "w": 160,
     "h": 20
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 640,
     "y": 406,
     "r": 27,
     "pairId": "A",
     "outAngleDeg": -25,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 640,
     "y": 238,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": 25,
     "color": "#53f3ff"
    }
   ],
   "blocks": [
    {
     "x": 154,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 280,
     "y": 116,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 406,
     "y": 116,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 532,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 658,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 784,
     "y": 116,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 910,
     "y": 116,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 1036,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 230,
     "y": 176,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 376,
     "y": 176,
     "h": 6,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 522,
     "y": 176,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 668,
     "y": 176,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 814,
     "y": 176,
     "h": 6,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 960,
     "y": 176,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 364,
     "y": 334,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 518,
     "y": 334,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 672,
     "y": 334,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 826,
     "y": 334,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L42",
  "num": 42,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Thiên Hà Hai Tầng",
  "goal": "Phá sạch 22 khối phân số (1/1, 1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Chỉnh hai cổng ↻ chiếu chéo lên tầng cao để kích hoạt combo phá liên hoàn!",
  "skillTag": "G09_S5_L42_D1_2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 1, 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Hai hàng khối kẹp giữa và trên tầng tường chắn cùng 2 cổng xoay ↻ đối xứng",
  "winRule": "Phá sạch cả 22 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1942,
  "signature": "G09_SIG_42_B22_D1_2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 230,
   "ballR": 16,
   "ballSpeed": 965,
   "launchDeg": -22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 340,
     "y": 292,
     "w": 600,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 640,
     "y": 382,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "redirect",
     "x": 220,
     "y": 356,
     "r": 26,
     "angleDeg": 34,
     "rotatable": true,
     "angles": [
      18,
      34,
      50,
      -24
     ]
    },
    {
     "type": "redirect",
     "x": 1060,
     "y": 356,
     "r": 26,
     "angleDeg": -34,
     "rotatable": true,
     "angles": [
      -50,
      -34,
      -18,
      24
     ]
    }
   ],
   "blocks": [
    {
     "x": 154,
     "y": 116,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 280,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 406,
     "y": 116,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 532,
     "y": 116,
     "h": 1,
     "n": 1,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 658,
     "y": 116,
     "h": 1,
     "n": 1,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 784,
     "y": 116,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 910,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 1036,
     "y": 116,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 230,
     "y": 176,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 376,
     "y": 176,
     "h": 4,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 522,
     "y": 176,
     "h": 3,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 668,
     "y": 176,
     "h": 3,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 814,
     "y": 176,
     "h": 4,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 960,
     "y": 176,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 337,
     "y": 234,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 509,
     "y": 234,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 681,
     "y": 234,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 853,
     "y": 234,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 337,
     "y": 336,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 509,
     "y": 336,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 681,
     "y": 336,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 853,
     "y": 336,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 42
    }
   ]
  }
 },
 {
  "code": "G09_L43",
  "num": 43,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Trạm Vũ Trụ Phần Sáu",
  "goal": "Phá sạch 16 khối phân số (1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Bóng vào cổng A hoặc B sẽ vọt thẳng lên khoang lõi 6/6 và 8/8!",
  "skillTag": "G09_S5_L43_D2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Tường dọc chia khoang kết hợp 2 cặp cổng dịch chuyển tạo vòng lặp dọn khối",
  "winRule": "Phá sạch cả 16 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1943,
  "signature": "G09_SIG_43_B16_D2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 230,
   "ballR": 16,
   "ballSpeed": 965,
   "launchDeg": 22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 400,
     "y": 120,
     "w": 22,
     "h": 170
    },
    {
     "type": "wall",
     "x": 858,
     "y": 120,
     "w": 22,
     "h": 170
    },
    {
     "type": "wall",
     "x": 400,
     "y": 290,
     "w": 480,
     "h": 22
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 250,
     "y": 374,
     "r": 27,
     "pairId": "A",
     "outAngleDeg": 20,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 540,
     "y": 252,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -22,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 1030,
     "y": 374,
     "r": 27,
     "pairId": "B",
     "outAngleDeg": -20,
     "color": "#ff96e6"
    },
    {
     "type": "portal",
     "x": 740,
     "y": 252,
     "r": 24,
     "pairId": "B",
     "outAngleDeg": 22,
     "color": "#ff96e6"
    }
   ],
   "blocks": [
    {
     "x": 150,
     "y": 116,
     "h": 5,
     "n": 5,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 266,
     "y": 116,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 150,
     "y": 174,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 266,
     "y": 174,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 455,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 594,
     "y": 116,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 733,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 525,
     "y": 172,
     "h": 6,
     "n": 8,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 663,
     "y": 172,
     "h": 6,
     "n": 8,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 922,
     "y": 116,
     "h": 6,
     "n": 6,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 1038,
     "y": 116,
     "h": 5,
     "n": 5,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 922,
     "y": 174,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 1038,
     "y": 174,
     "h": 4,
     "n": 4,
     "bw": 92,
     "bh": 42
    },
    {
     "x": 465,
     "y": 340,
     "h": 2,
     "n": 2,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 594,
     "y": 340,
     "h": 3,
     "n": 3,
     "bw": 92,
     "bh": 44
    },
    {
     "x": 723,
     "y": 340,
     "h": 2,
     "n": 2,
     "bw": 92,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L44",
  "num": 44,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cánh Quạt Phân Số",
  "goal": "Phá sạch 16 khối phân số (1/1, 1/2, 1/3, 1/4, 1/5, 1/8) trước khi hết 5 bóng",
  "hint": "Khối trên cao đủ cả 1/1, 1/2, 1/4, 1/8 • Giữ thanh đỡ linh hoạt đón bóng bật nhanh!",
  "skillTag": "G09_S5_L44_D1_2_3_4_5_8",
  "skillLabel": "Làm chủ phân số mẫu 1, 2, 3, 4, 5, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Ba đệm nảy xếp tam giác kết hợp cổng xoay trung tâm tốc độ cao",
  "winRule": "Phá sạch cả 16 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1944,
  "signature": "G09_SIG_44_B16_D1_2_3_4_5_8",
  "config": {
   "lives": 5,
   "paddleW": 228,
   "ballR": 16,
   "ballSpeed": 970,
   "launchDeg": -24,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 200,
     "y": 306,
     "w": 260,
     "h": 22
    },
    {
     "type": "wall",
     "x": 820,
     "y": 306,
     "w": 260,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 640,
     "y": 262,
     "r": 22
    },
    {
     "type": "bumper",
     "x": 355,
     "y": 382,
     "r": 22
    },
    {
     "type": "bumper",
     "x": 925,
     "y": 382,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "redirect",
     "x": 640,
     "y": 394,
     "r": 27,
     "angleDeg": -36,
     "rotatable": true,
     "angles": [
      -52,
      -36,
      0,
      36,
      52
     ]
    }
   ],
   "blocks": [
    {
     "x": 154,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 280,
     "y": 116,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 406,
     "y": 116,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 532,
     "y": 116,
     "h": 1,
     "n": 1,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 658,
     "y": 116,
     "h": 1,
     "n": 1,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 784,
     "y": 116,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 910,
     "y": 116,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 1036,
     "y": 116,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 230,
     "y": 176,
     "h": 6,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 376,
     "y": 176,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 522,
     "y": 176,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 668,
     "y": 176,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 814,
     "y": 176,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 960,
     "y": 176,
     "h": 6,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 480,
     "y": 344,
     "h": 4,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 710,
     "y": 344,
     "h": 4,
     "n": 8,
     "bw": 90,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L45",
  "num": 45,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Khúc Xạ Hai Đường",
  "goal": "Phá sạch 18 khối phân số (1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Kết hợp phím C xoay cổng và thả bóng lệch góc để dọn sạch 18 khối!",
  "skillTag": "G09_S5_L45_D2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Hai tường ngang lệch tầng kèm 2 cổng dịch chuyển và 1 cổng xoay bổ trợ",
  "winRule": "Phá sạch cả 18 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1945,
  "signature": "G09_SIG_45_B18_D2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 228,
   "ballR": 16,
   "ballSpeed": 970,
   "launchDeg": 24,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 160,
     "y": 320,
     "w": 280,
     "h": 22
    },
    {
     "type": "wall",
     "x": 840,
     "y": 280,
     "w": 280,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 520,
     "y": 256,
     "r": 20
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 300,
     "y": 398,
     "r": 26,
     "pairId": "A",
     "outAngleDeg": 24,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 740,
     "y": 248,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -26,
     "color": "#53f3ff"
    },
    {
     "type": "redirect",
     "x": 960,
     "y": 398,
     "r": 26,
     "angleDeg": -34,
     "rotatable": true,
     "angles": [
      -50,
      -34,
      0,
      34,
      50
     ]
    }
   ],
   "blocks": [
    {
     "x": 154,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 280,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 406,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 532,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 658,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 784,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 910,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 1036,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 230,
     "y": 170,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 376,
     "y": 170,
     "h": 5,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 522,
     "y": 170,
     "h": 3,
     "n": 5,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 668,
     "y": 170,
     "h": 3,
     "n": 5,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 814,
     "y": 170,
     "h": 5,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 960,
     "y": 170,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 520,
     "y": 332,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 650,
     "y": 332,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 850,
     "y": 328,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 990,
     "y": 328,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L46",
  "num": 46,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Cổng Đôi Bão Sao",
  "goal": "Phá sạch 20 khối phân số (1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Ưu tiên hứng mảnh 1/5, 1/6, 1/8 để kích hoạt tia phá lan dọn hàng loạt!",
  "skillTag": "G09_S5_L46_D2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Mật độ 20 khối trải 3 tầng với cả hai cặp cổng dịch chuyển A↔A, B↔B",
  "winRule": "Phá sạch cả 20 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1946,
  "signature": "G09_SIG_46_B20_D2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 228,
   "ballR": 16,
   "ballSpeed": 970,
   "launchDeg": -24,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 380,
     "y": 294,
     "w": 520,
     "h": 22
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 240,
     "y": 392,
     "r": 27,
     "pairId": "A",
     "outAngleDeg": 22,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 520,
     "y": 242,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -22,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 1040,
     "y": 392,
     "r": 27,
     "pairId": "B",
     "outAngleDeg": -22,
     "color": "#ff96e6"
    },
    {
     "type": "portal",
     "x": 760,
     "y": 242,
     "r": 24,
     "pairId": "B",
     "outAngleDeg": 22,
     "color": "#ff96e6"
    }
   ],
   "blocks": [
    {
     "x": 154,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 280,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 406,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 532,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 658,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 784,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 910,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 1036,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 154,
     "y": 170,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 280,
     "y": 170,
     "h": 3,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 406,
     "y": 170,
     "h": 3,
     "n": 5,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 532,
     "y": 170,
     "h": 4,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 658,
     "y": 170,
     "h": 4,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 784,
     "y": 170,
     "h": 3,
     "n": 5,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 910,
     "y": 170,
     "h": 3,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 1036,
     "y": 170,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 358,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 516,
     "y": 338,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 674,
     "y": 338,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 832,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 42
    }
   ]
  }
 },
 {
  "code": "G09_L47",
  "num": 47,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Hành Lang Lăng Kính",
  "goal": "Phá sạch 18 khối phân số (1/1, 1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Bóng chạm hai đệm giữa bật cực nhanh! Xoay cổng hai bên để dọn hai cánh trên!",
  "skillTag": "G09_S5_L47_D1_2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 1, 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Hai đệm nảy cạnh nhau ở giữa kết hợp hai tường cánh và hai cổng xoay",
  "winRule": "Phá sạch cả 18 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1947,
  "signature": "G09_SIG_47_B18_D1_2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 226,
   "ballR": 16,
   "ballSpeed": 975,
   "launchDeg": 22,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 140,
     "y": 298,
     "w": 260,
     "h": 22
    },
    {
     "type": "wall",
     "x": 880,
     "y": 298,
     "w": 260,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 555,
     "y": 320,
     "r": 22
    },
    {
     "type": "bumper",
     "x": 725,
     "y": 320,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "redirect",
     "x": 270,
     "y": 394,
     "r": 26,
     "angleDeg": -24,
     "rotatable": true,
     "angles": [
      -42,
      -24,
      0,
      24,
      42
     ]
    },
    {
     "type": "redirect",
     "x": 1010,
     "y": 394,
     "r": 26,
     "angleDeg": 24,
     "rotatable": true,
     "angles": [
      -42,
      -24,
      0,
      24,
      42
     ]
    }
   ],
   "blocks": [
    {
     "x": 154,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 280,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 406,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 532,
     "y": 114,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 658,
     "y": 114,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 784,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 910,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 1036,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 230,
     "y": 174,
     "h": 6,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 376,
     "y": 174,
     "h": 5,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 522,
     "y": 174,
     "h": 1,
     "n": 1,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 668,
     "y": 174,
     "h": 1,
     "n": 1,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 814,
     "y": 174,
     "h": 5,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 960,
     "y": 174,
     "h": 6,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 298,
     "y": 232,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 496,
     "y": 232,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 694,
     "y": 232,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 892,
     "y": 232,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L48",
  "num": 48,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đài Quan Sát Sáu Tám",
  "goal": "Phá sạch 16 khối phân số (1/3, 1/4, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Hầu hết khối đều cần 6 đến 8 nhịp! Tận dụng mảnh 1/6 và 1/8 để nổ lan liên tiếp!",
  "skillTag": "G09_S5_L48_D3_4_6_8",
  "skillLabel": "Làm chủ phân số mẫu 3, 4, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Độ khó cao tập trung vào mẫu số 1/6 và 1/8 xen kẽ 1/3 và 1/4",
  "winRule": "Phá sạch cả 16 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1948,
  "signature": "G09_SIG_48_B16_D3_4_6_8",
  "config": {
   "lives": 5,
   "paddleW": 226,
   "ballR": 16,
   "ballSpeed": 975,
   "launchDeg": -24,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 380,
     "y": 294,
     "w": 520,
     "h": 22
    },
    {
     "type": "bumper",
     "x": 250,
     "y": 358,
     "r": 22
    },
    {
     "type": "bumper",
     "x": 1030,
     "y": 358,
     "r": 22
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 640,
     "y": 412,
     "r": 27,
     "pairId": "A",
     "outAngleDeg": 25,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 640,
     "y": 242,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -25,
     "color": "#53f3ff"
    },
    {
     "type": "redirect",
     "x": 425,
     "y": 392,
     "r": 25,
     "angleDeg": 32,
     "rotatable": true,
     "angles": [
      -48,
      -32,
      0,
      32,
      48
     ]
    }
   ],
   "blocks": [
    {
     "x": 154,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 280,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 406,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 532,
     "y": 114,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 658,
     "y": 114,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 784,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 910,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 1036,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 230,
     "y": 174,
     "h": 5,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 376,
     "y": 174,
     "h": 6,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 522,
     "y": 174,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 668,
     "y": 174,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 814,
     "y": 174,
     "h": 6,
     "n": 8,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 960,
     "y": 174,
     "h": 5,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 495,
     "y": 336,
     "h": 3,
     "n": 6,
     "bw": 90,
     "bh": 44
    },
    {
     "x": 695,
     "y": 336,
     "h": 4,
     "n": 8,
     "bw": 90,
     "bh": 44
    }
   ]
  }
 },
 {
  "code": "G09_L49",
  "num": 49,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Bão Tố Phân Số Kép",
  "goal": "Phá sạch 18 khối phân số (1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Theo dõi đường nối nét đứt của Cổng A và B để đánh nhanh vào khoang khóa!",
  "skillTag": "G09_S5_L49_D2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Màn áp chót Đảo 9: 3 tường chắn, 2 cặp cổng dịch chuyển và 1 cổng xoay ở tốc độ 980",
  "winRule": "Phá sạch cả 18 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1949,
  "signature": "G09_SIG_49_B18_D2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 226,
   "ballR": 16,
   "ballSpeed": 980,
   "launchDeg": 24,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 420,
     "y": 288,
     "w": 440,
     "h": 22
    },
    {
     "type": "wall",
     "x": 60,
     "y": 312,
     "w": 140,
     "h": 20
    },
    {
     "type": "wall",
     "x": 1080,
     "y": 312,
     "w": 140,
     "h": 20
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 260,
     "y": 386,
     "r": 27,
     "pairId": "A",
     "outAngleDeg": 24,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 540,
     "y": 250,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -24,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 1020,
     "y": 386,
     "r": 27,
     "pairId": "B",
     "outAngleDeg": -24,
     "color": "#ff96e6"
    },
    {
     "type": "portal",
     "x": 740,
     "y": 250,
     "r": 24,
     "pairId": "B",
     "outAngleDeg": 24,
     "color": "#ff96e6"
    },
    {
     "type": "redirect",
     "x": 640,
     "y": 406,
     "r": 27,
     "angleDeg": -30,
     "rotatable": true,
     "angles": [
      -46,
      -30,
      0,
      30,
      46
     ]
    }
   ],
   "blocks": [
    {
     "x": 154,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 280,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 406,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 532,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 658,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 784,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 910,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 1036,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 230,
     "y": 170,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 376,
     "y": 170,
     "h": 5,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 522,
     "y": 170,
     "h": 3,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 668,
     "y": 170,
     "h": 3,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 814,
     "y": 170,
     "h": 5,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 960,
     "y": 170,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 361,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 517,
     "y": 338,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 673,
     "y": 338,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 829,
     "y": 338,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 42
    }
   ]
  }
 },
 {
  "code": "G09_L50",
  "num": 50,
  "stage": 5,
  "isSafeIntro": false,
  "origin": "new",
  "title": "Đại Đế Chế Phân Số",
  "goal": "Phá sạch 16 khối phân số (1/1, 1/2, 1/3, 1/4, 1/5, 1/6, 1/8) trước khi hết 5 bóng",
  "hint": "Tổng lực toàn bộ 7 mẫu số! Ghép đơn vị, xoay cổng C và dịch chuyển qua hai cổng!",
  "skillTag": "G09_S5_L50_D1_2_3_4_5_6_8",
  "skillLabel": "Làm chủ phân số mẫu 1, 2, 3, 4, 5, 6, 8 kết hợp góc nghiêng và cổng định hướng",
  "novelty": "Màn kết Đảo 9: quy tụ đủ 7 mẫu số (1, 2, 3, 4, 5, 6, 8) cùng 3 tường, 2 đệm và hệ cổng kép",
  "winRule": "Phá sạch cả 16 khối phân số trước khi hết 5 bóng",
  "bonusRule": "Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng",
  "seed": 1950,
  "signature": "G09_SIG_50_B16_D1_2_3_4_5_6_8",
  "config": {
   "lives": 5,
   "paddleW": 228,
   "ballR": 16,
   "ballSpeed": 980,
   "launchDeg": -24,
   "enableTilt": true,
   "enableCombine": true,
   "obstacles": [
    {
     "type": "wall",
     "x": 420,
     "y": 290,
     "w": 440,
     "h": 22
    },
    {
     "type": "wall",
     "x": 120,
     "y": 306,
     "w": 170,
     "h": 20
    },
    {
     "type": "wall",
     "x": 990,
     "y": 306,
     "w": 170,
     "h": 20
    },
    {
     "type": "bumper",
     "x": 345,
     "y": 368,
     "r": 21
    },
    {
     "type": "bumper",
     "x": 935,
     "y": 368,
     "r": 21
    }
   ],
   "gates": [
    {
     "type": "portal",
     "x": 205,
     "y": 396,
     "r": 26,
     "pairId": "A",
     "outAngleDeg": 22,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 540,
     "y": 240,
     "r": 24,
     "pairId": "A",
     "outAngleDeg": -22,
     "color": "#53f3ff"
    },
    {
     "type": "portal",
     "x": 1075,
     "y": 396,
     "r": 26,
     "pairId": "B",
     "outAngleDeg": -22,
     "color": "#ff96e6"
    },
    {
     "type": "portal",
     "x": 740,
     "y": 240,
     "r": 24,
     "pairId": "B",
     "outAngleDeg": 22,
     "color": "#ff96e6"
    },
    {
     "type": "redirect",
     "x": 640,
     "y": 406,
     "r": 27,
     "angleDeg": 32,
     "rotatable": true,
     "angles": [
      -48,
      -32,
      0,
      32,
      48
     ]
    }
   ],
   "blocks": [
    {
     "x": 154,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 280,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 406,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 532,
     "y": 114,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 658,
     "y": 114,
     "h": 4,
     "n": 4,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 784,
     "y": 114,
     "h": 5,
     "n": 5,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 910,
     "y": 114,
     "h": 6,
     "n": 6,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 1036,
     "y": 114,
     "h": 8,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 230,
     "y": 170,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 376,
     "y": 170,
     "h": 5,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 522,
     "y": 170,
     "h": 1,
     "n": 1,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 668,
     "y": 170,
     "h": 1,
     "n": 1,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 814,
     "y": 170,
     "h": 5,
     "n": 8,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 960,
     "y": 170,
     "h": 3,
     "n": 3,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 470,
     "y": 336,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 42
    },
    {
     "x": 720,
     "y": 336,
     "h": 2,
     "n": 2,
     "bw": 90,
     "bh": 42
    }
   ]
  }
 }
];

 mergeAndSort('LEVELS_08', EXTRA_08_PACK50, 8);
 mergeAndSort('LEVELS_09', EXTRA_09_PACK50, 9);

 const w = typeof window !== 'undefined' ? window : globalThis;
 w.EXTRA_CATALOG_TITLES = w.EXTRA_CATALOG_TITLES || {};
 w.EXTRA_CATALOG_TITLES[8] = Object.assign({}, w.EXTRA_CATALOG_TITLES[8] || {}, {
 "1": "Sàn gỗ 6×4",
 "2": "Hành lang 5×4",
 "3": "Hai góc khuyết",
 "4": "Bậc thềm gỗ 18",
 "5": "Hai cột hành lang",
 "6": "Làm quen xoay 90°",
 "7": "Hai góc đáy khuyết",
 "8": "Sân khuyết bốn góc",
 "9": "Vòng quanh cột tâm",
 "10": "Quanh hai cột đá",
 "11": "Cổng vòm đối xứng",
 "12": "Đối xứng ngang",
 "13": "Hai khối đánh lừa",
 "14": "Chữ thập đảo ngọc",
 "15": "Sân chéo bốn hướng",
 "16": "Mở rộng sàn 7×4",
 "17": "Sân mái vòm 7×5",
 "18": "Hành lang dài 8×4",
 "19": "Bốn cột đối xứng",
 "20": "Đại sảnh 3 cột đá",
 "21": "Sân Chữ U Mở Rộng",
 "22": "Cầu Đá Ngũ Giác",
 "23": "Vườn Hoa Bốn Cánh",
 "24": "Khe Nắng Ngang Đôi",
 "25": "Sàn Thoi Bảy Cột",
 "26": "Hành Lang Đảo Đá",
 "27": "Bậc Thềm Tam Cấp",
 "28": "Đồi Gió Đối Xứng",
 "29": "Lâu Đài Hai Tháp",
 "30": "Sảnh Ngọc Chặng Ba",
 "31": "Cửa Khẩu Tám Nhịp",
 "32": "Con Đường Hình Chữ S",
 "33": "Quảng Trường Bốn Góc",
 "34": "Hành Lang Ngược Gió",
 "35": "Mái Đình Năm Cột",
 "36": "Đại Lộ Đá Xanh",
 "37": "Vườn Treo Tám Năm",
 "38": "Cầu Vồng Đá Cuội",
 "39": "Khe Núi Lệch Nhịp",
 "40": "Cung Điện Chặng Bốn",
 "41": "Cửa Biển Tám Năm",
 "42": "Bến Đá Hai Tầng",
 "43": "Đường Hầm Chữ Z",
 "44": "Thành Cổ Bốn Cửa",
 "45": "Vịnh San Hô Khuyết",
 "46": "Đỉnh Tháp Đôi Gió",
 "47": "Mê Cung Năm Đảo",
 "48": "Sảnh Lớn Gương Soi",
 "49": "Hành Lang Kim Cương",
 "50": "Đại Sảnh Hoàng Kim"
});
 w.EXTRA_CATALOG_TITLES[9] = Object.assign({}, w.EXTRA_CATALOG_TITLES[9] || {}, {
 "1": "Vườn sao phân số",
 "2": "Tháp sao phần tư",
 "3": "Hai cột ngân hà",
 "4": "Cánh Sao Đệm Nảy",
 "5": "Vòng cung đệm nảy",
 "6": "Khay ghép đơn vị",
 "7": "Nhịp Ghép Hai Cánh",
 "8": "Khiên V phân số",
 "9": "Ba Nhịp Phân Số",
 "10": "Ghép mảnh vượt rào",
 "11": "Cổng dịch chuyển",
 "12": "Song Cổng Đổi Chiều",
 "13": "Cổng Xoay Bốn Hướng",
 "14": "Mạng Nhện Phần Năm",
 "15": "Cổng xoay phân số",
 "16": "Vòm Đôi Dịch Chuyển",
 "17": "Quỹ Đạo Tam Giác",
 "18": "Pháo Đài Sao Đêm",
 "19": "Vành Đai Sao Chổi",
 "20": "Đại ngân hà 5/5",
 "21": "Cánh Cửa Phần Sáu",
 "22": "Đảo Ngược Tỷ Lệ",
 "23": "Cầu Nối Lục Giác",
 "24": "Mạch Nước Phần Tám",
 "25": "Hành Lang Năm Sáu",
 "26": "Song Đệm Tam Sắc",
 "27": "Tháp Đôi Phần Tám",
 "28": "Cổng Xoay Đôi Ngược",
 "29": "Vòm Sao Đủ Mẫu",
 "30": "Bến Đỗ Phần Tám",
 "31": "Song Cổng Bạch Ngân",
 "32": "Tam Giác Phần Sáu",
 "33": "Vành Đai Tám Mảnh",
 "34": "Cánh Chim Bốn Nhịp",
 "35": "Cổng Chéo Sao Hỏa",
 "36": "Lâu Đài Khiên Kép",
 "37": "Đỉnh Núi Phân Số",
 "38": "Cụm Sao Ba Nhánh",
 "39": "Mạng Nhện Tám Phần",
 "40": "Đại Vòm Ngân Hà",
 "41": "Hải Trình Vượt Cổng",
 "42": "Thiên Hà Hai Tầng",
 "43": "Trạm Vũ Trụ Phần Sáu",
 "44": "Cánh Quạt Phân Số",
 "45": "Khúc Xạ Hai Đường",
 "46": "Cổng Đôi Bão Sao",
 "47": "Hành Lang Lăng Kính",
 "48": "Đài Quan Sát Sáu Tám",
 "49": "Bão Tố Phân Số Kép",
 "50": "Đại Đế Chế Phân Số"
});
})();
