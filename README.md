# 🎀 Hello Kitty Quiz – Website Luyện Thi Trắc Nghiệm Online

Website luyện thi trắc nghiệm trực tuyến phong cách **Hello Kitty Pink** dễ thương, sang trọng, gọn gàng và tối ưu khả năng đọc hiểu câu hỏi.

Website hỗ trợ thi trắc nghiệm ẩn danh: người học không cần đăng ký hay đăng nhập. Ngân hàng câu hỏi và lịch sử bài thi được lưu trong PostgreSQL; lịch sử gắn với mã phiên riêng của trình duyệt.

### Đã đóng gói project chuẩn bị deploy
BE trên vercel 
FE trên Neon
---

## ✨ Tính năng chính

1. **Quản lý đa môn học (Multi-Subject Ready)**:
   - Chọn môn học và chương có sẵn từ ngân hàng câu hỏi trực tuyến.
   - Bộ chọn môn học trên thanh Header, Trang chủ, Bộ tạo đề thi và Lịch sử.
   - Chọn môn học và chương có sẵn để bắt đầu luyện tập.
2. **Trang chủ & Điều hướng trực quan**:
   - **Trang chủ**: Tổng quan các môn học, thống kê số chương & câu hỏi, nút tiếp tục bài làm dở, xem nhanh lịch sử gần nhất.
   - **Đề kiểm tra**: Chuyển đổi giữa **A. Luyện tập theo chương** và **B. Làm đề tổng hợp**.
   - **Lịch sử làm bài**: Theo dõi danh sách các lần thi đã hoàn thành và lọc theo từng môn học.
3. **Luyện tập theo chương**:
   - Đọc danh sách chương và số lượng câu hỏi trực tiếp từ cơ sở dữ liệu theo môn học.
   - Công tắc **Bật / Tắt chế độ lọc mức độ câu hỏi** rõ ràng:
     - Khi **Bật**: Lọc theo **Nhận biết**, **Thông hiểu** (hỗ trợ cả **Vận dụng**, **Vận dụng cao**).
     - Khi **Tắt**: Lấy tất cả câu hỏi hợp lệ của chương đang chọn.
   - Chọn số lượng câu hỏi (`10`, `20`, `30`, **`40 câu (Mặc định)`**, `Tất cả câu phù hợp`).
   - Công tắc **Xáo trộn câu hỏi** (bật mặc định).
   - Cảnh báo thông minh khi số câu yêu cầu lớn hơn số câu thực tế sau khi lọc.
4. **Làm đề tổng hợp**:
   - Lấy câu hỏi ngẫu nhiên cân bằng từ nhiều chương trong môn học.
   - Hỗ trợ cấu hình **cơ cấu phân bổ mức độ** (ví dụ: `15 Nhận biết • 10 Thông hiểu • 10 Vận dụng • 5 Vận dụng cao`).
5. **Giao diện làm bài sang trọng & kawaii**:
   - Thanh tiến độ (progress bar), đồng hồ đếm thời gian, đánh dấu câu cần xem lại (`🎀`), bảng điều hướng nhanh đến từng câu.
   - Tự động lưu trạng thái bài đang làm vào `localStorage` và database (không mất bài khi tải lại trang).
   - Hộp thoại xác nhận khi nộp bài (cảnh báo rõ nếu còn câu chưa trả lời) và chống nộp trùng lặp.
6. **Chấm điểm, Kết quả & Xem lại lịch sử (Snapshot)**:
   - Hiển thị Điểm số (thang 10), Tỷ lệ chính xác (%), Tổng số câu, Số câu đúng, Số câu sai, Số câu chưa trả lời và Thời gian làm bài.
   - Xem lại chi tiết từng câu kèm **Giải thích chi tiết** và **Nguồn tài liệu**.
   - Cơ chế **Snapshot** lưu giữ nguyên trạng câu hỏi và đáp án tại thời điểm thi.
sss
---

