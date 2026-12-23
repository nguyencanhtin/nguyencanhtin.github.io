## Bối cảnh

Trong các doanh nghiệp lớn vận hành song song **SAP Ariba** (Cloud) và **SAP ECC / S/4HANA** (On-Premise), phần lớn sự cố ảnh hưởng trực tiếp tới mua hàng đều phát sinh ở lớp tích hợp giữa hai hệ thống.

> Nguyên tắc thực tế: 80% thời gian xử lý ticket tích hợp có thể rút ngắn nếu đội AMS nắm rõ sơ đồ luồng dữ liệu chủ (Master Data) và danh sách mã lỗi thường gặp trên CIG / PI-PO.

## 1. Các luồng dữ liệu cốt lõi

Một kiến trúc tích hợp Ariba điển hình bao gồm ba nhóm luồng chính:

| Luồng nghiệp vụ | Chiều đồng bộ | Đối tượng chính |
| :--- | :--- | :--- |
| **Master Data (SLP)** | ECC ↔ Ariba | Business Partner / Vendor, Bank Data, Tax |
| **Sourcing & Contract** | Ariba → ECC | Outline Agreement, Contract, Pricing |
| **Transactional (P2P)** | Hai chiều | PR, PO, SES / GR, Invoice Status |

## 2. Quy trình kiểm tra nhanh khi kẹt message

Khi một bản tin giữa Ariba và ERP báo lỗi, nên kiểm tra tuần tự theo 4 lớp thay vì đoán nguyên nhân:

1. **Ariba Integration Monitoring**: Xác định Payload đã rời Ariba chưa hay đang dừng ở bước validation.
2. **CIG (Cloud Integration Gateway)**: Kiểm tra mapping, chứng chỉ kết nối và transaction tracker.
3. **PI / PO & Queue (SMQ1 / SMQ2)**: Phát hiện nghẽn hàng đợi hoặc lỗi cấu trúc XML.
4. **ECC / S/4HANA (SLG1 / WE02 / SRT_MONI)**: Xử lý lỗi nghiệp vụ thực sự (thiếu Cost Center, sai Purchasing Group, khóa Vendor...).

```text
Ariba SLP / Sourcing  ──▶  CIG (Mapping)  ──▶  PI/PO  ──▶  ECC / S/4HANA (SLG1 / WE02)
```

## 3. Khuyến nghị vận hành bền vững

- Duy trì tài liệu **Runbook** cho từng loại lỗi lặp lại (mã lỗi → nguyên nhân → chủ sở hữu xử lý).
- Thiết lập cảnh báo định kỳ hàng ngày cho các message trạng thái `Failed` hoặc `Pending` quá SLA.
- Mọi thay đổi ở trường dữ liệu tùy biến (custom field) trên ECC phải đi kèm checklist kiểm thử end-to-end qua CIG.
