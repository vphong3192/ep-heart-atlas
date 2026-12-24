# Trạng thái dự án và yêu cầu giữa các luồng

Cập nhật lần cuối: 2026-12-20 (luồng D thêm mục D; mục F do luồng F; luồng E thêm mục E, chủ dự án duyệt mô hình mẫu). Giao diện F đã được chủ dự án duyệt sơ bộ, luồng D có thể dựng scene trên khung này; PR #2 chưa merge.

## Luồng A – Atlas
- **Chỉ mục**: `atlas/atlas-index.json` hoàn tất bản nháp (155/155 hình, 14 spotlight khớp mục lục sách). 
- **Thủ thuật (id dùng trong chỉ mục)**: `avnrt`, `cti_flutter`, `af`, `ap`, `outflow_pvc`. Luồng B nên dùng cùng id cho `content/procedures/<id>.json` (hoặc báo để đổi).
- **Phủ theo thủ thuật** (primary / tổng hình có thẻ): avnrt 6/40, cti_flutter 4/19, af 7/23, ap 5/35, outflow_pvc 30/65.
- **Khoảng trống của sách** (không phải lỗi chỉ mục): không có hình riêng về thực quản, cửa tĩnh mạch phổi, mái/thành sau nhĩ trái ngoài hình 4-17; AF chỉ phủ qua 4-1, 4-4, 4-9/4-10, 4-17 và các hình chọc xuyên vách (2-9, 2-10). Đường phụ thành tự do phải/trái hầu như không có hình riêng. Cần nguồn hình khác hoặc chấp nhận dùng mô hình 3D thay hình.
- **Ảnh**: đã trích 161 ảnh (155 hình + 6 trang tiếp nối) vào `atlas/images/`, nguyên vẹn. `caption_full` đã có trong chỉ mục.
- **Giấy phép**: theo chủ dự án (2026-12-20) đã xin phép dùng giáo dục, ghi nguồn một lần trong app (`meta.license.app_credit` cho luồng D/F). Nên lưu văn bản cấp phép; không dùng chuỗi CC BY-NC-ND trừ khi văn bản nêu.
- **Còn mở**: tên `structures[]` cần đối chiếu mesh của luồng E.
- **Lưu ý kỹ thuật cho bước trích ảnh**: ảnh nhúng trong PDF chủ yếu ~725 px rộng (~100 ppi), không có bản độ phân giải cao hơn.

## Luồng F – giao diện
| Hạng mục | Trạng thái |
|---|---|
| `assets/brand/logo_app.png` + bộ icon + `manifest.webmanifest` | xong (logo app mới thay logo Khoa, 2026-12-21; `logo_khoa.png` còn trong repo nhưng không dùng) |
| `css/tokens.css`, `css/app.css` | xong, chủ dự án duyệt sơ bộ 2026-12-20 (chưa merge) |
| `js/theme.js` | xong (màu 3D theo tên mesh) |
| `index.html` (màn hình mở đầu, thanh thủ thuật, khung 3D, thanh công cụ, panel, Giới thiệu) | xong |
| `docs/ui-spec.md` | xong |

