# Mô hình tim 3D (luồng E)

`heart.glb` – tim minh họa giản lược, dựng bằng SDF (trường khoảng cách có dấu) rồi trích lưới.
Chủ dự án duyệt 2026-12-20; app dùng mặc định (`USE_GLB = true` trong `js/config.js`), ép tim tạm cũ bằng `?model=proc`.

## Xem thử
`python3 -m http.server 8765` ở gốc repo, mở `http://localhost:8765/models/preview/index.html`
(góc RAO/LAO/AP/sau, cắt đứng ngang, bốn buồng, mở cửa nhĩ phải, hai bảng màu). Ảnh chụp sẵn ở `preview/shots/`.
Chụp lại: `node models/preview/shoot.mjs http://localhost:8765/models/preview/index.html models/preview/shots 900 820 2`.

## Dựng lại
```
pip install -r models/src/requirements.txt
cd models/src && python3 build_heart.py 0.1      # 0.1 = cạnh voxel (cm); 0.2 để thử nhanh (~4 s)
```
Ghi đè `models/heart.glb` và `models/src/build-meta.json` (số tam giác từng mesh, toạ độ marker, mốc van).

## Cách dựng (tóm tắt)
- Mỗi buồng/mạch có khoang (lòng) và vỏ ngoài. Khối tim = smooth-min các vỏ ngoài (nối mềm như mô hình nhựa);
  thành của cấu trúc X = khối ∩ vùng Voronoi của khoang X − mọi khoang. Mỗi cấu trúc là **một mesh kín riêng**, khít nhau
  (chồng 0,05 cm để không hở khe), pháp tuyến lấy theo bề mặt chung nên không thấy đường nối.
- Lỗ van nối khoang nhĩ–thất, thất trái–gốc ĐM chủ; bè cơ là nhiễu mịn trên mặt trong hai thất; cơ nhú khoét từ khoang.
- Mốc trong nhĩ phải (tam giác Koch, CTI, gờ Eustachian, mào tận, vách liên nhĩ, hố bầu dục), AMC, LV summit: mảnh hở bám bề mặt.
- Van (vòng van, lá van, dây chằng, lá van ĐM chủ), hệ dẫn truyền, mạch vành, thực quản, thần kinh hoành: dựng tham số.
  Mạch vành và xoang vành đi theo rãnh nhĩ–thất (vòng quanh van ba lá/hai lá) và rãnh liên thất.
  ĐM mũ và TM tim lớn tìm trong khe giữa mặt ngoài thất trái và nhĩ trái (`av_groove`), trên khối **chưa có** tiểu nhĩ trái (`S0`);
  sau đó mặt dưới tiểu nhĩ được làm lõm để phủ lên mạch. Không chiếu hai mạch này lên khối đã hợp tiểu nhĩ (`S`): mạch sẽ vắt lên mặt tiểu nhĩ.
  RCA cũng tìm rãnh trên khối chưa có tiểu nhĩ phải (`S_RCA`), rồi làm lõm mặt dưới tiểu nhĩ phải để phủ lên mạch.
- Quan hệ cần giữ khi sửa hình: RSPV áp SVC, LSPV kề tiểu nhĩ trái, gờ Eustachian ở bờ trước lỗ IVC, lỗ xoang vành thấp hơn nút nhĩ thất
  (LAO: His khoảng 2 giờ rưỡi, lỗ xoang vành khoảng 4 giờ), vòng van ba lá nằm hẳn trong thành tim.

## Quy ước trong GLB
- Hệ trục cm, trùng glTF: x+ trái bệnh nhân, y+ trên, z+ trước (`scenes[0].extras.units = "cm"`).
- 46 mesh: đủ 44 tên trong `docs/mesh-names.md` + `mitral_leaflet`, `tricuspid_leaflet` (lá van và dây chằng; `theme.js` xếp vào vai trò `valve` theo tên).
- `extras.capped`: `true` = mesh kín, tham gia tô đặc mặt cắt; `false` = mảnh hở (mốc, van, mạch vành, bó dẫn truyền, thần kinh).
- `ra_free_wall`: node đặt tại bản lề đứng ở mép sau cửa sổ thành tự do; `extras.door = {axis: {x:0,y:1,z:0}, max: -1.75}`.
- 25 marker `site_*` là node rỗng (vị trí trong `src/build-meta.json`).
- Vật liệu trung tính (một vật liệu xám); màu hiển thị do `js/theme.js` gán theo tên.
- 206k tam giác, 3,7 MB chưa nén (đạt mục tiêu < 300k, < 15 MB). Có thể nén meshopt/Draco sau khi duyệt hình.
