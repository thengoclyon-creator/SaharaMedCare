# 🏥 SaharaMedCare - Cổng Thông Tin & Tra Cứu Kết Quả Cận Lâm Sàng Tích Hợp Chatbot AI

> **Đồ án môn học:** Quản lý dự án CNTT  
> **Nhóm thực hiện:** Nhóm 3 - Sahara  
> **Mã đề tài:** QL05-W: *Cổng thông tin và tra cứu kết quả cận lâm sàng cho bệnh viện tích hợp chatbot AI*  
> **Thời gian:** 17/11/2026 – 11/01/2027 (8 Sprint, mô hình Scrum)

---

## 👥 Danh Sách Thành Viên & Phân Quyền Trách Nhiệm

| STT | Họ và Tên | MSSV | Vai Trò (Role) | Nhánh Phụ Trách | Nhiệm Vụ Trọng Tâm |
| :---: | :--- | :---: | :--- | :--- | :--- |
| **1** | **Nguyễn Ngọc Khương** | 2380601114 | **Trưởng nhóm – PM / Scrum Master + BA + QA** | `docs/qa-project` | - Lập kế hoạch dự án (Project Charter, WBS, MS Project, Risk Register, EVM)<br>- Điều phối Scrum, quản lý Product Backlog trên Jira<br>- Khảo sát nghiệp vụ, vẽ Use Case / Activity / Sequence, viết User Story<br>- Soạn bộ quy tắc an toàn y khoa (Guardrails) cho Chatbot AI<br>- Kiểm thử phân quyền JWT, kịch bản ngưỡng Range Bar, 40 câu hỏi AI, tổ chức UAT<br>- Tổng hợp báo cáo cuối kỳ |
| **2** | **Nguyễn Thế Ngọc** | 2380601468 | **Tech Lead – Backend + AI + DevOps** | `feat/backend-ai` | - Quản lý nhánh `main` / `develop`, review & merge Pull Request<br>- Thiết kế CSDL MySQL 11 bảng (ERD, Class Diagram), cơ chế tự dò cổng 3306/3307<br>- Xây dựng RESTful API, xác thực JWT & phân quyền Bệnh nhân / Bác sĩ<br>- Socket.IO Realtime đồng bộ tiến trình mẫu<br>- Tích hợp Google Gemini API cho Chatbot AI<br>- Triển khai VPS (Nginx, PM2, SSL), phát hành bản `v1.0` |
| **3** | **Nguyễn Quốc Anh** | 2380612195 | **Frontend Developer + UI/UX & Truyền thông** | `feat/frontend-ui` | - Thiết kế UI/UX & Prototype trên Figma<br>- Giao diện cổng tra cứu, Stepper 3 bước, thước đo Range Bar, Risk Card<br>- Trình xem ảnh CĐHA (X-quang / Siêu âm), mẫu in phiếu chuẩn Bộ Y tế<br>- Đăng nhập / Đăng ký, Portal Bác sĩ / KTV, kết nối Socket.IO client<br>- Hướng dẫn sử dụng, Slide thuyết trình & Video demo |

---

## 🌿 Quy Định Hệ Thống Nhánh (Git Branching Strategy)

Dự án áp dụng mô hình chuẩn **Git Flow** nhằm đảm bảo an toàn mã nguồn và tính đồng bộ cao trong quá trình phát triển nhóm:

```text
  main (Production / Release chính thức)
    │
    └── develop (Nhánh tích hợp chính)
          ├── docs/qa-project      (PM / BA / QA - Nguyễn Ngọc Khương)
          ├── feat/backend-ai      (Tech Lead / Backend - Nguyễn Thế Ngọc)
          └── feat/frontend-ui     (Frontend Dev - Nguyễn Quốc Anh)
```

### 1. Nhánh Cốt Lõi (Core Branches)
- `main`: Nhánh chứa mã nguồn ổn định nhất, đã qua kiểm thử và sẵn sàng báo cáo/triển khai. Chỉ Tech Lead mới có quyền merge vào nhánh này từ `develop`.
- `develop`: Nhánh tích hợp trung tâm. Toàn bộ các tính năng mới sau khi review xong sẽ được merge vào đây.

