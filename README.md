# Personal Profile & Research Notes (`github.io`)

Trang profile cá nhân kiêm kho bài viết nghiên cứu theo phong cách **Developer / Terminal**, hỗ trợ **song ngữ Việt / Anh**, giao diện **Dark / Light**, command palette (`Ctrl+K`) và triển khai tự động lên **GitHub Pages**.

## 1. Chạy thử trên máy local

```bash
npm install
npm run dev
```

Build bản production để kiểm tra:

```bash
npm run build
npm run preview
```

## 2. Chỉnh sửa thông tin cá nhân

Toàn bộ thông tin hồ sơ nằm gọn trong một file duy nhất:

- [src/data/profile.ts](src/data/profile.ts): tên, username, bio, hướng nghiên cứu, kỹ năng, dự án, kinh nghiệm, học vấn và liên kết mạng xã hội.
- [index.html](index.html): cập nhật thẻ `<title>` và `<meta name="description">`.

## 3. Thêm bài viết nghiên cứu mới

1. Tạo cặp file Markdown trong thư mục `src/content/articles/`:
   - `ten-bai-viet.vi.md`
   - `ten-bai-viet.en.md`
2. Khai báo bài viết trong [src/data/articles.ts](src/data/articles.ts) (tiêu đề, tóm tắt, ngày xuất bản, danh mục, thẻ `tags`, thời gian đọc và trích dẫn).

Trình đọc bài viết tự động hỗ trợ:
- Bảng biểu GFM, blockquote, khối mã có nút sao chép
- Mục lục tự động (Table of Contents) từ tiêu đề `##` / `###`
- Nút sao chép liên kết & In / Lưu PDF

## 4. Triển khai lên `https://<username>.github.io`

1. Tạo repository mới trên GitHub với tên đúng định dạng **`<username>.github.io`** (chế độ **Public**).
2. Đẩy mã nguồn lên nhánh `main`:

```bash
git init
git add .
git commit -m "Initial profile site"
git branch -M main
git remote add origin https://github.com/<username>/<username>.github.io.git
git push -u origin main
```

3. Trên GitHub, vào **Settings → Pages → Build and deployment → Source** và chọn **GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` sẽ tự động build và xuất bản trang lên `https://<username>.github.io`.
