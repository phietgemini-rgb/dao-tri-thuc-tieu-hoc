# Danh Sách Nguồn & Quyền Sử Dụng Âm Thanh — Đảo Tri Thức Tiểu Học

## 1. Bản quyền & Nguồn gốc
- **Nhạc nền (BGM), Âm thanh môi trường (Ambient), 8 mẫu Concert Grand Piano, 12 bản Nhạc đệm sân khấu và 83 Hiệu ứng (SFX)**: Được sáng tác nguyên bản bằng kỹ thuật tổng hợp nhạc cụ mô phỏng vật lý đa lớp (`numpy` + `scipy` + `ffmpeg`, xử lý 44.1 kHz stereo, hậu kỳ chuẩn hóa loudness êm tai trẻ em 6–11 tuổi) dành riêng cho dự án **Đảo Tri Thức Tiểu Học** (`CC0 1.0 Public Domain / Toàn quyền sử dụng không giới hạn bản quyền trong dự án`).
- **Giọng đọc AI tiếng Anh (`assets/audio/en/A..Z` và 7 từ vựng `BEE, CAT, FLOWER, RAIN, ROCKET, STAR, SUN`)**: Trích xuất & chuẩn hóa trực tiếp từ bộ giọng AI tiếng Anh đã được phê duyệt sẵn trong `10-dao/index.html` làm bản MP3 dự phòng khi trình duyệt hạn chế Web Audio.
- **Giọng đọc hướng dẫn tiếng Việt (`assets/guide/*.mp3`, `assets/voices/**`)**: Giữ nguyên tài nguyên AI đã được duyệt của dự án.

## 2. Thống kê tổng quan (`assets/audio/`: 148 tệp, 19.01 MB)
- Nhạc nền riêng biệt (BGM): **9** bản (~71–78 giây, lặp liền mạch) + **12** bản nhạc đệm đồng bộ từng bài cho Sân khấu gấu hồng (6 tốc độ chuẩn + 6 tốc độ chậm).
- Âm thanh môi trường (Ambient): **3** bản (Vịnh biển, Nông trại, Suối rừng).
- Nhạc cụ mẫu Concert Grand Piano 8 nốt (`C4–C5`): **8** tệp.
- Giọng AI tiếng Anh dự phòng (A–Z + 7 từ): **33** tệp.
- Hiệu ứng âm thanh (SFX): **83** tệp (gồm 4 SFX chung + 79 SFX chuyên biệt cho 10 game).

## 3. Chi tiết Nhạc nền & Nhạc đệm
| Tệp | Thời lượng | Mức âm TB | Đỉnh | Dung lượng |
| :--- | ---: | ---: | ---: | ---: |
| `assets/audio/bgm/bgm_01_vinh_rai_ca.mp3` | 71.11s | -20.5 dB | -5.7 dB | 1112.3 KB |
| `assets/audio/bgm/bgm_02_vuon_ca_rot.mp3` | 73.85s | -20.5 dB | -5.7 dB | 1154.7 KB |
| `assets/audio/bgm/bgm_03_xuong_bong_bay.mp3` | 74.48s | -20.4 dB | -2.6 dB | 1164.9 KB |
| `assets/audio/bgm/bgm_04_robot_san_sao.mp3` | 73.22s | -20.9 dB | -4.8 dB | 1144.9 KB |
| `assets/audio/bgm/bgm_05_suoi_ve_vuon.mp3` | 78.14s | -19.1 dB | -1.9 dB | 1222.1 KB |
| `assets/audio/bgm/bgm_06_hat_giong_bay.mp3` | 75.00s | -20.6 dB | -7.7 dB | 1173.1 KB |
| `assets/audio/bgm/bgm_07_tho_nhay_may.mp3` | 78.26s | -22.0 dB | -3.0 dB | 1223.7 KB |
| `assets/audio/bgm/bgm_09_tho_lat_san.mp3` | 72.45s | -20.4 dB | -2.7 dB | 1133.1 KB |
| `assets/audio/bgm/bgm_10_ngan_ha_phan_so.mp3` | 75.79s | -19.1 dB | -1.9 dB | 1185.3 KB |
| `assets/audio/ambient/amb_01_sea.mp3` | 24.00s | -28.8 dB | -12.9 dB | 376.0 KB |
| `assets/audio/ambient/amb_02_farm.mp3` | 24.00s | -28.6 dB | -14.2 dB | 376.0 KB |
| `assets/audio/ambient/amb_05_stream.mp3` | 24.00s | -28.2 dB | -13.0 dB | 376.0 KB |
| `assets/audio/stage/backing_0.mp3` | 33.22s | -20.9 dB | -3.0 dB | 520.0 KB |
| `assets/audio/stage/backing_0_slow.mp3` | 43.72s | -20.9 dB | -3.0 dB | 684.1 KB |
| `assets/audio/stage/backing_1.mp3` | 22.42s | -20.5 dB | -4.1 dB | 351.5 KB |
| `assets/audio/stage/backing_1_slow.mp3` | 29.14s | -20.5 dB | -3.3 dB | 456.4 KB |
| `assets/audio/stage/backing_2.mp3` | 22.42s | -20.5 dB | -3.2 dB | 351.5 KB |
| `assets/audio/stage/backing_2_slow.mp3` | 29.14s | -20.5 dB | -2.6 dB | 456.4 KB |
| `assets/audio/stage/backing_3.mp3` | 22.81s | -20.6 dB | -3.2 dB | 357.6 KB |
| `assets/audio/stage/backing_3_slow.mp3` | 29.67s | -20.5 dB | -2.4 dB | 464.5 KB |
| `assets/audio/stage/backing_4.mp3` | 37.04s | -20.3 dB | -4.0 dB | 579.6 KB |
| `assets/audio/stage/backing_4_slow.mp3` | 48.87s | -20.3 dB | -3.4 dB | 764.5 KB |
| `assets/audio/stage/backing_5.mp3` | 33.92s | -20.5 dB | -3.8 dB | 531.1 KB |
| `assets/audio/stage/backing_5_slow.mp3` | 44.66s | -20.5 dB | -3.8 dB | 698.8 KB |

## 4. Phân bổ SFX theo trò chơi
- `sfx`: 83 hiệu ứng
