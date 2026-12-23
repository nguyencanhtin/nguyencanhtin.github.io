## Vai trò của AMS trong doanh nghiệp sản xuất

Sau Go-live, giá trị thực sự của hệ thống ERP nằm ở **tính ổn định vận hành** và khả năng đáp ứng thay đổi kinh doanh nhanh chóng mà không phá vỡ các luồng liên phân hệ (`MM ↔ SD ↔ WM/EWM ↔ FI/CO`).

## 1. Quy trình xử lý sự cố gốc rễ (Root Cause Analysis)

Đối với mọi sự cố mức độ cao hoặc lặp lại từ 2 lần trở lên, đội ngũ nên tách rõ hai bước:

- **Workaround (Khắc phục nhanh)**: Đảm bảo dây chuyền sản xuất, xuất kho hoặc thanh toán không bị gián đoạn.
- **Permanent Fix (Sửa gốc rễ)**: Kiểm tra cấu hình, enhancement/Z-program và cập nhật lại hướng dẫn nghiệp vụ để lỗi không tái diễn.

## 2. Chuẩn hóa tài liệu FSD (Functional Specification Document)

Một bản FSD tốt giúp giảm đáng kể số vòng trao đổi qua lại giữa Functional Consultant và ABAP Developer:

1. Mục tiêu nghiệp vụ và phạm vi áp dụng (Company Code, Plant, Storage Location).
2. Logic xử lý chi tiết kèm bảng ánh xạ trường dữ liệu (`Table-Field`).
3. Các trường hợp biên (edge cases), phân quyền (authorization) và thông báo lỗi.
4. Bộ kịch bản kiểm thử UAT trước khi chuyển sang hệ thống Production.

## Kết luận

Sự kỷ luật trong phân loại ticket, viết FSD rõ ràng và kiểm thử hồi quy liên phân hệ là nền tảng giúp các hệ thống SAP quy mô lớn vận hành êm ái nhiều năm liền.
