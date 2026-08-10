# HƯỚNG DẪN CÀI ĐẶT MÔI TRƯỜNG & CHẠY WEB PORTFOLIO TẠI NHÀ

**Dành cho**: Motion Graphic Designer & 2D Animator (Non-tech)  
**Mục đích**: Cài đặt các phần mềm miễn phí trên máy tính ở nhà để tiếp tục chạy web và sử dụng Antigravity AI Agent để cập nhật web bằng Tiếng Việt.  
**Chi phí**: 100% Miễn phí vĩnh viễn.

---

## 💻 PHẦN 1: CÁC PHẦN MỀM CẦN CÀI ĐẶT Ở MÁY NHÀ (CHỈ CÀI 1 LẦN)

### 1. Node.js (Môi trường chạy Web Local)
- **Link tải**: [https://nodejs.org/](https://nodejs.org/)
- **Cách cài**: Chọn phiên bản **LTS** -> Tải file `.msi` về -> Nhấp đúp mở file -> Nhấn **Next** cho tới khi kết thúc.

### 2. Git (Công cụ đồng bộ mã nguồn)
- **Link tải**: [https://git-scm.com/](https://git-scm.com/)
- **Cách cài**: Chọn bản cho Windows -> Tải về -> Nhấn **Next** mặc định cho tới khi hoàn tất.

### 3. VS Code (Trình mở & Quản lý file dự án)
- **Link tải**: [https://code.visualstudio.com/](https://code.visualstudio.com/)
- **Cách cài**: Tải về và cài đặt bình thường.

### 4. Antigravity CLI / Antigravity IDE (AI Agent)
- Cài đặt ứng dụng Antigravity ở máy nhà và đăng nhập cùng hoặc khác tài khoản Google/Gemini của bạn.

---

## 🚀 PHẦN 2: HƯỚNG DẪN TẢI MÃ NGUỒN VỀ MÁY NHÀ & CHẠY THỬ

### Bước 1: Lấy mã nguồn dự án về máy nhà
- **Cách A (Qua GitHub)**: Mở Terminal ở máy nhà và gõ:
  ```bash
  git clone <link-github-repo-cua-ban>
  ```
- **Cách B (Qua file ZIP)**: Giải nén file ZIP dự án được gửi từ máy công ty vào thư mục máy nhà (ví dụ `D:\Portfolio-2D`).

### Bước 2: Cài đặt thư viện (Chỉ làm 1 lần ở máy nhà)
1. Mở phần mềm **VS Code** ở máy nhà.
2. Chọn **File** -> **Open Folder** -> Chọn thư mục dự án `Portfolio-2D`.
3. Mở khung Terminal trong VS Code (Phím tắt `Ctrl + ~` hoặc Menu `Terminal` -> `New Terminal`).
4. Gõ lệnh:
   ```bash
   npm install
   ```

### Bước 3: Chạy thử trang web ở máy nhà
Tại cửa sổ Terminal của VS Code, gõ lệnh:
```bash
npm run dev
```
Trang web sẽ lập tức tự động chạy tại địa chỉ `http://localhost:3000` trên máy nhà của bạn với đầy đủ các hiệu ứng chuyển động tương tác!

---

## 🤖 PHẦN 3: MẪU CÂU RA LỆNH CHO ANTIGRAVITY AI AGENT Ở MÁY NHÀ

Khi mở Antigravity ở máy nhà, bạn không cần gõ code! Hãy dùng các mẫu câu tiếng Việt đơn giản:

1. **Thêm dự án 2D Animation mới**:
   > *"Antigravity ơi, thêm giúp tôi 1 dự án 2D Animation mới tên là Character Walk, link video YouTube là https://youtube.com/..., danh mục 2D Animation."*

2. **Sửa giao diện / Màu sắc**:
   > *"Antigravity ơi, đổi màu nền các nút bấm sang tím neon mượt mượt giúp tôi."*

3. **Cập nhật lên mạng cho khách xem**:
   > *"Antigravity ơi, hãy đẩy phiên bản mới nhất này lên GitHub và Vercel giúp tôi."*

---
*Chúc bạn sáng tạo thật nhiều sản phẩm Motion Graphic & 2D Animation tuyệt vời!*
