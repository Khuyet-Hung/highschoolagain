# Học sinh nền — nhóm 01, cắt từ bộ ba nhóm v001

- Nguồn: [hoc-sinh-nen-ba-nhom-v001.png](hoc-sinh-nen-ba-nhom-v001.png), bộ đã được duyệt.
- Đầu ra: [hoc-sinh-nen-nhom-01-v001.png](hoc-sinh-nen-nhom-01-v001.png); PNG RGBA 750 × 793 px; nội dung hai nam, một nữ.
- Trạng thái: `da-duyet` về hình ảnh, kế thừa đúng vùng ảnh của bộ nguồn đã duyệt. Người dùng yêu cầu cắt riêng và thay bản game chung ngày 2026-12-01.
- Cắt bằng `sharp.extract`: left=0, top=0, width=750, height=793; tọa độ tính từ góc trên trái ảnh gốc. Không vẽ lại, không chỉnh màu hoặc alpha.
- Đã so sánh toàn bộ RGBA của PNG cắt với đúng vùng nguồn: trùng từng byte. Ba vùng ghép liền phủ đủ ảnh gốc, không bỏ cột/hàng ảnh.
- Ranh giới nằm trong khoảng trống giữa các nhóm; vùng có alpha rõ của từng nhóm không chạm đường cắt. Giữ nguyên cả pixel alpha rất thấp của nguồn, không tự làm sạch viền.
- Bản xuất cho game và kết quả kiểm tra ghi trong [danh mục chung](../assets.md).

