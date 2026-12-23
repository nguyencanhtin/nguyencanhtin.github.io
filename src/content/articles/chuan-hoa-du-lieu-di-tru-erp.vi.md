## Vì sao dữ liệu chủ quyết định thành công của dự án ERP?

Một hệ thống SAP được cấu hình chuẩn xác vẫn sẽ hoạt động sai lệch nếu dữ liệu Vendor, Material, BOM hoặc Contract đầu vào bị trùng lặp, thiếu mã phân loại hoặc không nhất quán giữa các đơn vị thành viên.

## 1. Ba bước chuẩn hóa trước kỳ Cutover

1. **Profiling & Cleansing**: Phát hiện bản ghi trùng lặp (tax ID, tên nhà cung cấp), chuẩn hóa đơn vị tính (UoM) và mã nhóm vật tư.
2. **Mapping & Validation**: Đối chiếu bảng ánh xạ cũ → mới (Legacy → SAP) và chạy thử nghiệm Dry-run nhiều vòng trước ngày chuyển đổi thật.
3. **Reconciliation (Đối chiếu chéo)**: So sánh số lượng bản ghi, số dư tồn kho và giá trị đơn hàng mở (Open PO/PR) giữa hệ thống cũ và SAP sau khi nạp dữ liệu.

| Nhóm dữ liệu | Tiêu chí đối chiếu bắt buộc | Người ký xác nhận |
| :--- | :--- | :--- |
| **Vendor Master** | Tổng số NCC hoạt động, mã số thuế, tài khoản ngân hàng | Procurement Lead |
| **Material Master** | Plant view, Valuation Class, UoM conversion | Warehouse / Finance |
| **Open PO / Contract** | Giá trị còn lại chưa GR/IR | Procurement & Finance |

## 2. Duy trì chất lượng sau Go-live

Đưa quy tắc kiểm duyệt dữ liệu vào quy trình **MDG (Master Data Governance)** hoặc luồng phê duyệt chuẩn ngay từ ngày đầu vận hành để tránh tình trạng dữ liệu "bẩn" quay trở lại sau vài tháng.
