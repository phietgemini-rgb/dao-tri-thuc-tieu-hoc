# Đảo Tri Thức Tiểu Học (Lớp 1 – 5 & Kỹ Năng Sống)

Ứng dụng học tập tương tác **Vừa học vừa chơi** dành cho học sinh Tiểu học từ **Lớp 1 đến Lớp 5**, biên soạn theo **Chương trình Giáo dục phổ thông 2018 (Thông tư 32/2018/TT-BGDĐT)** kết hợp **Khung năng lực số & Kỹ năng công dân số Tiểu học (Thông tư 02/2025/TT-BGDĐT, Công văn 3899/BGDĐT-GDTH)**.

## Tính năng nổi bật

- **Đầy đủ 5 khối lớp (Lớp 1 – 5) theo chuẩn Bộ GD&ĐT:**
  - **Lớp 1 & Lớp 2:** Toán, Tiếng Việt, Tự nhiên & Xã hội, Đạo đức, Nghệ thuật (Âm nhạc & Mĩ thuật), Giáo dục thể chất, Hoạt động trải nghiệm *(bắt buộc)* + Tiếng Anh làm quen *(tự chọn)*.
  - **Lớp 3:** Bổ sung bắt buộc **Tiếng Anh** và **Tin học & Công nghệ**.
  - **Lớp 4 & Lớp 5:** Phân tách đầy đủ **Khoa học** và **Lịch sử & Địa lí** cùng toàn bộ các môn bắt buộc.
- **Học viện Kỹ năng sống (6 chuyên đề × 5 cấp lớp):** An toàn giao thông, Phòng tránh nguy hiểm, Sức khỏe & Tự phục vụ, Cảm xúc & Ứng xử, Bảo vệ môi trường, Công dân số an toàn.
- **Đồ họa 2.5D kết hợp Vector SVG hoạt hình:** Bộ 7 linh vật 2.5D và Bản đồ Quần đảo kết hợp hình minh họa vector trực quan (đồng hồ kim, phân số, hình học, bản đồ Việt Nam, nốt nhạc, bảng màu) + giọng đọc tiếng Việt / tiếng Anh tích hợp.
- **6 dạng mini-game tương tác:** Trắc nghiệm hình ảnh, Ghép đôi thông minh, Ghép từ / Ghép câu, Phân loại vào giỏ, Truyện tranh tình huống rẽ nhánh, Tính nhẩm nhanh.
- **Hệ thống lộ trình & Góc Phụ huynh:** Mở khóa chặng theo tiến độ, Vườn Thú Cưng 4 cấp tiến hóa, 22+ Huy hiệu, bài kiểm tra gợi ý xếp lớp, biểu đồ năng lực theo môn, nhắc nghỉ mắt sau 20 phút, và sao lưu/khôi phục tiến độ 1 chạm.

## Xuất bản nhanh lên GitHub Pages

1. Tạo một kho (Repository) trống trên GitHub (ví dụ `dao-tri-thuc-tieu-hoc`).
2. Chạy lệnh:
   ```powershell
   .\publish_github.ps1 "https://github.com/<ten-tai-khoan>/dao-tri-thuc-tieu-hoc.git"
   ```
3. Trên GitHub, vào **Settings → Pages → Source**, chọn **GitHub Actions** (đã có sẵn cấu hình `.github/workflows/deploy-pages.yml`). Sau khoảng 1 phút, ứng dụng sẵn sàng tại:
   `https://<ten-tai-khoan>.github.io/dao-tri-thuc-tieu-hoc/`

## Giọng đọc và thẻ tương tác

Giọng nam tiếng Việt được tổng hợp tại máy bằng [Piper Điềm Đạm](https://huggingface.co/vnhellboy/vietnamese-piper-voices). Các đoạn nữ bổ sung dùng [VAIS 1000](https://huggingface.co/rhasspy/piper-voices/tree/main/vi/vi_VN/vais1000/medium), dựa trên [kho tiếng Việt VAIS 1000](https://ieee-dataport.org/documents/vais-1000-vietnamese-speech-synthesis-corpus) theo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Các đoạn đọc mới được chuyển số, phép tính và đơn vị thành lời, cân âm lượng và nén MP3. Ứng dụng chỉ phát tệp có sẵn và không cần gửi câu hỏi hoặc thông tin học sinh tới dịch vụ tạo giọng.

Trong Góc phụ huynh, chọn phân vai tự động, giọng nữ hoặc giọng nam và dùng hai nút nghe thử. Trong bài ghép âm, chạm vào thẻ để nghe âm hoặc tiếng. Trong bài màu sắc, chạm hũ màu để nghe tên. Khi tắt âm thanh, các thẻ sẽ im lặng. Nút loa cho phép chủ động nghe lại lời đọc.

Bảng giọng đọc giữ nguyên mã nhận diện câu hỏi. Giá trị 1 dùng tệp trùng mã. Giá trị chuỗi chỉ tệp đọc thay thế, chẳng hạn phần đọc thêm phép tính. Mục cues liên kết nhãn thẻ với âm đọc ngắn. Các tệp gốc được giữ lại.
