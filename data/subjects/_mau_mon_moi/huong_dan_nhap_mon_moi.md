# 🌸 HƯỚNG DẪN THÊM MÔN HỌC MỚI VÀO HỆ THỐNG

Hệ thống **Hello Kitty Quiz** đã được nâng cấp kiến trúc đa môn học (Multi-subject). Bạn có thể dễ dàng thêm bất kỳ môn học mới nào (ví dụ: *Dược lâm sàng, Hóa dược, Giải phẫu, Sinh lý, Tiếng Anh chuyên ngành, v.v.*) theo một trong hai cách dưới đây:

---

## CÁCH 1: THÊM BẰNG THƯ MỤC TRONG `data/subjects/` (Khuyên dùng)

1. Tạo một thư mục mới trong `data/subjects/`, ví dụ: `data/subjects/hoa-duoc/`.
2. Tạo file `meta.json` trong thư mục đó với nội dung:
   ```json
   {
     "code": "hoa-duoc",
     "name": "Hóa dược",
     "description": "Ngân hàng câu hỏi trắc nghiệm ôn thi Hóa dược",
     "icon": "🧪",
     "sort_order": 2
   }
   ```
3. Đặt file câu hỏi vào thư mục đó, đặt tên là `nganhangcauhoi.txt` (định dạng giống file của môn Dược lý).
   Nếu cần bổ sung câu hỏi chưa có trong file TXT, có thể thêm `questions.supplemental.json` cùng thư mục:
   ```json
   [
     {
       "chapter_name": "Chương 1: Tên chương",
       "content": "Nội dung câu hỏi",
       "options": ["Lựa chọn A", "Lựa chọn B", "Lựa chọn C", "Lựa chọn D"],
       "correct_label": "C",
       "question_type": "application",
       "explanation": "Giải thích đáp án"
     }
   ]
   ```
   `chapter_name` phải khớp tên chương được phân tích từ file TXT. Mỗi câu phải có đúng 4 lựa chọn và đáp án `A`, `B`, `C` hoặc `D`.
4. Chạy lệnh:
   ```bash
   cd backend
   npm run seed
   ```
   Hệ thống sẽ tự động quét tất cả các thư mục trong `data/subjects/` và nạp vào database!

---

## CÁCH 2: NẠP NHANH BẰNG DÒNG LỆNH (CLI)

Chạy trực tiếp từ thư mục `backend`:

```bash
# Nạp từ file .txt:
npm run import:subject -- --file "duong-dan/toi/file-cau-hoi.txt" --name "Hóa Dược" --code "hoa-duoc" --icon "🧪"

# Hoặc nạp từ file .json:
npm run import:subject -- --file "duong-dan/toi/file-cau-hoi.json" --name "Giải Phẫu" --code "giai-phau" --icon "🫀"
```

---

## CÁCH 3: NẠP TRỰC TIẾP QUA GIAO DIỆN WEB HOẶC API

Gửi request `POST /api/subjects/:code/import` kèm nội dung text hoặc file json. Giao diện website sẽ tự động cập nhật môn học mới ngay lập tức mà không cần khởi động lại server!

---

## 📝 ĐỊNH DẠNG FILE CÂU HỎI (.TXT)

File `.txt` hỗ trợ định dạng chuẩn quen thuộc:
```text
Nguồn tài liệu: [BUỔI 1] bài. Đại cương Hóa dược .pdf
Tổng số câu: 40 câu.
Hình thức: Trắc nghiệm 4 lựa chọn A, B, C, D.

PHẦN I. NHẬN BIẾT (15 CÂU)

Câu 1. Nội dung câu hỏi 1...
A. Lựa chọn A
B. Lựa chọn B
C. Lựa chọn C
D. Lựa chọn D
Nguồn: Trang 5

...

ĐÁP ÁN VÀ GIẢI THÍCH CHI TIẾT

Câu 01: A
Giải thích: Lời giải thích câu 1...
Nguồn: Trang 5
```