### 2. Nhánh Của Thành Viên & Phạm Vi Thư Mục (tránh xung đột)
- `docs/qa-project` *(Nguyễn Ngọc Khương)*: Chỉ sửa trong `docs/` (tài liệu quản lý dự án, WBS, báo cáo) và `server/test/` (kịch bản kiểm thử).
- `feat/backend-ai` *(Nguyễn Thế Ngọc)*: Chỉ sửa trong `server/` — Express.js, MySQL, REST API, JWT, Socket.IO, Chatbot AI (Gemini), cấu hình triển khai. *(Tách thêm nhánh con `feat/api-...`, `feat/ai-...` khi cần)*.
- `feat/frontend-ui` *(Nguyễn Quốc Anh)*: Chỉ sửa trong `client/` — React + Vite + Tailwind CSS, màn hình tra cứu, bảng chỉ số, xem ảnh CĐHA, Portal Bác sĩ. *(Tách thêm nhánh con `feat/ui-...` khi cần)*.

> ⚠️ Tuyệt đối **không** commit file `.env` và thư mục `node_modules/` (đã chặn trong `.gitignore`). Không code trực tiếp trên `main` hoặc `develop`.

### 3. Quy Trình Phối Hợp Làm Việc (Workflow Guidelines)
1. Trước khi code tính năng mới, luôn kéo mã nguồn mới nhất:
   ```bash
   git checkout develop
   git pull origin develop
   ```
2. Chuyển sang nhánh làm việc cá nhân và cập nhật từ `develop`:
   ```bash
   git checkout feat/frontend-ui   # Hoặc feat/backend-ai, docs/qa-project
   git merge develop
   ```
3. Đặt thông điệp commit theo chuẩn **Conventional Commits**, kèm mã thẻ Jira để liên kết tự động:
   - `SCRUM-38 feat(ai): tích hợp Gemini API...`
   - `fix: sửa lỗi...`
   - `ui: cập nhật giao diện...`
   - `test: thêm kịch bản kiểm thử...`
   - `docs: cập nhật tài liệu...`
   - `chore: cấu hình thư viện, bảo trì...`
4. Khi hoàn thành công việc, đẩy nhánh lên remote và tạo **Pull Request (PR)** hướng về nhánh `develop`:
   - Ghi rõ nội dung thay đổi và ảnh chụp màn hình kiểm thử.
   - Gán Tech Lead (*Nguyễn Thế Ngọc*) làm Reviewer để duyệt và merge.

---

## 📂 Cấu Trúc Mã Nguồn Dự Án