## 📁 Cấu trúc thư mục

```text
d:\embe\ÔN THI CÙNG PNGAN\
├── data/
│   └── subjects/
│       ├── duoc-ly/                 # Dữ liệu môn Dược lý đã đóng gói
│       │   ├── meta.json            # Thông tin môn học (code, name, icon, description)
│       │   └── nganhangcauhoi.txt   # Nguồn ngân hàng câu hỏi
│       └── _mau_mon_moi/            # Thư mục mẫu & hướng dẫn nạp môn học mới
│           ├── huong_dan_nhap_mon_moi.md
│           ├── cau_hoi_mau.txt      # Mẫu ngân hàng định dạng text
│           └── cau_hoi_mau.json     # Mẫu ngân hàng định dạng JSON
├── backend/                         # Máy chủ API (Express + Prisma + PostgreSQL)
│   ├── prisma/
│   │   ├── schema.prisma            # PostgreSQL schema
│   │   └── seed.ts                  # Nạp tự động các môn học từ thư mục data/subjects
│   └── src/
│       ├── index.ts                 # Port 3005 (0.0.0.0)
│       ├── routes/                  # subjects.ts, chapters.ts, exams.ts, history.ts
│       └── scripts/
│           ├── importBank.ts        # Công cụ nội bộ nạp dữ liệu
│           └── verifyAll.ts         # Script kiểm thử tự động 20 tiêu chí
├── frontend/                        # Giao diện React + TypeScript + Vite + Tailwind CSS
│   ├── src/
│   │   ├── App.tsx                  # Quản lý môn học đang chọn và điều hướng
│   │   ├── components/              # HomeView, ExamSetupView, ActiveExamView, ExamResultView, HistoryView
│   │   ├── services/api.ts          # API kết nối backend
│   │   └── types/quiz.ts            # Kiểu dữ liệu TypeScript
└── package.json                     # Root scripts điều khiển toàn bộ dự án
```

---

## 🚀 Cách khởi chạy ứng dụng

### 1. Chạy ứng dụng local

Đặt `DATABASE_URL` và `DIRECT_URL` trong `backend/.env`, sau đó chạy riêng hai service:

- **Backend (Port 3005)**:
  ```bash
  cd backend
  npm run dev
  ```
- **Frontend (Port 5175)**:
  ```bash
  cd frontend
  npm run dev
  ```

### 2. Các liên kết truy cập

- **Trên máy tính hiện tại**: [http://localhost:5175](http://localhost:5175)
- **Từ các thiết bị khác (điện thoại, máy tính bảng) dùng chung Wi-Fi**:
  Thay `localhost` bằng địa chỉ IP máy của bạn (Ví dụ: `http://192.168.1.x:5175`).

---

## ☁️ Deploy

- **Frontend**: deploy thư mục `frontend` lên Netlify và đặt `VITE_API_URL` bằng origin của backend Vercel (không thêm `/api`).
- **Backend**: đặt `backend` làm Root Directory trên Vercel; cấu hình `DATABASE_URL` bằng Neon pooled URL và `DIRECT_URL` bằng Neon direct URL.
- Trước khi chuyển dữ liệu, từ thư mục `backend` tạo bản export cục bộ bằng `python prisma/export_sqlite.py prisma/sqlite-export.local.json`.
- Cấu hình `DATABASE_URL` (pooled) và `DIRECT_URL` (direct) trong `backend/.env`, rồi chạy `npm run db:deploy` và `npm run db:import-sqlite-export -- prisma/sqlite-export.local.json`.
- Không commit `.env` hoặc file export SQLite. API công khai chỉ phục vụ chức năng thi; không có API quản trị/nhập/xóa ngân hàng câu hỏi.

---

## 🧪 Kiểm thử nghiệm thu

Để kiểm tra độ tương thích và xác minh 20 tiêu chí nghiệm thu của hệ thống:

```bash
cd backend
npm run test:verify
```