## Luồng D – scene 3D
| Hạng mục | Trạng thái |
|---|---|
| Three.js r187 đóng gói tại `js/vendor/three/` (importmap, không build) | xong |
| Mô hình mặc định: `models/heart.glb` của luồng E (46 mesh, 26 marker, ~206k tam giác, chủ dự án duyệt 2026-12-20); `USE_GLB = true` | xong (D, 2026-12-20); thiếu file thì tự dùng tim tạm |
| Tim tạm dựng bằng code (44 mesh, 26 marker, ~75k tam giác), tên theo mục 7; có thêm cấu trúc PVC ngoài RVOT: `aortic_root`, `aortic_cusp_*`, `aortomitral_continuity`, `lv_summit`, `left_bundle_branch` | xong, danh sách ở `docs/mesh-names.md` |
| Camera: kéo/cuộn/chụm/dịch, RAO 30° / LAO 45° / AP, tự xoay, bay mượt, góc mặc định theo thủ thuật | xong |
| Mặt cắt dựng sẵn (bốn buồng, trục ngắn, qua vách liên nhĩ, dọc qua CTI) + thanh trượt + tô đặc stencil; xoay tự do chỉ máy tính | xong; với GLB, `js/anchors.js` tính mặt phẳng từ mốc của mô hình (vòng van ba lá/hai lá, mỏm thất trái, tâm hai nhĩ, hố bầu dục, CTI, IVC); tâm khung nhìn = hộp bao phần tim (bỏ thực quản, thần kinh hoành) hạ 0,6 cm |
| Ẩn/hiện, trong suốt từng cấu trúc; mở thành tự do nhĩ phải dạng cánh cửa | xong |
| Vẽ đặc mặc định: chưa chọn thủ thuật thì không viền, không nhãn; thực quản và thần kinh hoành ẩn (bật ở Lớp) | xong |
| Viền đứt nét + nhãn chỉ cho cấu trúc nguy hiểm của thủ thuật đang chọn (`DANGER_BY_PROC` trong `js/config.js`, hoặc trường `danger` trong JSON); nhãn giữ cỡ ~24 px trên màn hình ở mọi mức zoom, tự ẩn khi chồng lên vị trí đang chọn | xong |
| Chọn thủ thuật: chỉ làm mờ cấu trúc nằm giữa camera và cấu trúc được làm nổi/vị trí triệt đốt (tính lại khi camera dừng, độ mờ ≥ `THEME.dim.opacityCut`); còn lại vẽ đặc; lượt vẽ chiều sâu cho mesh trong suốt để mỗi điểm ảnh chỉ một lớp mờ (theo góp ý E 2026-12-20) | xong |
| Vị trí trong nhĩ phải (AVNRT, CTI, AP vách): mở cửa nhĩ phải, nhìn từ bên phải (`SITE_HINTS` theo bản mẫu E) | xong |
| Vị trí đang chọn: đỏ + viền trắng (`siteSpec(true).halo`); gizmo mặt cắt dùng `THEME.gizmo` | xong |
| Ánh sáng/độ bóng như bản mẫu đã duyệt: đèn bán cầu + đèn chính bám camera + đèn viền; vật liệu MeshPhysical (độ nhám 0,55, clearcoat 0,25) | xong; cường độ ở `LOOK` trong `js/config.js` (xem yêu cầu cho F) |
| Đọc `content/procedures/<id>.json` (draft ẩn trừ `?preview=1`), hình Atlas từ `atlas/atlas-index.json` | xong, thử bằng `tests/fixtures/procedures` |
| Nạp `models/heart.glb` (Draco/meshopt) | xong; GLB khai báo `extras.units = "cm"` thì giữ nguyên toạ độ |
| Hình ngoài Atlas `sites[].extra_figures` (`file`, `title_original`, `caption_original`, `note_vi`, `credit`): nguyên vẹn, chú thích gốc + ghi chú dự án tách riêng + dòng nguồn có liên kết | xong (D, 2026-12-20, theo yêu cầu B4) |
| AF nhìn từ sau trên điện thoại: thực quản/thần kinh hoành mờ hẳn khi chắn tim; nhãn không chồng nhau, không che marker đỏ | xong (D, 2026-12-20, theo B3) |
| Khung nhìn ban đầu của thủ thuật (chủ dự án yêu cầu 2026-12-21): cấu trúc trong `highlight` + vị trí triệt đốt nổi (navy), mọi cấu trúc khác mờ (`THEME.dim.opacity`; có mặt cắt thì không mờ quá `FOCUS_DIM_CUT` = 0,4 trong `config.js`); cấu trúc nguy hiểm giữ màu + viền. Nhãn lúc này chú thích cấu trúc đốt/tiếp cận theo `TARGET_LABELS` (`config.js`, theo thủ thuật; có sẵn `pvc_rvot`, `pvc_non_rvot` cho PR #24); chọn một vị trí thì nhãn chuyển sang cấu trúc nguy hiểm lân cận, cấu trúc khác vẫn mờ. Điện thoại tối đa 3 nhãn | xong (D); `smoke.mjs` 55/55 |
| Marker vị trí triệt đốt (chủ dự án 2026-12-21: quá to, trùng màu navy với cấu trúc nổi): site thường = chấm trắng viền ink, bán kính 0,004 (≈ 0,14 cm, trước 0,0090); site đang chọn vẫn đỏ + viền trắng, 0,0075 (≈ 0,27 cm, trước 0,012); marker khuất sau mô hiện bóng ink. **Sửa tối thiểu `THEME.site` trong `js/theme.js` (luồng F): F xem lại; thêm trường `ghost`** | xong (D); `smoke.mjs` 63/63 |
| Nhãn nguy hiểm trên điện thoại (khung 3D < 600 px) bớt che giải phẫu (2026-12-20): nhãn nhỏ hơn (21 px), hơi trong (0,86), tối đa 3 nhãn (ưu tiên nhãn gần vị trí đang chọn), dạt ra ngoài khối tim, đổi phía hoặc ẩn nếu tràn mép khung. Máy tính giữ nguyên. Kiểu nhãn (màu/viền) vẫn là `THEME.danger.label` của F, không đổi | xong (D) |
| Sửa PVC đường ra trên điện thoại (2026-12-20): mặt cắt mặc định "trục ngắn" giữ phía mỏm nên cắt mất gốc ĐM chủ/RVOT, marker (không bị cắt) lơ lửng. Thêm mặt cắt `aortic-root` "Ngang gốc ĐM chủ" (nhìn từ trên xuống, thấy ba xoang Valsalva, RVOT, xoang ĐM phổi, AMC); cờ `snap`: chọn vị trí thì mặt phẳng tự dịch qua vị trí đó, marker khác bị cắt cùng mô. "Quay lại"/"Đặt lại" đưa camera về nhìn vào mặt cắt như lúc mới chọn thủ thuật | xong (D); `smoke.mjs` thêm 4 mục |
| Kiểm thử tổng thể 5 thủ thuật: `node tests/e2e-all.mjs` | 182/182 đạt trên bản gộp thử; chạy lại trên `main` sau PR #22 (7ac2d43): **188/188 đạt** (máy tính 1440×900 + điện thoại 390×844), `tests/smoke.mjs` 50/50 (GLB) và 50/50 (`MODEL=proc`), không lỗi hay cảnh báo của app; không cần `?preview=1` vì cả 5 thủ thuật đã approved. Xem `docs/test-report-v1.md` mục "Chạy lại trên main" |
| Tự kiểm tra: `node tests/smoke.mjs` (GLB) và `MODEL=proc node tests/smoke.mjs` (tim tạm) | 50/50 đạt cả hai (2026-12-20): máy tính 1440×900 và điện thoại 390×844 cảm ứng; console sạch |

Lưu ý: nhánh D bật `USE_GLB` nhưng chưa chứa `models/heart.glb` (file nằm ở nhánh/PR của E, xếp chồng trên PR D). Mở riêng nhánh D sẽ thấy 404 của `models/heart.glb` rồi app tự dùng tim tạm; hết khi gộp PR của E.

Mã thủ thuật: `avnrt`, `cti_flutter`, `af`, `ap`, `outflow_pvc`. Marker: `site_<…>` (xem `docs/mesh-names.md`).

## Luồng E – mô hình 3D (bản mẫu, chờ duyệt)
| Hạng mục | Trạng thái |
|---|---|
| `models/heart.glb` dựng bằng SDF (`models/src/build_heart.py`): bề mặt liền khối, van + dây chằng, bè cơ, hệ dẫn truyền, mạch vành trong rãnh; 46 mesh (44 tên cũ + `mitral_leaflet`, `tricuspid_leaflet`), 25 marker; 206k tam giác, 3,7 MB | **chủ dự án duyệt hình 2026-12-20**; `USE_GLB = true` (PR #5) |
| Trang xem thử `models/preview/` (hai bảng màu đề xuất `models/preview/palette.js`), ảnh `models/preview/shots/` | xong |
| Nạp vào app (mặc định) | `node tests/smoke.mjs`: 41/43 đạt; 2 mục hỏng chỉ do thiếu ảnh Atlas trên nhánh này (`atlas/` chưa merge từ PR #1), không liên quan mô hình |

## Yêu cầu của E cho luồng D (anh đã duyệt mẫu 2026-12-20, D làm tiếp)
- GLB dùng cm, hệ trục bệnh nhân như tim tạm (`scenes[0].extras.units = "cm"`); loader đã giữ nguyên toạ độ (D, PR #4). Chỉnh `CUTS`/`SITE_HINTS`/`HEART_CENTER` theo `models/src/build-meta.json` (mốc `TV_C`, `MV_C`, `AV`, `CS_OS`, `AVN`, trục mỏm `apex_dir`).
- Mặt cắt bốn buồng gợi ý: mặt phẳng qua `TV_C`, `MV_C` và mỏm (xem `models/preview/index.html`, hàm `setCut('four')`).
- Hiển thị mặc định nên **đặc (không trong suốt)**, chỉ làm mờ khi chọn thủ thuật; viền đứt nét chỉ hiện cho cấu trúc nguy hiểm liên quan thủ thuật đang chọn. Đây là phần chính làm hình "đỡ rối mắt".
- Mesh mới `mitral_leaflet`, `tricuspid_leaflet` cần thêm vào `docs/mesh-names.md`.
- Marker mới `site_avnrt_left_slow` (đường chậm trái, theo yêu cầu luồng B): đặt ở phía nhĩ trái của vòng van hai lá vùng sau vách, cạnh lỗ xoang vành. E đã thêm vào GLB và một dòng trong `docs/mesh-names.md`; D thêm tên vào `SITE_NAMES` trong `js/heart-proc.js` để script sinh danh sách không làm mất dòng này.
- Marker mới (anh P đồng ý 2026-12-20, câu hỏi của B2): `site_ovt_pulmonary_sinus` (xoang Valsalva trái kề của ĐM phổi, ngay trên vòng van ĐM phổi, phía sau–trái) và `site_ovt_ncc` (xoang không vành, cùng cách đặt như LCC/RCC). E đã thêm vào GLB và chạy lại `tests/gen-mesh-names.mjs`; D cần thêm hai tên vào `SITE_NAMES` của `js/heart-proc.js` (cột tim tạm hiện ghi "không").

## Yêu cầu của E cho luồng F (anh đã chọn bảng màu lai, 2026-12-20)
- Anh Phong chọn phương án **lai** (`hybrid` trong `models/preview/palette.js`): ĐM đỏ gạch trầm `#9C4B3E` (ĐM chủ, gốc ĐM chủ, TM phổi, ĐM vành), TM xanh `#6F87B5` (TM chủ, ĐM phổi, xoang vành, TM tim lớn), cơ thất `#D98A78`, thành nhĩ `#E3A291`, van/vòng van `#EFE3C8`, lá van–dây chằng `#F5F1E8`, dẫn truyền `#E6B42E`, mặt cắt `#B8665A`.
- Vị trí triệt đốt đang chọn giữ đỏ thương hiệu `#EE2F51` **kèm viền trắng**; các vị trí khác navy. Đỏ tươi thương hiệu vẫn chỉ dành cho vị trí đang chọn (đỏ gạch của ĐM là màu khác).
- Đề nghị F đưa bảng này vào `js/theme.js` (vai trò theo nhóm tên trong `GROUPS` của `palette.js`) và ghi rõ ngoại lệ mục 6 vào `docs/ui-spec.md`. Cấu trúc liên quan thủ thuật vẫn làm nổi bằng navy.

## Yêu cầu cho luồng D (từ F)
- Gắn renderer vào `#canvas-mount`; đọc sự kiện `ep:*` và dùng `window.EPUI` (mục 7 của `docs/ui-spec.md`).
- Khối script "SHELL" cuối `index.html` hiện do F viết; D chưa chuyển, chỉ thêm importmap và `<script type="module" src="js/app.js">`.
- Màu 3D lấy từ `js/theme.js` (`specFor`, `siteSpec`); không đặt màu trong code scene.

## Đã xử lý yêu cầu của D (2026-12-20)
- `theme.js`: thêm quy tắc `landmark` cho `aortomitral_continuity`, `lv_summit`, `left_bundle_branch`; thêm `THEME.dim.opacityCut` = 0,55. D đã xóa bảng `EXTRA_ROLE` và `DIM_CUT` tạm trong `js/model.js` (dùng `specFor` và `THEME.dim.opacityCut`).
- HTML mặc định đã đổi mã thủ thuật cho khớp luồng A/B: `avnrt`, `cti_flutter`, `af`, `ap`, `outflow_pvc`.
- Cỡ chữ/độ lớn nhãn 3D nguy hiểm: F không yêu cầu thay đổi, D giữ sprite hiện tại.

## Đã xử lý yêu cầu của E: bảng màu lai (2026-12-20)
- `js/theme.js`: màu theo nhóm giải phẫu (`THEME.groups`, `groupOf`), `cap.color` = #B8665A, `site.selected` thêm `halo` trắng, thêm `THEME.gizmo`. `specFor` trả thêm `group`; API cũ giữ nguyên.
- `css/tokens.css`: thêm `--c3d-*` cho chú giải; chú giải HTML liệt kê các nhóm màu; `docs/ui-spec.md` mục 1 và 9 ghi ngoại lệ so với mục 6.
- Việc cho D: dùng `siteSpec(true).halo/haloScale` để vẽ viền trắng; dùng `THEME.gizmo` thay `THEME.roles.valve.color` trong `js/clipping.js` (`tc.setColors`); xem lại màu nền khung 3D khi có GLB của E. **D đã làm (2026-12-20)**; nền khung 3D `--pale` giữ nguyên, hợp với GLB.

## Yêu cầu của D cho luồng F (2026-12-20): đã xử lý
- `js/theme.js`: thêm `THEME.scene.look` (hemi, key, rim, keyOffset, rimLift, roughness, clearcoat, clearcoatRoughness) và `THEME.scene.ground` (#D9CFC9); bỏ cường độ và `fill` cũ của `scene.ambient/key`. D đã đọc sẵn các khóa này nên không cần sửa code; có thể xóa `LOOK` trong `js/config.js` khi tiện.
- Chú giải 3D thu gọn sẵn (bấm nút "Chú giải" ở góc dưới trái để mở), không còn che góc dưới phải của tim.
- `.atlas-note` có kiểu riêng (vạch trái navy 2 px) để tách khỏi chú thích gốc.

## Yêu cầu của D cho luồng B (PVC đường ra)
- `outflow_pvc.json`: đã đổi `"cut"` sang `"aortic-root"`; file này nay được B tách thành năm file `pvc_*` (PR #24), cả năm dùng `aortic-root`. PR #24 (B) tách thành `pvc_rvot` và `pvc_non_rvot` cũng đang để `"cut": "short-axis"`: **đổi cả hai thành `"aortic-root"`** sau khi PR D này merge (mặt cắt trục ngắn giữ phía mỏm, cắt mất RVOT và gốc ĐM chủ). Nếu merge #24 trước thì hai mục tạm không có mặt cắt (preset lạ → không cắt, marker nằm kín trong tim).
- `docs/ui-spec.md` (F): thêm giá trị `aortic-root` vào danh sách `input[name="cut"]` và sự kiện `ep:cut`; D đã thêm radio "Ngang gốc ĐM chủ" vào `index.html`.

- **Góc nhìn ban đầu (nhờ B xem lại `camera`/`cut`/`highlight` từng thủ thuật):** `highlight` quyết định cấu trúc nổi, thứ tự quyết định nhãn nếu thiếu `TARGET_LABELS`. Góc nhìn mặc định hiện lấy `camera` rồi mặt cắt `cut` (mặt cắt thắng khi cả hai có). AVNRT: tam giác Koch và lỗ xoang vành nằm mặt vách của nhĩ phải nên chưa thấy rõ ở bốn buồng; góc đẹp hơn có thể là nhìn từ phải với cánh cửa nhĩ phải mở (như `SITE_HINTS`) – cần anh P chọn góc.

## Yêu cầu của D cho luồng B (cũ)
- Dùng đúng tên mesh/marker trong `docs/mesh-names.md` cho `highlight` và `sites[].marker`. Cần vị trí/mesh mới thì ghi vào đây.
- Thêm `content/procedures/manifest.json` dạng `{"procedures": ["avnrt", "cti_flutter"]}` để app chỉ nạp file có thật.
- Dạng dữ liệu app chấp nhận: `camera` = `"rao30"|"lao45"|"ap"` hoặc `{view, azimuth, elevation, dist, target}`; `cut` = `"four-chamber"|"short-axis"|"transseptal"|"cti"` hoặc `{preset, offset}`; `tips[]`/`pitfalls[]`/`refs[]` = chuỗi hoặc `{text, source, cite}`; `sites[].atlas` = mã hình (vd. `fig_2-19`); trường tùy chọn của vị trí: `name` (tên ngắn trong danh sách), `camera`, `cut`, `door` (true: mở cửa nhĩ phải).
- Trường tùy chọn của thủ thuật: `danger` = danh sách mesh nguy hiểm được viền + gắn nhãn (ghi đè `DANGER_BY_PROC` trong `js/config.js`).
- Chọn `highlight` gọn (cấu trúc mấu chốt, không liệt kê cả buồng tim): phần còn lại bị làm mờ.

## Yêu cầu của D cho luồng E
- GLB đặt tên mesh/marker đúng `docs/mesh-names.md`; mesh đặc phải kín; mảnh hở `extras.capped=false`; `ra_free_wall` có gốc xoay (origin) tại bản lề đứng ở mép sau cửa sổ thành tự do. GLB khai báo `scenes[0].extras.units = "cm"` thì app giữ nguyên toạ độ (hệ trục bệnh nhân của tim tạm); GLB khác được chuẩn hóa tâm/kích thước.

## Yêu cầu cho luồng E
- Tên mesh/marker theo mục 7 của project. `js/theme.js` gán màu theo tên (bảng `RULES`); mesh tên mới cần bổ sung quy tắc ở đó (báo F).

## Việc cần chủ dự án quyết định
- Cấu trúc nguy hiểm được viền + gắn nhãn theo thủ thuật (`DANGER_BY_PROC`, D đề xuất) [CẦN DUYỆT]: AVNRT → nút nhĩ thất, bó His; cuồng nhĩ CTI → RCA; AF → thực quản, thần kinh hoành; đường phụ → nút nhĩ thất, bó His, LCx, RCA; PVC đường ra → thân chung ĐM vành trái, LAD, LCx, RCA, bó His.
- Giữ phần ghi tên "Chủ dự án và người duyệt nội dung chuyên môn: BS V.Phong" trong hộp Giới thiệu không? [CẦN DUYỆT]
- Hộp Giới thiệu ghi "dùng với sự cho phép cho mục đích giáo dục", chưa nêu tên bên cấp phép. Chủ dự án cho biết đã xin được phép; bổ sung tên bên cấp phép nếu muốn. [CẦN DUYỆT]
- Ghi nguồn Atlas một lần ở Giới thiệu, không ghi từng hình (theo chủ dự án 2026-12-20). Dòng nguồn từng hình là tùy chọn.

## Trạng thái thủ thuật (nội dung)
Chưa có (luồng B chưa chạy). App đọc được bản thử `tests/fixtures/procedures/` (nội dung giữ chỗ, không phải chuyên môn).

## Luồng B – nội dung (AVNRT, cuồng nhĩ CTI, PVC đường ra, rung nhĩ)
Quy ước trường JSON: `content/README.md`; kiểm tra: `python3 -I content/tools/validate_content.py atlas/atlas-index.json <danh-sách-mesh>` (0 lỗi trên main, 2026-12-20).
| id | trạng thái | ghi chú |
|---|---|---|
| `avnrt` | approved (chủ dự án duyệt 2026-12-20) | 2 vị trí: `site_avnrt_slow`, `site_avnrt_left_slow`; 6 tip (2 tip kinh nghiệm của chủ dự án); rút gọn theo hướng giải phẫu 2026-12-20 |
| `cti_flutter` | approved (chủ dự án duyệt 2026-12-20) | 1 vị trí: `site_flutter_cti`; 2 tip; rút gọn theo hướng giải phẫu 2026-12-20 |
| `pvc_rvot` | approved (tách từ `outflow_pvc` ngày 2026-12-20, phần ngoài RVOT chia tiếp thành 4 nhóm theo yêu cầu chủ dự án; vị trí giữ nguyên nội dung đã duyệt, `overview`/`name`/`highlight` viết mới, chờ chủ dự án duyệt) | 2 vị trí: `site_ovt_rvot`, `site_ovt_pulmonary_sinus`; 5 tip. Mục 5 trong danh sách. Camera LAO 45°, mặt cắt trục ngắn (giữ như bản cũ) |
| `pvc_aortic_root` | approved (như trên) | 4 vị trí: `site_ovt_lcc`, `site_ovt_rcc`, `site_ovt_ncc`, `site_ovt_lcc_rcc_commissure`; 9 tip. Mục 6. Nguy hiểm: thân chung ĐM vành trái, bó His, nút nhĩ thất |
| `pvc_amc` | approved (như trên) | 1 vị trí `site_ovt_amc`; 2 tip. Mục 7. Nguy hiểm: ĐM mũ |
| `pvc_lv_summit` | approved (như trên) | 1 vị trí `site_ovt_lv_summit`; 2 tip. Mục 8. Nguy hiểm: thân chung, LAD, ĐM mũ |
| `pvc_left_fascicular` | approved (như trên) | 1 vị trí `site_ovt_left_bundle`; 3 tip. Mục 9. Nguy hiểm: bó His, nút nhĩ thất |
| ~~`outflow_pvc`~~ | đã bỏ | `content/procedures/outflow_pvc.json` được tách thành năm file `pvc_*` trên (cả năm dùng `"cut": "aortic-root"` sau khi #25 vào main; phân nhánh trái chỉ thấy gốc bó nhánh trái cạnh His ở mặt cắt này, các phân nhánh sâu trong thất trái không hiện rõ); ghi chú chưa kiểm chứng cũ ở `docs/outflow_pvc-chua-kiem-chung.md` và `docs/reviews/outflow_pvc-review.md` giữ nguyên làm lịch sử |
| `af` | approved (luồng B3, PR #16; chủ dự án duyệt 2026-12-20) | 8 vị trí `site_af_*` có sẵn trong GLB: 4 antrum TM phổi, trần, thành sau, sàn, eo van hai lá; 14 tip (1 tip kinh nghiệm của chủ dự án), tập trung giải phẫu (không có thông số năng lượng, sheath, curve). Nguồn chính: đồng thuận EHRA/HRS/APHRS/LAHRS 2024 (đọc toàn văn, mục 3 "Anatomical considerations") và chú thích Atlas; các bài giải phẫu/CT còn lại mới đối chiếu abstract PubMed. Ghi chú nguồn và chỗ chưa đọc toàn văn: `docs/af-ghi-chu-nguon.md` |
| `ap` | approved (luồng B4, PR #15; chủ dự án duyệt 2026-12-20; đã qua luồng C, `docs/reviews/ap-review.md`) | 6 vị trí `site_ap_*`: thành tự do trái (xuyên vách / ngược dòng ĐM chủ), sau vách trái, sau vách phải, thành tự do phải, giữa vách cạnh His, trước vách phải (chủ dự án yêu cầu bổ sung 2026-12-20; marker `site_ap_anteroseptal` đã có sẵn); 12 tip (đều `tài liệu`), tập trung giải phẫu. Atlas gần như không có hình riêng về đường phụ thành tự do nên dùng hình mốc liên quan (Hình 1-11, 1-20, 2-4, 4-6…). Thêm trường `name` cho từng vị trí. Đã sửa theo góp ý của chủ dự án 2026-12-20 (lời văn tự nhiên; "về phía đáy tim hơn"; bỏ tip LAO ngược dòng và tip chụp mạch vành LCx; giữ vị trí cạnh His). Không còn [CHƯA KIỂM CHỨNG]; số liệu lấy từ abstract PubMed (Birati 2012, Lesh 1993, Sun 2002, Pothineni 2019), chưa đối chiếu toàn văn. |

## Yêu cầu cho luồng khác
- **A (từ B, tách PVC, 2026-12-20)**: `atlas/atlas-index.json` còn dùng mã thủ thuật `outflow_pvc` trong `procedures[]` của 68 hình. Mã này không còn là thủ thuật; app hiện không đọc trường này nên chưa ảnh hưởng. Khi có dịp nên đổi thành một trong `pvc_rvot`, `pvc_aortic_root`, `pvc_amc`, `pvc_lv_summit`, `pvc_left_fascicular` và sửa `atlas/tools/atlas_tags.txt`, `build_atlas_index.py`, `atlas/README.md`.
- **D (từ B, tách PVC, 2026-12-20)**: đã sửa tối thiểu `js/config.js` (`PROCEDURES`, `DANGER_BY_PROC`: `pvc_rvot` → thân chung ĐM vành trái, LAD; các mục còn lại lấy cấu trúc nguy hiểm theo nội dung cạm bẫy của từng vị trí), `tests/smoke.mjs`, `tests/gen-mesh-names.mjs`, `docs/mesh-names.md`, fixtures; và khung dự phòng trong `index.html` (danh sách thật vẫn do `PROCEDURES` dựng). Nhánh sửa hiển thị 3D (tim bị cắt, marker lơ lửng với mặt cắt trục ngắn) nên gộp riêng; nếu D đổi `cut` cho hai thủ thuật này thì sửa trong `content/procedures/pvc_*.json` hoặc báo B.
- (đã xong) marker `site_avnrt_left_slow` (đường chậm trái, hiếm; đặt ở vùng cạnh vách tiền đình van hai lá, phía nhĩ trái). Các tên còn lại trong JSON đã khớp `docs/mesh-names.md` của D (nhánh `claude/project-thread-nk50i7`); nếu chủ dự án bỏ vị trí này thì B sẽ xoá khỏi `avnrt.json`.
- **D**: đọc `camera.view`, `cut`, `tips[].cite` → `refs[]` như mô tả trong `content/README.md`.
- **A**: trong atlas-index, `fig_2-17` và `fig_2-18` gắn cấu trúc `right_phrenic_nerve` nhưng chú thích nguyên văn chỉ nói tới động mạch vành phải; nên đổi sang `rca`.
- **D (từ B3, `af`)**: `af.json` dùng `camera` có `azimuth`/`elevation` (nhìn từ phía sau nhĩ trái; mặc định 180°/12°, chủ dự án đã đồng ý 2026-12-20) cho thủ thuật và từng vị trí; cấu trúc nguy hiểm dùng mặc định `DANGER_BY_PROC.af` (thực quản, thần kinh hoành; chủ dự án quyết không thêm ĐM mũ). Khi xem từ phía sau, thực quản (viền đứt nét) che gần hết giữa nhĩ trái; nếu D thấy khó đọc, có thể làm thực quản trong hơn ở thủ thuật AF. Nhãn "Thần kinh hoành (T)/(P)", "Động mạch mũ", "Thực quản" chồng nhau ở khung điện thoại 390×844.
- **C**: AVNRT và CTI không còn mục `[CHƯA KIỂM CHỨNG]` (định hướng "hiểu giải phẫu" của chủ dự án: bỏ sheath/curve/năng lượng/đường vào). Số liệu còn lại lấy từ abstract PubMed: Kilic 2005, Narayanan 2021, Caldwell 2010, Pothineni 2019, Cosio 1993, Inoue 1998; cần đối chiếu toàn văn nếu C muốn.

- **D/F (từ B4, `ap`)**: cần cơ chế hiển thị hình **ngoài Atlas** trong panel vị trí. Đề xuất: trường tùy chọn `sites[].extra_figures: [{ "id", "file", "title_original", "caption_original" (tiếng Anh nguyên văn của nguồn, hiển thị như chú thích hình Atlas), "note_vi" (giải thích của dự án, tách riêng, ghi rõ không phải chú thích gốc), "credit" }]` (file đặt ở `content/figures/`, hình nguyên vẹn, không phủ lớp), hiển thị như hình Atlas và ghi `credit` ngay dưới hình. Hình đầu tiên (chủ dự án đồng ý dùng, ghi nguồn, 2026-12-20): `content/figures/ap_crux_shivkumar2025.jpg`, sơ đồ "Relative Orientation of the Cardiac Chambers" (Shivkumar 2025, JACC 86(13):1012–1014, Hình 1, The Amara Yad Project – McAlpine Collection), khai báo ở `sites[2].extra_figures` của `ap.json` (`site_ap_right_posteroseptal`). Hiện app chưa đọc trường này; hình giữ nguyên vẹn, hiển thị `credit` dưới hình.

## Đã chốt với chủ dự án (2026-12-20)
- Góc chiếu mặc định (AVNRT RAO 30°, CTI LAO 45°) OK. Giữ đường chậm trái nhưng chỉ nói sơ lược.
- Đã thêm `content/procedures/manifest.json` cho D.

## Câu hỏi cho chủ dự án
- Đã thêm 2 tip `source: "kinh nghiệm"` của anh P (tìm His bằng catheter đốt ở RAO 30°/LAO 30°, rồi quặp nhẹ và kéo xuống, ra sau) vào `site_avnrt_slow`. Cần luồng C ghi nhận đây là kinh nghiệm, không phải tài liệu.

## Luồng C – rà soát (2026-12-20)
- Đã rà soát `avnrt`, `cti_flutter`, `outflow_pvc` (trạng thái `draft`) trên `main`: `docs/reviews/avnrt-review.md`, `docs/reviews/cti_flutter-review.md`, `docs/reviews/outflow_pvc-review.md`. Mỗi file có bảng nhận định | kết luận | nguồn | đề xuất sửa, kèm mục "Việc anh cần quyết".
- Kết quả: không có nhận định sai; số liệu khớp Atlas, PubMed và toàn văn Cheung 2019. Có chỗ cần sửa diễn đạt (AVNRT 3, CTI 1, PVC 13); chủ dự án đã chốt: "xoang Valsalva lá vành…" cho xoang ĐM chủ, viết lại câu nút nhĩ thất, giữ tip kinh nghiệm AVNRT và các tiêu chí ECG kèm "theo Atlas" và hai tiêu chí ECG còn **[CHƯA KIỂM CHỨNG]** (PVC phân nhánh vs cơ nhú; R đồng pha ở rìa hai lá của LV summit).
- Luồng C không sửa file nội dung. Luồng B/B2 áp dụng đề xuất sau khi chủ dự án duyệt; chuyển `approved` chỉ khi chủ dự án xác nhận.

## Luồng C – rà soát đợt 4 (2026-12-20)
- Đã rà soát `af` (PR #16) và `ap` (PR #15), trạng thái `draft`: `docs/reviews/af-review.md`, `docs/reviews/ap-review.md`. Không sửa file nội dung.
- AF: không có nhận định sai; 7 mục cần sửa diễn đạt/nhất quán (F3, F6, F10, F27, F32, F54, F57); 1 tip kinh nghiệm (LIPV) không kiểm chứng được. Cần B3 thêm `fig_2-14` vào `atlas[]` của `site_af_ripv_antrum`.
- AP: số liệu khớp nguồn; 3 mục cần sửa diễn đạt (P16, P22, P24). bài Shivkumar 2025 (hình crux): chủ dự án xác nhận truy cập mở, dùng kèm ghi nguồn; C không tìm thấy trên PubMed, B4 đối chiếu PDF gốc; chú thích gốc của hình cần là nguyên văn tiếng Anh, tách khỏi phần giải thích.
- **D**: xác nhận app đọc `extra_figures`, `name` và `camera` theo vị trí (trường ngoài schema mục 8).
- Chuyển `approved` chỉ khi chủ dự án xác nhận.

## Luồng F – chế độ Tổng quan (2026-12-21, chủ dự án chốt phương án B) – cần luồng D nối logic 3D
F đã dựng khung giao diện (HTML/CSS/EPUI, xem `docs/ui-spec.md` mục 11, thử bằng `?ui-demo=overview|structure|overview-cut|overview-door`). Chip mặt cắt, thanh trượt, nút mở nhĩ phải dùng lại `ep:cut`, `ep:cut-offset`, `ep:door` nên đã chạy với D hiện có. **Việc của D** (`js/*.js`, không sửa file F):
1. Nghe `ep:overview`: trả cảnh về nguyên vẹn (bỏ làm nổi/mờ, bỏ mặt cắt, đóng cửa nhĩ phải, về góc AP), gọi `EPUI.setCut('none')`, `EPUI.setDoor(false)`, `EPUI.setPeel({step: 0})`, `EPUI.setStageLabels([])`. Khi app mở xong cũng vào trạng thái này (nay là mặc định), gọi `EPUI.renderStructures(nhóm, null)` với nhóm: Buồng tim, Van tim, Mạch lớn, Mạch vành, Hệ dẫn truyền, Mốc nhĩ phải (mockup `/mnt/project-files/f-overview/`). `selectProcedure` hiện đã gọi `EPUI.selectProcedureItem` nên giao diện tự sang chế độ thủ thuật.
2. Chọn cấu trúc: nghe `ep:select-structure {id}` và bấm trực tiếp trên mô hình (raycast mesh, như `pickSite`) → làm nổi navy, làm mờ phần còn lại (cơ chế `setHighlight` + `setFocusDim`), gọi `EPUI.showStructure({...})` và `EPUI.setStageLabels` (chiếu tâm mesh ra toạ độ CSS của `#viewport`; nhãn nguy hiểm/thủ thuật chỉ hiện ở chế độ thủ thuật). Nghe `ep:back-to-overview` để bỏ làm nổi. Gom mesh theo cấu trúc (vd. "Van hai lá" = `mitral_annulus` + `mitral_leaflet`; tên mesh/marker theo `docs/mesh-names.md`).
3. Bóc lớp: nghe `ep:peel {step, steps}`, ẩn/hiện mesh theo bước và gọi `EPUI.setPeel({step, steps, label})`. Đề xuất 4 bước (CẦN DUYỆT với chủ dự án): 1 bỏ mạch lớn và tiểu nhĩ, 2 bỏ thành tự do nhĩ phải, 3 bỏ hai nhĩ (nhìn từ trên thấy các vòng van), 4 chỉ van và hệ dẫn truyền.
4. Khung nhìn tim ở chế độ Tổng quan phải chừa đáy cho `#toolbar-overview` (máy tính cao ~80 px, điện thoại ~52 px phía trên bảng trượt) để không che mỏm tim; `updateInset` hiện chỉ tính cho điện thoại.
5. Gọi `EPUI.setCut(preset, offset)` và `EPUI.setDoor(open)` mỗi khi D tự đổi mặt cắt/cửa (vd. `syncCutUI`), để chip/nút khớp.
6. Nội dung chú giải từng cấu trúc (tên, vị trí, thủ thuật liên quan, cấu trúc nguy hiểm) cần luồng B soạn (câu khẳng định, nguồn) và chủ dự án duyệt; chưa có. Đề xuất `content/structures.json` (luồng B).

## Luồng D – chế độ Tổng quan: đã nối logic 3D (2026-12-21, nhánh xếp chồng PR #28)
Làm theo danh sách việc của luồng F ở mục trên. Mới: `js/overview.js` (logic), `js/structures.js` (dữ liệu: nhóm cấu trúc, các bước bóc lớp), `loadStructureTexts` trong `js/content.js`, nối trong `js/app.js`; `model.setFocusDim(on, dimDanger)` (mờ cả mạch vành/nút/His không được chọn); khối kiểm thử "Tổng quan" trong `tests/smoke.mjs` (PC + điện thoại), dữ liệu thử `tests/fixtures/structures.json`.
- **Vào Tổng quan** (`ep:overview`, và khi mở app): cảnh nguyên vẹn, góc AP, bỏ làm nổi/mặt cắt/cửa/bóc lớp/nhãn; `EPUI.setCut/setDoor/setPeel/setStageLabels` được gọi để giao diện khớp (kể cả khi D tự đổi mặt cắt/cửa). 33 cấu trúc trong 8 nhóm (F đề xuất 6; D thêm "Mốc thất và gốc ĐM chủ" cho AMC và LV summit, "Lân cận tim" cho thực quản và thần kinh hoành).
- **Chọn cấu trúc**: từ danh sách (`ep:select-structure`) hoặc bấm trên mô hình (tia bỏ qua phần bị cắt; bấm ra ngoài thì bỏ chọn; con trỏ bàn tay khi rê chuột). Cấu trúc nổi navy, mọi thứ còn lại mờ (kể cả mạch vành); cấu trúc nguy hiểm được chọn (nút nhĩ thất, His, mạch vành, thực quản, thần kinh hoành) giữ màu nhóm kèm viền đứt nét. Camera bay tới cấu trúc (giữ nguyên hướng nhìn, trừ TM phổi, nhĩ trái, xoang vành, thực quản nhìn từ phía sau); đang có mặt cắt thì không đổi camera. Nhãn nối: cấu trúc đang chọn (đậm) và, trên máy tính, các buồng tim lân cận nhìn thấy được; ẩn khi camera đang chuyển động, hiện lại khi dừng. Điện thoại chỉ nhãn cấu trúc đang chọn. "Liên quan thủ thuật" tự suy ra từ `highlight` và `danger` của các thủ thuật đang hiển thị.
- **Bóc lớp** (`ep:peel`): 4 bước đúng đề xuất của F, dữ liệu ở `PEEL_STEPS` (đổi bước chỉ cần sửa mảng này). Bước 3 và 4 camera bay nhìn từ trên xuống; về dưới bước 3 thì về AP. Chọn cấu trúc đang bị bóc thì tự trả lớp lại; bóc mất hết cấu trúc đang chọn thì bỏ chọn. Bảng Lớp đồng bộ.
- **Mở nhĩ phải** ở Tổng quan: camera bay sang nhìn từ bên phải bệnh nhân (cùng góc như khi chọn vị trí trong nhĩ phải), đóng cửa thì về AP; đang có mặt cắt hoặc đã bóc lớp thì giữ camera.
- **Chừa đáy khung 3D**: `updateInset` trừ thanh công cụ Tổng quan (máy tính ~80 px, điện thoại ~52 px trên bảng trượt) ở cả hai khung nhìn; đo: đáy tim cách thanh công cụ 54 px (PC) và 110 px (ĐT).
- Tham số URL mới để xem thử/kiểm thử: `?structure=<mã>`, `?peel=<0-4>`, `?structures=<đường dẫn json>`.

**Việc còn mở**
- **B (nội dung chú giải cấu trúc)**: chưa có nội dung thật. Panel hiện tên cấu trúc, danh sách mesh gồm trong cấu trúc và dòng "Chú giải chi tiết đang được soạn". Đề xuất file `content/structures.json`: `{"status": "draft", "structures": {"<mã>": {"title": "câu khẳng định", "text": "...", "danger": "...", "kicker": "tuỳ chọn", "status": "approved|draft"}}}`; mã cấu trúc ở `js/structures.js` (33 mã: ra, la, rv, lv, tv, mv, av, pv, ao, pa, svc, ivc, pvs, cs, gcv, left_main, lad, lcx, rca, av_node, his, lbb, koch, cti, eustachian, crista, fossa, ias, cs_ostium, amc, lv_summit, esophagus, phrenic). App chỉ nạp file khi `content/procedures/manifest.json` có thêm `"structures": true` (tránh 404 khi chưa có file). Mục draft chỉ hiện với `?preview=1`.
- **Chủ dự án duyệt**: (1) 4 bước bóc lớp và tên bước; (2) nhóm cấu trúc và tên ngắn trong danh sách; (3) có giữ nhãn các buồng tim kèm khi chọn van/hệ dẫn truyền/mốc không; (4) camera tự bay khi chọn cấu trúc.
- Marker vị trí triệt đốt không hiện ở Tổng quan (đúng thiết kế); chưa có chọn nhiều cấu trúc cùng lúc.


## Luồng B – chú giải 33 cấu trúc chế độ Tổng quan (2026-12-21, nhánh xếp chồng PR #30)
- Mới: `content/structures.json` (33 mã khớp `js/structures.js`, `"status": "draft"`: chỉ hiện với `?preview=1`), `docs/structures-ghi-chu-nguon.md` (nguồn từng chú giải), và `"structures": true` trong `content/procedures/manifest.json` để app nạp file (trả lời mục "Việc còn mở – B" của luồng D ở trên; panel không còn dòng "đang được soạn" khi xem trước).
- Schema đúng đề xuất của D: `title` (câu khẳng định ≤ 120 ký tự), `text` (một đoạn), `danger` (tuỳ chọn). Không dùng `kicker`.
- Nội dung chỉ dùng lại giải phẫu và trích dẫn đã có trong 9 thủ thuật đã duyệt; không thêm nguồn mới, không có số liệu mới. Một số câu mô tả cơ bản chưa dẫn nguồn riêng, liệt kê trong file ghi chú nguồn.
- Kiểm tra: `node tests/smoke.mjs` (tim tạm) 101/101 đạt; chụp panel PC và ĐT với `?preview=1&structure=<mã>` hiển thị đúng.
- **Việc còn mở**: anh P duyệt chuyên môn rồi chuyển `status` sang `approved` (PR riêng); C có thể rà soát bảng nguồn nếu cần.

## Yêu cầu D → F: nhãn chú giải bị chìm khi nằm trên cấu trúc đang làm nổi (2026-12-21) – ĐÃ XỬ LÝ
Anh P báo trên điện thoại: nhãn "ĐM chủ" (chữ navy) chìm vào cấu trúc đang làm nổi cũng navy. Lỗi nằm ở CSS (`.stage-label`, `.label-lines` trong `css/app.css`, luồng F), D chỉ đưa toạ độ nên đã ghi yêu cầu; luồng F đã vá ở PR #34 (viền trắng quanh chữ và đường nối, chỉ dùng token `--white`). Không còn việc mở.


## Luồng F – menu màn hình mở đầu, bỏ dòng Khoa (2026-12-21)
Theo yêu cầu anh P: màn hình home bỏ dòng Khoa/Bệnh viện (dự án cá nhân); thay nút "Bắt đầu" bằng menu 4 mục (Mô hình tim chung, Thủ thuật triệt đốt, Tài liệu tham khảo, Thông tin app); Giới thiệu ghi "BS Đặng Việt Phong, Khoa Rối loạn nhịp và Điện sinh lý tim, Bệnh viện Đại học Y Hà Nội".
- Đổi ở khung HTML + khối SHELL của `index.html`, `css/app.css`, `docs/ui-spec.md` mục 1 và 4. Không đổi file của D.
- **Không cần D làm gì thêm**: menu chỉ gọi lại `startApp()`, `EPUI.showOverview()` và phát `ep:start`, `ep:overview` đã có. Sự kiện mới `ep:home` (về màn hình menu chính) hiện chưa ai bắt; app 3D giữ nguyên trạng thái, vào lại bằng menu.
- Hộp "Tài liệu tham khảo" tự đọc `content/procedures/manifest.json` và từng `<id>.json` (chỉ đọc, `textContent`); không có file tổng hợp mới.
- Nút `#btn-start` và `#btn-about-splash` đã bỏ; `tests/` chỉ dùng `?splash=0` nên không ảnh hưởng.

**Cập nhật 2026-12-21 (F, PR menu v2)**: theo anh P, menu home đổi thành MỘT nút "Menu" navy, bấm mới thả danh sách 4 mục (bản đầu hiện cả 4 ô ngay). Thêm `?v=20261221b` vào hai liên kết CSS trong `index.html` để trình duyệt/PWA trên điện thoại không giữ `app.css` cũ (ảnh anh P chụp cho thấy các ô hiện như nút mặc định vì CSS cũ). Khi sửa CSS lần sau, đổi số `v`.

## Luồng B – dịch rút gọn chú thích Atlas, trường `caption_vi` (2026-12-21, chờ chủ dự án duyệt)
- Chủ dự án xác nhận đã xin phép tác giả cho cả việc dịch (ghi đè giới hạn "không dịch chú thích" ở mục 9 hướng dẫn dự án). Yêu cầu: dịch **rút gọn**, dễ hiểu cho fellow mới, không dịch nguyên văn.
- `atlas/atlas-index.json` (file của luồng A, thêm theo yêu cầu của điều phối): mỗi hình có thêm `caption_vi` ngay sau `caption_full`; `caption_full` tiếng Anh giữ nguyên. 155/155 hình (98 hình đang được nội dung dùng). `meta.caption_vi_status = "approved"` (chủ dự án duyệt 2026-12-21).
- File duyệt: `duyet-noi-dung/atlas-caption-vi.md` trong thư mục dự án (bảng 155 hình, danh sách thuật ngữ mới [CẦN DUYỆT], 1 điểm nghi lỗi in ở hình 5-31).
- **Yêu cầu cho luồng D/F (hiển thị)**: `js/content.js` `figuresFor()` hiện chỉ trả `caption_full`. Cần thêm `caption_vi` vào đối tượng hình và hiển thị bản tiếng Việt kèm nhãn "Bản dịch rút gọn của dự án" (không trình bày như chú thích gốc), chú thích gốc tiếng Anh vẫn hiện (có thể thu gọn). Kiểu chữ/nhãn do F đặt trong `css/`. Đã `approved`, được phép bật hiển thị.

## Luồng D – hiển thị `caption_vi` (2026-12-21, nhánh xếp chồng PR #37 của B; sửa theo anh P)
Xử lý yêu cầu D/F ở mục "Luồng B – dịch rút gọn chú thích Atlas". Theo anh P: khi bản dịch được bật thì **chỉ hiện bản tiếng Việt**, bỏ chú thích gốc tiếng Anh và bỏ nhãn "Bản dịch rút gọn của dự án"; việc chú thích là bản dịch rút gọn được ghi trong hộp Giới thiệu. `figuresFor()` (`js/content.js`) trả `caption` = `caption_vi` (kiểu `.atlas-orig` sẵn có, không cần CSS mới), dòng "Hình x-y, tr. z" giữ nguyên, ảnh nguyên vẹn.
- Bật khi `atlas-index.json` có `meta.caption_vi_status = "approved"`, hoặc ở `?preview=1`. Chưa approved: bản công khai vẫn hiện chú thích gốc tiếng Anh nguyên văn (không có bản dịch nào được hiện khi chưa duyệt).
- **Yêu cầu cho luồng F (hộp Giới thiệu, `index.html` dòng ~325)**: thêm một câu ngay sau câu "Hình được hiển thị nguyên vẹn, không cắt và không vẽ thêm lên ảnh.", ví dụ: "Chú thích dưới mỗi hình Atlas là bản dịch rút gọn của dự án (đã được tác giả cho phép), không phải bản dịch nguyên văn." [CẦN DUYỆT câu chữ]. D không sửa `index.html` ngoài phần logic.
- **B** chuyển `caption_vi_status` sang `approved` (anh P đã duyệt bản dịch) thì bản công khai mới hiện bản dịch; nên chuyển cùng lúc F thêm câu ở hộp Giới thiệu để không có hình nào hiện bản dịch mà app chưa ghi chú.
- Kiểm thử: `tests/smoke.mjs` 6 mục (chưa approved → chú thích gốc, xem trước và approved → chỉ tiếng Việt, không nhãn, PC + điện thoại, hình nguyên vẹn, console sạch); ảnh `docs/screenshots/d-pc-chu-thich-viet.png`, `d-mb-chu-thich-viet.png`.

## Luồng F – ghi chú bản dịch rút gọn trong hộp Thông tin app (2026-12-21, nhánh xếp chồng PR #38)
Xử lý yêu cầu của D ở mục "Luồng D – hiển thị `caption_vi`". Hộp Thông tin app, mục "Hình giải phẫu thật", thêm ngay sau câu "Hình được hiển thị nguyên vẹn…": "Chú thích dưới mỗi hình là bản dịch rút gọn của dự án (đã được tác giả cho phép), không phải bản dịch nguyên văn; chú thích gốc tiếng Anh có trong sách." [CẦN DUYỆT câu chữ]. Cụm "đã được tác giả cho phép" của câu mẫu đã được giữ: anh P xác nhận (2026-12-21) đã xin phép cả việc dịch, với yêu cầu dịch rút gọn cho dễ hiểu với fellow mới. Khi B chuyển `caption_vi_status` sang `approved`, câu này đã sẵn sàng.

## Luồng D – song ngữ Việt/Anh (2026-12-22)
| Hạng mục | Trạng thái |
|---|---|
| Nút **VI \| EN** góc trên trái màn hình chính (`#lang-vi`, `#lang-en`, `.lang-toggle` trong `css/app.css`); mặc định tiếng Việt; nhớ lựa chọn (`localStorage` `ep-lang`); `?lang=en\|vi` | xong |
| Chữ giao diện (HTML tĩnh, panel, thanh công cụ, menu, Thông tin app, Tài liệu, thông báo lỗi), tên thủ thuật/cấu trúc/bước bóc lớp, tên cấu trúc 3D, nhãn nguy hiểm | xong: `js/i18n.js`, `js/i18n-en.js`, `js/labels-en.js`; khóa dịch là chuỗi tiếng Việt, thiếu thì hiện tiếng Việt |
| Chú thích hình Atlas: tiếng Anh = chú thích gốc nguyên văn (`caption_full`), nguồn "Figure x, p. y"; tiếng Việt như cũ | xong |
| Nội dung chuyên môn bản Anh: file phủ `content/procedures/en/<id>.json`, `content/en/structures.json`, khai báo trong `manifest.json` → `"en"`; chưa có file nào thật (chờ luồng B), ghép theo `marker`/`id`/thứ tự, thiếu thì hiện tiếng Việt, `draft` chỉ hiện `?preview=1` | cơ chế xong, đã thử bằng fixture; quy ước ở `docs/i18n.md`, kiểm tra bằng `python3 -I content/tools/validate_en.py` |
| Kiểm thử | `node tests/check-i18n.mjs` (độ phủ), `node tests/i18n-e2e.mjs` (51/51, máy tính + điện thoại), `tests/smoke.mjs` tiếng Việt 107/107 |

**Yêu cầu cho luồng B**: dịch nội dung theo `docs/i18n.md` mục 2 (bản phủ, mỗi thủ thuật một PR riêng như thường lệ). **Việc dành cho F (đã sửa tại D theo đề nghị của điều phối)**: thêm `.lang-toggle` vào `css/app.css`, bọc chữ legend/Thông tin app bằng `<span data-i18n>`, thêm `data-i18n`/`data-i18n-attr` khắp `index.html`, đổi link CSS sang `?v=20261222a`.

## Luồng B – bản tiếng Anh của nội dung (2026-12-22, PR #44, anh P duyệt và cho xuất bản 2026-12-22)
- Đã dịch 9 thủ thuật (`content/procedures/en/*.json`) và 33 chú giải cấu trúc (`content/en/structures.json`), khai báo ở `manifest.json` → `"en"`. Tất cả `"status": "draft"` (chỉ `?preview=1`); `python3 -I content/tools/validate_en.py` không lỗi.
- Ghi chú dịch, các chỗ tiếng Việt mơ hồ cần anh P xác nhận: `docs/i18n-en-ghi-chu.md`.
- D đã hỗ trợ `extra_figures[].credit` ở bản phủ (PR #43); bản Anh của credit hình crux đã thêm ở `ap`.
- Anh P đã duyệt: tất cả file `en/` và `content/en/structures.json` ở `"status": "approved"`, hiện công khai khi bật tiếng Anh.

## Luồng D – đếm lượt truy cập bằng GoatCounter (2026-12-22, chờ chủ dự án duyệt)
- Trang thống kê: https://thitavipho.goatcounter.com/ (mã `thitavipho`). Mã nằm ở `js/analytics.js` (hằng `ENDPOINT`); nạp tách rời từ `js/app.js` bằng `import()` nên bị chặn/mất mạng thì app vẫn chạy, không lỗi.
- Lượt xem trang: đếm tự động khi nạp (đường dẫn không kèm chuỗi truy vấn). Sự kiện (mỗi mục một lần cho mỗi lượt mở trang): `tong-quan`, `thu-thuat/<id>`, `vi-tri/<marker>`, `cau-truc/<id>`. Trong GoatCounter cần tick "Events" ở các dòng này nếu hiện lẫn với trang (nhóm Event nằm ở mục riêng của bảng thống kê).
- Không đếm: trình duyệt tự động (`navigator.webdriver`: Playwright, mọi `tests/*.mjs`), `?preview`, `?content`, `?ui-demo`, `?model`, `?counter=0`, `file://`, localhost (GoatCounter tự bỏ qua).
- Kiểm thử: `node tests/analytics.mjs http://localhost:8765` (chặn mọi yêu cầu tới GoatCounter, dùng bản giả; không gửi gì lên trang thật).
- Luồng F: thêm mục "Thống kê truy cập" vào hộp Thông tin app (`#about` trong `index.html`), cần F xác nhận câu chữ.

## Luồng D – chạm cấu trúc để hiện chú giải khi xem thủ thuật (2026-12-24)
- `overview.pickTip(ndc)` (js/overview.js) dùng lại `structureAt` của Tổng quan; `app.js` gọi khi bấm không trúng marker. Chú giải ở đầu panel (`#panel-tip`) + một nhãn nối trên 3D; camera, thủ thuật, vị trí, mặt cắt không đổi.
- Chạm tay không kéo (dưới 6 px) mới tính là chạm; kéo xoay không hiện chú giải. Trỏ chuột lên cấu trúc đổi con trỏ thành bàn tay.
- **Nhờ F rà**: khối `#panel-tip` + `.panel-tip`/`.tip-title` trong `css/app.css`, quy tắc `.label-layer` không còn ẩn ở chế độ thủ thuật (xem `docs/ui-spec.md` mục 11b). D đã thêm tối thiểu để tính năng chạy; F có thể đổi kiểu, giữ nguyên id.
- Kiểm thử: 4 mục mới trong `tests/smoke.mjs` (chạm → chú giải + nhãn, nút đóng, chạm ra ngoài, chọn vị trí tự đóng).

## Luồng E – sửa đường đi ĐM mũ và TM tim lớn (2026-12-24, đã merge, PR #45)
- Lỗi (anh P phát hiện): `lcx` và `great_cardiac_vein` vắt lên trên tiểu nhĩ trái. Nguyên nhân: `build_heart.py` chiếu hai mạch lên mặt khối đã hợp cả tiểu nhĩ.
- Sửa: hai mạch nằm trong rãnh nhĩ thất trái, dưới tiểu nhĩ trái (Atlas, Hình 1-21). Nửa xa của `cs` cũng được đưa về rãnh để nối liền với TM tim lớn. Tên mesh và marker không đổi; marker dời ≤ 0,11 mm.
- Ảnh trước/sau: `docs/screenshots/e-lcx-truoc-sau.png`.

## Luồng E – sửa 8 chỗ sai giải phẫu trên mô hình tim (2026-12-24, chờ chủ dự án duyệt)
Soát cả mô hình bằng số đo và hình Atlas, chủ dự án chọn sửa cả 8 mục. Ảnh trước/sau: `docs/screenshots/e-giai-phau-truoc-sau-1-4.png`, `docs/screenshots/e-giai-phau-truoc-sau-5-8.png`.

| # | Sửa | Trước → sau |
|---|---|---|
| 1 | `rspv` áp vào `svc`; `phrenic_nerve` bên phải đi sát trước RSPV | RSPV–SVC 2,5 → 0,1 cm; thần kinh–RSPV 4,4 → 0,3 cm |
| 2 | `eustachian_ridge` về bờ trước lỗ IVC | 12% chiều dài CTI tính từ vòng van → đầu IVC |
| 3 | Vòng van và lá van ba lá nằm trong thành tim | nhô ra ngoài 2,4 mm → 0 |
| 4 | `cs_ostium` hạ thấp; `av_node`, `his_bundle` đi ngang phía trên | LAO: lỗ xoang vành 3,0 → 3,8 giờ; His 3,2 → 2,4 giờ |
| 5 | `lspv` kề `laa` | 1,6 → 0,2 cm |
| 6 | `site_ovt_rvot` sang thành tự do, kề LAD | cách LAD 2,0 → 0,4 cm |
| 7 | `rca` đi mềm trong rãnh nhĩ thất, dưới tiểu nhĩ phải | hết gập góc |
| 8 | Đoạn xuống của `aorta` tách khỏi `lspv` | 0,02 → 1,0 cm |

- Marker dời theo (cm): `site_ovt_rvot` 1,8; `site_ovt_left_bundle` 1,4 (vẫn ở gốc bó nhánh trái, gốc này dời theo bó His); `site_af_rspv_antrum` 1,2; `site_af_lspv_antrum` 1,0; `site_avnrt_slow` 0,5; `site_ap_right_posteroseptal` 0,4; ba marker CTI và `site_ap_midseptal` 0,1–0,2. Các marker còn lại không đổi (≤ 0,04).
- Tên mesh và marker không đổi. Kiểm thử trên main đã có PR #45, #46: smoke 111/111, e2e 212/212, console sạch.
- Còn lại: mảnh đánh dấu `crista_terminalis` bị đứt thành vài mảnh (có từ trước, chưa sửa).
