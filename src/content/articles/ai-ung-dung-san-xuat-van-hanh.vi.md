## Đặt vấn đề

Trong doanh nghiệp sản xuất hiện đại, thách thức lớn nhất không phải là thiếu phần mềm — mà là **dữ liệu bị phân mảnh giữa nhiều nền tảng**: ERP, MES, WMS, mua hàng Cloud, nhân sự, Excel báo cáo và hệ thống kỹ thuật tại nhà máy. Nhân sự vận hành thường mất rất nhiều thời gian chỉ để đối chiếu số liệu, truy tìm nguyên nhân sai lệch và trả lời các câu hỏi lặp lại.

> Cách tiếp cận thực dụng: AI trong vận hành không cần bắt đầu bằng các mô hình phức tạp. Giá trị nhanh nhất đến từ việc **giải quyết đúng nút thắt quy trình** nơi con người đang phải xử lý thủ công mỗi ngày.

## 1. Bốn bài toán AI mang lại giá trị rõ ràng nhất

| Nhóm ứng dụng | Bài toán thực tế | Kết quả kỳ vọng |
| :--- | :--- | :--- |
| **RAG / Tri thức vận hành** | Tra cứu nhanh SOP, FSD, mã lỗi tích hợp và lịch sử xử lý sự cố | Rút ngắn thời gian tìm nguyên nhân gốc rễ (RCA) |
| **Đối chiếu chéo tự động** | So khớp số liệu WIP, tiêu hao NVL, nhập xuất kho giữa ERP ↔ MES ↔ WMS | Phát hiện lệch số trước kỳ khóa sổ cuối tháng |
| **Cảnh báo bất thường** | Nhận diện tồn kho âm, đơn hàng chậm tiến độ, lỗi queue message | Chuyển từ xử lý bị động sang giám sát chủ động |
| **Tóm tắt & Báo cáo điều hành** | Tổng hợp báo cáo ca/ngày/tuần từ nhiều nguồn dữ liệu khác nhau | Lãnh đạo nắm nhanh điểm nghẽn để ra quyết định |

## 2. Kiến trúc triển khai an toàn (Cloud ↔ On-Premise)

Khi đưa AI vào môi trường có dữ liệu sản xuất và tài chính nhạy cảm, cần thiết kế lớp kiểm soát rõ ràng:

```text
[ERP / MES / WMS / Docs]  ──▶  [Lớp trích xuất & ẩn danh dữ liệu (Read-Only)]
                                         │
                                         ▼
                        [Kiểm tra quy tắc / SQL + Mô hình AI]
                                         │
                                         ▼
                   [Dashboard / Cảnh báo / Đề xuất xử lý cho con người duyệt]
```

- **Chỉ cấp quyền đọc (Read-only)** trên các view hoặc bản sao dữ liệu đã kiểm soát.
- **Tách rõ logic tính toán xác định** (dùng SQL/Python cho số liệu tài chính, tồn kho) với phần **tổng hợp ngôn ngữ** (LLM).
- **Giữ con người trong vòng lặp phê duyệt (Human-in-the-loop)** đối với mọi thao tác điều chỉnh dữ liệu trên hệ thống lõi.

## Kết luận

Sự kết hợp giữa kinh nghiệm nghiệp vụ sản xuất/ERP, kỷ luật quản trị dữ liệu và các công cụ AI tự động hóa gọn nhẹ tạo ra đòn bẩy rất lớn cho đội ngũ vận hành đa hệ thống.
