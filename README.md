# Stocky — Bảng điều khiển quản lý kho hàng

Stocky là ứng dụng demo (SPA) quản lý kho/tồn kho với giao diện admin hiện đại, biểu đồ và bảng dữ liệu. Toàn bộ dữ liệu là **dữ liệu mô phỏng (mock)** trong mã nguồn, **không kết nối backend / MongoDB**.

## Công nghệ

- Vite + React 18 + TypeScript
- React Router (`react-router-dom`)
- Tailwind CSS
- Chart.js + `react-chartjs-2`
- `lucide-react` (icon)

## Cách chạy

```bash
npm install
npm run dev
```

Mở trình duyệt tại: **http://localhost:3003**

### Build & xem thử bản production

```bash
npm run build      # biên dịch TypeScript + build Vite
npm run preview    # chạy bản build tại http://localhost:3003
```

## Các trang (giao diện tiếng Việt)

- **/** — Tổng quan: thẻ KPI (Tổng sản phẩm, Giá trị tồn kho, Sắp/hết hàng, Nhập+Xuất tháng), biểu đồ đường nhập/xuất, biểu đồ cột tồn kho theo danh mục, biểu đồ doughnut tỷ trọng danh mục, danh sách hoạt động gần đây.
- **/products** — Sản phẩm: bảng tìm kiếm/lọc theo danh mục & trạng thái (badge màu Còn hàng / Sắp hết / Hết hàng), form **Thêm sản phẩm** (modal) cập nhật vào state cục bộ.
- **/transactions** — Nhập / Xuất kho: bảng giao dịch, lọc theo loại Nhập/Xuất, các chỉ số tổng hợp.
- **/reports** — Báo cáo: thêm biểu đồ doanh thu, trạng thái tồn kho và bảng tổng hợp theo danh mục.

## Dữ liệu mô phỏng

Nằm trong `src/data/mockData.ts`: ~18 sản phẩm, 20 giao dịch nhập/xuất và chuỗi số liệu theo tháng cho biểu đồ. Sản phẩm thêm qua form chỉ lưu trong bộ nhớ trình duyệt (mất khi tải lại trang).

## Cấu trúc thư mục

```
src/
  components/   # Layout, Sidebar, Topbar, Charts, ui
  data/         # types + mockData
  lib/          # format, store (context)
  pages/        # Overview, Products, Transactions, Reports
```
