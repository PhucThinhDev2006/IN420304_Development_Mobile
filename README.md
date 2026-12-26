# 📱 IN420304 — Lập trình cho thiết bị di động

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)

Kho lưu trữ bài tập thực hành xuyên suốt 10 bài giảng của học phần **Lập trình cho thiết bị di động (IN4203)** — Trường Đại học Đồng Tháp, năm học 2026–2027.

---

## 👤 Thông tin chung

| Mục | Chi tiết |
| :--- | :--- |
| **Học phần** | IN4203 — Lập trình cho thiết bị di động |
| **Sinh viên** | Nguyễn Huỳnh Phúc Thịnh |
| **Dự án xuyên suốt** | `CafeGanToi` — *Cà phê gần tôi* |
| **Công nghệ** | React Native, Expo, TypeScript |

---

## 📁 Cấu trúc thư mục

```text
IN420304_Development_Mobile/
├── CafeGanToi/          # Dự án Expo React Native phát triển xuyên suốt 10 bài
│   ├── App.tsx          # Màn hình chính của ứng dụng
│   ├── app.json         # Cấu hình ứng dụng Expo
│   └── package.json     # Danh sách thư viện và script
├── LICENSE
└── README.md
```

---

## 🚀 Hướng dẫn chạy dự án

### Yêu cầu môi trường
- [Node.js](https://nodejs.org/) (khuyến nghị bản LTS)
- Ứng dụng **Expo Go** trên điện thoại (Android / iOS) hoặc **Android Emulator**

### Các bước chạy
```bash
# 1. Di chuyển vào thư mục dự án
cd CafeGanToi

# 2. Cài đặt thư viện
npm install

# 3. Khởi chạy Expo Dev Server
npx expo start
```

> **Mẹo:** Quét mã QR bằng **Expo Go** (Android) hoặc **Camera** (iOS) trên cùng mạng Wi-Fi. Nếu Wi-Fi chặn kết nối LAN, dùng lệnh `npx expo start --tunnel`.

---

## 🌿 Quy trình Git & GitHub áp dụng

- **Không commit trực tiếp lên `main`**: `main` luôn giữ phiên bản chạy ổn định.
- **Mỗi bài học một nhánh riêng**: `bai01/...`, `bai02/...`, ..., `bai10/...`.
- **Commit theo chuẩn Conventional Commits**: `type(scope): subject` (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`).
- **Gộp code qua Pull Request**: mô tả đầy đủ `What`, `Why`, `How to test` và review trước khi merge.
- **Đánh dấu mốc từng bài bằng Git Tag**: `bai-01` → `bai-10`.

---

## 📚 Tiến độ 10 bài giảng

| Bài | Chủ đề | Trạng thái | Tag |
| :---: | :--- | :---: | :---: |
| **01** | Tổng quan lập trình di động *(Khởi tạo Expo & Hello World)* | ✅ Hoàn thành | `bai-01` |
| **02** | Ứng dụng Native và React cơ bản *(Component, Props, State)* | ✅ Hoàn thành | `bai-02` |
| **03** | Flexbox và bố cục *(StyleSheet, Responsive Layout)* | ✅ Hoàn thành | `bai-03` |
| **04** | Điều hướng giữa các màn hình *(Stack, Tab, Drawer)* | ✅ Hoàn thành | `bai-04` |
| **05** | Hiển thị danh sách *(FlatList, Lọc, Tìm kiếm, API)* | ✅ Hoàn thành | `bai-05` |
| **06** | Hiển thị tiến độ *(Loading, Progress, Stepper)* | ✅ Hoàn thành | `bai-06` |
| **07** | Định vị và bản đồ *(Location, GPS, Map)* | ✅ Hoàn thành | `bai-07` |
| **08** | Thu thập đầu vào từ người dùng *(Form, Input, Picker, Switch, Date)* | ✅ Hoàn thành | `bai-08` |
| **09** | Màn hình Modal *(Dialog, Xác nhận, Thông báo)* | ⬜ Chưa làm✅ Hoàn thành | `bai-09` |
| **10** | Cử chỉ người dùng *(Gesture, Vuốt, Chạm & Bài tập lớn)* | ⬜ Chưa làm | — |