```text
SaharaMedCare/
├── client/                     # Ứng dụng Frontend (React 19 + Vite + Tailwind CSS + Lucide React + Framer Motion)
│   ├── index.html              # HTML template tích hợp Google Fonts (Plus Jakarta Sans)
│   ├── package.json            # Thư viện Frontend
│   ├── vite.config.js          # Cấu hình Vite Dev Server
│   ├── tailwind.config.js      # Bảng màu y tế công nghệ (Medical Teal/Cyan, Pure White, Alert colors)
│   ├── run-dev.bat             # Script chạy nhanh frontend
│   └── src/
│       ├── main.jsx            # Entry point React
│       ├── App.jsx             # Điều phối trạng thái, tra cứu & điều hướng
│       ├── index.css           # Hiệu ứng Glassmorphism & cấu hình in ấn y khoa
│       ├── services/api.js     # Tầng gọi API & lưu JWT
│       ├── data/
│       │   └── mockLabData.js  # Dữ liệu xét nghiệm mẫu chuẩn lâm sàng bệnh viện VN
│       └── components/
│           ├── Navbar.jsx               # Header & thanh menu điều hướng
│           ├── AuthModal.jsx            # Đăng nhập / Đăng ký (Bệnh nhân, Bác sĩ / KTV)
│           ├── LookupHero.jsx           # Tra cứu nhanh & Stepper thời gian thực
│           ├── LabResultDashboard.jsx   # Bảng chỉ số xét nghiệm chi tiết
│           ├── RiskAnalysisCard.jsx     # Thẻ dự báo rủi ro & gợi ý chuyên khoa
│           ├── ImagingViewerModal.jsx   # Modal xem ảnh X-Quang / Siêu âm DICOM
│           ├── AIChatbotWidget.jsx      # Widget Trợ lý AI y tế thông minh
│           ├── PriceCatalogModal.jsx    # Bảng giá xét nghiệm áp dụng BHYT
│           ├── GuideModal.jsx           # Hướng dẫn chuẩn bị lấy mẫu bệnh nhân
│           └── PrintReportView.jsx      # Mẫu in phiếu kết quả chuẩn Bộ Y Tế
│
├── server/                     # Backend (Node.js + Express + Socket.IO + MySQL)
│   ├── package.json            # Thư viện Backend
│   ├── .env.example            # Mẫu cấu hình biến môi trường
│   ├── README.md               # Tài liệu hướng dẫn Backend
│   ├── test/api-test.js        # Bộ kiểm thử API tự động
│   └── src/
│       ├── server.js           # Server Express & cấu hình Socket.IO
│       ├── config/db.js        # MySQL Connection Pool (tự dò cổng 3306/3307)
│       ├── controllers/        # Bộ điều khiển xử lý nghiệp vụ
│       ├── middlewares/        # Xác thực JWT & phân quyền
│       ├── routes/             # Định tuyến RESTful API
│       ├── sockets/            # Socket.IO xử lý sự kiện realtime
│       └── models/             # schema.sql, seed.sql, seed.js
│
├── docs/                       # Tài liệu quản lý dự án (WBS, MS Project, Jira, phân công)
├── .gitignore                  # Bỏ qua node_modules, build artifacts, env...
├── start-dev.bat               # Khởi chạy đồng thời Backend (5000) & Frontend (5173)
└── README.md                   # Tài liệu hướng dẫn dự án & quy định nhóm
```

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Thử Nghiệm

### 1. Yêu cầu môi trường
- **Node.js:** Phiên bản 18+ trở lên
- **MySQL:** 8.0 (cổng 3306) hoặc XAMPP (cổng 3307) — Backend tự dò cổng
- **Trình duyệt:** Chrome, Edge, Firefox phiên bản hiện đại

### 2. Khởi tạo Backend & Cơ sở dữ liệu
```bash
cd server
npm install
copy .env.example .env     # Điền mật khẩu MySQL của máy bạn
npm run db:init            # Tạo 11 bảng + dữ liệu mẫu
npm run dev                # http://localhost:5000
```

### 3. Khởi chạy Frontend Client
```bash
cd client
.\run-dev.bat
```
Hoặc chạy cả hai bằng `start-dev.bat` ở thư mục gốc.  
Truy cập ứng dụng tại: 👉 **[http://localhost:5173/](http://localhost:5173/)**

### 4. Dữ liệu hồ sơ mẫu để tra cứu thử nghiệm:
- **`BN2026-089`** *(Nguyễn Văn An, 52 tuổi)*: Có kết quả đầy đủ (Huyết học, Sinh hóa máu, X-Quang, Siêu âm) với các chỉ số báo động: tiền đái tháo đường (Glucose 7.42, HbA1c 6.8%), men gan tăng, acid uric cao, mỡ máu, gan nhiễm mỡ độ 1.
- **`BN2026-042`** *(Trần Thị Mai, 34 tuổi)*: Kết quả phát hiện thiếu máu thiếu sắt nhẹ.
- **`BN2026-105`** *(Lê Hoàng Bảo, 28 tuổi)*: Trạng thái mẫu đang trong phòng Lab xử lý phân tích tự động.
- **Tài khoản mẫu** (mật khẩu `123456`): Bệnh nhân `0912345678`, Bác sĩ `BS-001`.
