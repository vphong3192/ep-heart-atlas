# Nguồn mô hình 3D (luồng E)

`models/heart.glb` là **mô hình minh họa dựng hoàn toàn bằng code** của dự án (`models/src/build_heart.py`),
không dùng lưới/hình từ nguồn bên ngoài (không Z-Anatomy, BodyParts3D, Human Reference Atlas).
Hình khối dựng theo quan hệ giải phẫu mô tả trong sách giáo khoa; không chính xác từng milimét.

Thư viện dùng khi dựng (không đóng gói vào app): NumPy, SciPy, scikit-image (marching cubes), trimesh,
fast-simplification. Trang xem thử dùng Three.js r187 đã có trong `js/vendor/three/` (MIT).

Khi thay bằng mô hình từ nguồn mở, ghi tên nguồn, tác giả, giấy phép và đường dẫn tại đây.
