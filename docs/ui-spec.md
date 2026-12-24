# Đặc tả giao diện – EP Heart Atlas 3D

Luồng F sở hữu: `docs/ui-spec.md`, `css/tokens.css`, `css/app.css`, `js/theme.js`, khung `index.html`, `assets/brand/`.
Luồng D dùng các id/class và sự kiện dưới đây, **không tự đặt màu, font, bố cục**. Cần đổi giao diện → ghi yêu cầu vào `docs/STATUS.md`.

Xem nhanh giao diện với dữ liệu giữ chỗ: chạy server tĩnh rồi mở `index.html?ui-demo=site` (các giá trị: `collapsed`, `procedure`, `site`, `site-full`, `cut`, `layers`, `legend`, `menu`). Ảnh chụp mẫu: `docs/screenshots/`.

## 1. Nguyên tắc

- Nhận diện HMU tối giản + assertion–evidence (Alley): nền trắng, không gradient, không hoạ tiết, không bóng đổ, không kính mờ, bo góc ≤ 6 px, căn trái (chỉ màn hình mở đầu căn giữa).
- **Logo: dùng logo app** (`assets/brand/logo_app.png`: tim + điện tâm đồ + ống thông, do chủ dự án cung cấp 2026-12-21), chỉ ở màn hình mở đầu và hộp "Giới thiệu". Không ghi tên Khoa/Bệnh viện ở màn hình mở đầu (dự án cá nhân của chủ dự án, 2026-12-21); tên tác giả, Khoa và Bệnh viện chỉ nằm trong hộp "Thông tin app". Không dùng logo Bệnh viện (dự án riêng của Khoa); `logo_khoa.png` không còn được tham chiếu.
- **Icon cài ra màn hình chính**: `manifest.webmanifest` (standalone, theme navy, nền trắng, đường dẫn tương đối cho GitHub Pages), `assets/brand/` gồm `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` (180), `icon-192/512.png`, `icon-maskable-192/512.png` (logo thu về ~58% để nằm trong vùng an toàn). Tỉ lệ (2026-12-21, anh P: vòng tim hơi bé): icon `any` và apple-touch-icon để vòng tim rộng ~90% cạnh; icon `maskable` vừa trong vùng an toàn của Android (hình tròn đường kính 80%, vòng tim rộng ~71%). Dựng lại từ `logo_app.png` bằng cách cắt sát nét rồi đặt giữa nền trắng.
- Màu **chỉ** lấy từ `css/tokens.css`. Màu vật liệu 3D **chỉ** lấy từ `js/theme.js`.
- Ngoại lệ có chủ đích (chủ dự án chọn bảng màu **lai** cho tim 3D, 2026-12-20): giải phẫu 3D tô màu như mô hình giảng dạy (động mạch đỏ gạch trầm, tĩnh mạch xanh, cơ tim hồng). Điều này thay cho "3D tông trung tính nhạt" ở mục 6 ban đầu. Giao diện 2D (HTML) không đổi.
- Đỏ (`--red`): dải thương hiệu, vạch đỏ ngắn trên tiêu đề panel, và **một** điểm nhấn mỗi màn hình (vị trí triệt đốt đang chọn trên 3D). Không dùng đỏ cho nút, cảnh báo hay trạng thái khác.
- `--gray` chỉ đặt trên nền trắng (4,8:1). Trên nền `--pale` (khung 3D) dùng `--ink`.
- Không emoji, icon trang trí, ảnh stock, thẻ lưới đều nhau, "stat" khổng lồ, ô chú thích nền màu, badge.

## 2. Token (`css/tokens.css`)

| Nhóm | Biến | Giá trị |
|---|---|---|
| Màu | `--navy` `--red` `--white` `--ink` `--gray` `--light` `--pale` | #00387B · #EE2F51 · #FFFFFF · #1F2937 · #6B7280 · #E5E7EB · #F3F5F9 |
| Font | `--font` | Arial, Helvetica, sans-serif |
| Cỡ chữ | `--fs-body` 16 (điện thoại 15) · `--fs-caption` 14 · `--fs-small` 13 · `--fs-source` 12 · `--fs-title` 22 (điện thoại 20) · `--fs-h1` 34 (điện thoại 28) | |
| Khoảng cách | `--sp-1…7` | 4 · 8 · 12 · 16 · 24 · 32 · 48 px |
| Hình khối | `--radius` 4 px · `--line` 1 px · `--focus` 2 px | |
| Vùng bấm | `--tap` 44 px (điện thoại) · `--tap-pc` 36 px | |
| Bố cục | `--topbar-h` 52 · `--sidebar-w` 288 · `--panel-w` 400 · `--sheet-collapsed` 96 · `--sheet-half` 52dvh | |

Điểm ngắt: **máy tính ≥ 900 px**, điện thoại < 900 px (thiết kế chuẩn 390 × 844).

## 3. Bố cục

### Máy tính (1440 × 900)
```
┌───────────────────────────────────────────────────────────────┐
│ EP Heart Atlas 3D                                  (#topbar) │
│═══ dải xanh + dải đỏ mảnh (.brand-rule) ═════════════════════│
│ THỦ THUẬT   │ [RAO30][LAO45][AP]        [Tự xoay][Đặt lại] │ Tiêu đề = câu  │
│ 1 AVNRT     │                                              │ khẳng định     │
│ 2 Cuồng nhĩ │          khung 3D  (#viewport)               │ Hình Atlas +   │
│ 3 Rung nhĩ  │                                              │ nguồn          │
│ 4 Đường phụ │ [Mặt cắt][Lớp][Chú giải]                     │ Giải phẫu…     │
│ 5 PVC       │                                              │ Tip & trick…   │
│ #procedure-nav            #stage                   #panel (400 px)         │
└───────────────────────────────────────────────────────────────┘
```
Thanh trái 288 px dạng mục lục sách (số thứ tự, tên đậm, mô tả xám). Mục đang chọn: vạch navy 3 px bên trái, tên navy.

### Điện thoại (390 × 844)
- Khung 3D phủ toàn màn hình. Đầu trang: tên app (trái) + nút **Thủ thuật** (phải, ≥ 44 px) mở danh sách thả xuống (cùng `#procedure-nav`).
- Thanh công cụ nổi, 2 hàng, nút ≥ 44 px: hàng 1 góc chiếu (RAO 30° · LAO 45° · AP); hàng 2 Tự xoay · Đặt lại · Mặt cắt · Lớp · Chú giải. Mặt cắt, Lớp, Chú giải mở bảng nhỏ dưới thanh công cụ. Trên máy tính ba nút này nằm góc dưới trái khung 3D và bảng mở lên phía trên.
- Panel nội dung là bảng trượt từ dưới lên, **3 nấc**: `collapsed` (96 px, chỉ hiện tiêu đề 2 dòng), `half` (52 % chiều cao), `full` (đến dưới đầu trang). Bấm hoặc kéo tay nắm `#panel-handle` để đổi nấc. Khi chọn thủ thuật, panel tự lên `half`.
- Kéo xoay mặt cắt tự do **không** có trên điện thoại (`.only-desktop`).

## 4. Màn hình mở đầu (`#splash`)
Căn giữa, theo slide tiêu đề: logo app (nhỏ) → **EP HEART ATLAS 3D** (viết hoa, navy, đậm) → vạch đỏ ngắn → câu mô tả → **một nút Menu duy nhất** (`#btn-home-menu`, navy, chữ trắng, cỡ như nút chính lớn, kèm ba gạch; bấm mới thả danh sách `#home-list`: thẻ trắng, viền mảnh, vạch navy đầu thẻ, bốn dòng có số thứ tự, tên đậm navy + mô tả xám, mỗi dòng cao ≥ 56 px; Esc, bấm ra ngoài hoặc chọn mục thì đóng) → ghi chú "mô hình minh họa giản lược". Không có dòng Khoa/Bệnh viện, không có nút "Bắt đầu". Dải xanh + đỏ ở chân màn hình. Bỏ qua bằng `?splash=0` (dùng khi phát triển).
Bốn mục menu (id → việc làm): `#home-overview` "Mô hình tim chung" → vào app ở chế độ Tổng quan (`ep:start` + `ep:overview`); `#home-procedures` "Thủ thuật triệt đốt" → vào app, điện thoại mở sẵn menu thủ thuật, máy tính đưa tiêu điểm vào danh sách thủ thuật; `#home-refs` "Tài liệu tham khảo" → hộp `#refs-dialog`; `#home-about` "Thông tin app" → hộp `#about`.
Trong app: luôn có nút **‹ Trang chính** (`#btn-home`) ở đầu thanh trên cùng, ở mọi chế độ (Tổng quan, thủ thuật, vị trí, mặt cắt) trên máy tính và điện thoại (điện thoại ẩn chữ tên app để nhường chỗ); bấm vào là về màn hình menu chính và phát `ep:home`. Mở app luôn vào màn hình menu chính trước (trừ `?splash=0`/`?ui-demo` dùng khi phát triển); chân thanh trái có hai liên kết `#btn-refs` "Tài liệu tham khảo" và `#btn-about` "Thông tin app".
Hộp `#refs-dialog`: danh sách gộp mọi `refs[]` của các thủ thuật trong `manifest.json` (chỉ nội dung `approved`, thêm `draft` khi `?preview=1`; bỏ trùng; sắp theo tên tác giả); các hình Atlas gộp thành một mục sách; liên kết PubMed (PMID) hoặc DOI. Giao diện dùng chung kiểu với hộp Giới thiệu.

## 5. Thành phần và trạng thái

| Thành phần | Mặc định | Hover | Đang chọn / bật | Focus | Vô hiệu |
|---|---|---|---|---|---|
| `.btn` (nút công cụ) | nền trắng, viền `--light`, chữ navy đậm 14 px | viền navy | `aria-pressed="true"` / `aria-expanded="true"`: nền navy, chữ trắng | viền navy 2 px, cách 2 px | chữ/viền nhạt (do trình duyệt) |
| `.btn-primary` | nền navy, chữ trắng | độ mờ 0,9 | | như trên | |
| `.toc-item` (thủ thuật, vị trí) | vạch trái trong suốt | vạch trái `--light` | `aria-current="true"`: vạch trái navy, tên navy | như trên | |
| `.link-btn` | chữ navy gạch chân | | | | |
| Checkbox/radio/range | `accent-color: navy`, nhãn bấm được | | | | slider mờ khi chưa có mô hình hoặc "Không cắt" |
| Panel | 3 trạng thái: `#panel-empty` → `#panel-procedure` → `#panel-site` | | | | |
| Bản nháp (`?preview=1`) | `.toc-draft` "Bản nháp" chữ xám nghiêng; dòng cảnh báo ở chân thanh trái | | | | |

Mục `draft` không hiện khi không bật `?preview=1` (D lọc trước khi gọi `EPUI`).

## 6. Id và class DOM (hợp đồng cho D)

| Id / class | Vai trò |
|---|---|
| `#splash`, `#btn-start`, `#btn-about-splash` | màn hình mở đầu |
| `#app` | khung ứng dụng (`hidden` đến khi bấm Bắt đầu) |
| `#topbar`, `#btn-menu`, `#menu-current` | đầu trang, nút menu thủ thuật (điện thoại) |
| `#procedure-nav`, `#procedure-list` | thanh chọn thủ thuật; mỗi mục `button[data-procedure="<id>"]` |
| `#stage` > `#viewport` | khung 3D; `#viewport[data-ready="true"]` khi mô hình đã nạp |
| **`#canvas-mount`** | **D gắn renderer/canvas vào đây** (đã `position:absolute; inset:0`) |
| `#viewport-placeholder` | chữ giữ chỗ, ẩn bằng `EPUI.setReady(true)` |
| `#view-state` | dòng "Góc chiếu: …" |
| `#toolbar`; `#toolbar-views` (`button[data-view]`), `#toolbar-actions` (`#btn-autorotate`, `#btn-reset-view`), `#toolbar-tools` (`#btn-cut`, `#btn-layers`, `#btn-legend`) | thanh công cụ |
| `#popover-cut`: `input[name="cut"]` (`none` `four-chamber` `short-axis` `transseptal` `cti`), `#cut-slider`, `#cut-free` (`.only-desktop`) | mặt cắt |
| `#popover-layers`: `#layer-list`, `#ra-door` | lớp, mở thành tự do nhĩ phải |
| `#legend` | chú giải, **thu gọn sẵn** trên cả máy tính và điện thoại; mở bằng `#btn-legend` (bảng nhỏ nền trắng, viền mảnh) để không che mô hình |
| `#panel` (`data-sheet="collapsed|half|full"`), `#panel-handle`, `#panel-body` | panel nội dung |
| `#panel-empty`, `#panel-procedure`, `#panel-site` | ba trạng thái panel |
| `#proc-kicker` `#proc-title` `#proc-overview` `#site-list` | thủ thuật; mỗi vị trí `button[data-site="<marker>"]` |
| `#site-kicker` `#site-title` `#site-figures` `#site-anatomy` `#site-approach` `#site-tips` `#site-pitfalls` `#site-refs` `#btn-back` | vị trí triệt đốt |
| `#about` | hộp Giới thiệu |
| `.only-desktop`, `.only-mobile`, `.visually-hidden` | tiện ích |

Danh sách thủ thuật trong HTML là mặc định (khớp mục 4); D có thể thay bằng `EPUI.renderProcedureList(...)` khi đọc `content/procedures/*.json`.

## 7. Hợp đồng sự kiện và `window.EPUI`

Giao diện phát `CustomEvent` trên `document`, D lắng nghe:

| Sự kiện | `detail` |
|---|---|
| `ep:start` | |
| `ep:select-procedure` | `{id}` |
| `ep:select-site` | `{id}` (= tên marker, ví dụ `site_avnrt_slow`) |
| `ep:back-to-procedure` | |
| `ep:view` | `{view}`: `rao30`, `lao45` hoặc `ap` |
| `ep:autorotate` | `{on}` |
| `ep:reset-view` | |
| `ep:cut` | `{preset}`: `none`, `four-chamber`, `short-axis`, `transseptal`, `cti` |
| `ep:cut-offset` | `{value: 0…1}` |
| `ep:cut-free` | `{on}` (chỉ máy tính) |
| `ep:layer` | `{id, visible}` hoặc `{id, opacity}` |
| `ep:door` | `{open}` |
| `ep:sheet` | `{state}` |

D đẩy dữ liệu vào giao diện qua `window.EPUI` (chỉ ghi `textContent`, không `innerHTML`):

| Hàm | Dùng để |
|---|---|
| `renderProcedureList(items, activeId)` | `items: [{id, name, sub, number?, draft?}]` |
| `selectProcedureItem(id)` | đánh dấu mục đang chọn |
| `showEmpty()` · `showProcedure(p)` · `showSite(s)` | đổi trạng thái panel (xem dạng dữ liệu bên dưới) |
| `setActiveView(view)` | tô nút góc chiếu + dòng "Góc chiếu" |
| `renderLayers(layers)` | `layers: [{id, name, visible, opacity, danger?}]` |
| `setReady(on)` | mô hình đã nạp: ẩn chữ giữ chỗ, bật thanh trượt mặt cắt, `#cut-free`, `#ra-door` |
| `setSheet(state)` | `collapsed|half|full` (điện thoại) |

```js
showProcedure({ kicker, title, overview, sites: [{ id /*marker*/, name, sub }] })
showSite({ kicker, title, anatomy, approach, tips: [], pitfalls: [], refs: [],
           figures: [{ src, alt, caption /*chú thích gốc, nguyên văn*/, source? /*tùy chọn: số hình, trang*/, link?, linkText? }] })
```
Khối script "SHELL" ở cuối `index.html` hiện do F viết (hành vi khung, không có logic 3D). Khi D nhận bàn giao có thể chuyển nguyên khối sang `js/ui-shell.js` và ghi vào `docs/STATUS.md`.

## 8. Panel: assertion–evidence

Thứ tự trong `#panel-site` (bằng chứng trước, lời giải thích sau):
1. Liên kết "Quay lại thủ thuật", dòng nhỏ tên thủ thuật/vị trí.
2. **Tiêu đề = câu khẳng định** (≤ 120 ký tự, 22 px đậm, navy), có vạch đỏ ngắn phía trên. Không dùng tên chủ đề ("Tổng quan", "Điểm chính").
3. Hình Atlas (nguyên vẹn) + chú thích gốc + ghi nguồn. Góc nhìn 3D tương ứng chính là khung 3D bên cạnh (máy tính) hoặc phía sau bảng (điện thoại).
4. Giải phẫu liên quan, Cách tiếp cận: đoạn văn ngắn.
5. Tip & trick, Cạm bẫy: **chỉ** hai mục này được dùng gạch đầu dòng.
6. Tài liệu: danh sách đánh số, chữ 12 px.

### Hình Atlas
- Chủ dự án đã xin được phép dùng Atlas cho mục đích giáo dục (xác nhận trong thread luồng A, 2026-12-20): được trích hình và chú thích. **Nguồn ghi một lần trong hộp Giới thiệu**, không bắt buộc ghi nguồn đầy đủ ở từng hình. Điều chỉnh so với mục 9 của project instructions (CC BY-NC-ND 4.0 không còn là căn cứ; bên cấp phép: [CẦN DUYỆT]).
- `<figure class="atlas-figure">`: ảnh hiển thị nguyên vẹn (`width:100%; height:auto`), không cắt, không bo, không lớp HTML/CSS phủ lên ảnh, không nhãn/mũi tên đè lên, không ghép hình (các điều này chủ dự án chưa nới).
- `<figcaption>`: chú thích gốc tiếng Anh nguyên văn (`.atlas-orig`); với hình ngoài Atlas, ghi chú tiếng Việt của dự án (`note`) là `.atlas-note`: vạch trái navy 2 px, chữ ink 14 px, nằm dưới chú thích gốc để không lẫn với nó; dòng `.atlas-source` (12 px xám) là **tùy chọn**, nên chỉ ghi số hình và trang (ví dụ "Hình 3-6, tr. 52") để dễ đối chiếu sách. D chỉ truyền `source` khi có.
- Chú thích của dự án đặt trên mô hình 3D hoặc trong văn bản panel, không đặt trên ảnh.

## 9. Màu 3D (`js/theme.js`)

ES module, không phụ thuộc Three.js: `THEME`, `roleOf(tênMesh)`, `groupOf(tênMesh)`, `specFor(tênMesh, {highlighted, dimmed})`, `siteSpec(selected)`, `DANGER_LABELS`, `hex(n)`.

**Vai trò** (`roleOf`) quyết định hành vi: `danger` (viền đứt nét + nhãn), mesh hở/kín, v.v. **Nhóm** (`groupOf`) quyết định màu. Bảng lai (khớp `--c3d-*` trong `tokens.css` cho chú giải):

| Nhóm | Màu | Mesh |
|---|---|---|
| `ventricle` | #D98A78 | thất trái, thất phải, RVOT |
| `atrium` | #E3A291 | nhĩ, tiểu nhĩ, thành tự do nhĩ phải, vách liên nhĩ |
| `artery` | **#9C4B3E** đỏ gạch trầm | ĐM chủ, gốc ĐM chủ, TM phổi, ĐM vành |
| `vein` | #6F87B5 | TM chủ, ĐM phổi, xoang vành, TM tim lớn, lỗ xoang vành |
| `valve` · `leaflet` | #EFE3C8 · #F5F1E8 | vòng van, vùng liên tục ĐM chủ–hai lá · lá van, xoang Valsalva |
| `conduction` | #E6B42E | nút nhĩ thất, bó His, bó nhánh trái |
| `landmark` · `ridge` | #E8AE9A · #CF7E6C | tam giác Koch, CTI, hố bầu dục, LV summit · gờ Eustachian, mào tận |
| `esophagus` · `nerve` | #D8B89A · #E2C866 | thực quản · thần kinh hoành |

| Trạng thái | Màu |
|---|---|
| Cấu trúc liên quan thủ thuật đang chọn (`highlighted`) | **navy** #00387B (trừ cấu trúc nguy hiểm: giữ màu nhóm + viền) |
| Vị trí triệt đốt đang chọn (`siteSpec(true)`) | **đỏ thương hiệu #EE2F51 + viền trắng** (`halo`, `haloScale`); đỏ tươi chỉ dành cho vị trí này |
| Vị trí triệt đốt còn lại | navy |
| Cấu trúc nguy hiểm (`outline`) | viền ink nét đứt + nhãn trắng viền ink; không dùng đỏ |
| Làm mờ (`dim.opacity` · `dim.opacityCut`) | 0,25 · 0,55 khi đang có mặt cắt |
| Mặt cắt tô đặc (`cap.color`) | #B8665A |
| Tay nắm xoay mặt cắt (`gizmo`) | navy / ink / xám navy, không đỏ |
| Nền khung 3D | #F3F5F9 (`--pale`) |

Mesh tên lạ rơi vào nhóm/vai trò `other`. E/D thêm tên mesh mới bằng quy tắc ở `GROUP_RULES` / `RULES` trong file (ghi vào `docs/STATUS.md`), không gán màu nơi khác.

## 10. Tự kiểm tra của F (ghi tại PR)
Màu chỉ từ tokens (không còn mã hex/rgba trong `app.css` và `index.html`); không gradient/bóng đổ/blur; bo góc ≤ 6 px; tương phản AA (quét tự động chữ hiện ra ở cả 2 khung nhìn); vùng bấm ≥ 44 px trên điện thoại; logo chỉ ở màn hình mở đầu và Giới thiệu; đỏ ≤ 1 điểm nhấn mỗi màn hình ngoài các dấu hiệu thương hiệu; console không lỗi.

## 11. Chế độ Tổng quan (chủ dự án chốt phương án B, 2026-12-21)

Mặc định khi mở app và khi chưa chọn thủ thuật. `#app[data-mode="overview"|"procedure"]` (và `data-sheet` giống `#panel`) quyết định phần giao diện nào hiện. Mockup: `/mnt/project-files/f-overview/` (thư mục dự án).

**Bố cục**: thanh trái có mục **Tổng quan · Giải phẫu tim** (`#btn-overview`, đang chọn mặc định) trên danh sách thủ thuật. Khung 3D có `#toolbar-overview` ở cuối: hàng "Mặt cắt" (5 chip `[data-ov-cut]`, bấm lại để bỏ cắt) và hàng "Mở và bóc" (`#btn-ov-door` mở cửa nhĩ phải, bóc lớp `#btn-peel-back` / `#peel-steps` / `#btn-peel-next`, thanh trượt `#ov-cut-slider`, Lớp, Chú giải). Máy tính: nút Mặt cắt/Lớp/Chú giải cũ ẩn ở chế độ này. Điện thoại: một hàng chip cuộn ngang đặt ngay trên bảng trượt (theo `data-sheet`, ẩn ở nấc toàn màn hình), Lớp/Chú giải ở hàng nút phía trên, thanh trượt mặt cắt nằm trong panel (`#ov-cut-slider-m`, `.only-mobile`).

**Chọn cấu trúc**: bấm trên mô hình 3D hoặc trong danh sách nhóm ở panel (`#ov-groups`, `button[data-structure]`) → cấu trúc sáng navy, phần còn lại mờ (D, theo cơ chế làm nổi sẵn có), panel chuyển `#panel-structure`: tiêu đề là câu khẳng định, giải thích ngắn, "Liên quan thủ thuật" (bấm để vào thủ thuật), "Cấu trúc nguy hiểm lân cận". Nhãn nối vào cấu trúc là chú thích trực tiếp, không khung (`#label-layer`): `EPUI.setStageLabels` nhận điểm chiếu từ D và tự xếp nhãn ra lề trái/phải (điện thoại: nhãn của cấu trúc đang chọn nằm phía trên điểm), xếp dọc để không chồng nhau. Đỏ không dùng ở chế độ này.

**Sự kiện mới** (ngoài `ep:cut`, `ep:cut-offset`, `ep:door`, `ep:layer` dùng lại nguyên): `ep:overview {}` (về Tổng quan, D trả cảnh về nguyên vẹn), `ep:select-structure {id}`, `ep:back-to-overview {}`, `ep:peel {step, steps}` (bước bóc lớp, 0 = nguyên vẹn).

**EPUI mới**: `showOverview({kicker?, title?, text?})` · `renderStructures([{name, items:[{id, name}]}], activeId?)` · `showStructure({id, kicker, title, text, related:[{id /*mã thủ thuật*/, name, sub?}], danger?})` · `setStageLabels([{id, text, sub?, px, py, selected?, side?}])` (px, py: toạ độ CSS trong `#viewport`; gọi lại sau mỗi lần camera dừng; truyền `[]` để xoá) · `setCut(preset, offset?)` · `setDoor(open)` · `setPeel({step, steps?, label?})` · `setMode('overview'|'procedure')`. `showEmpty()` nay đồng nghĩa `showOverview()`. `selectProcedureItem(id)` tự chuyển sang chế độ thủ thuật.

Xem thử: `?ui-demo=overview | structure | overview-cut | overview-door` (nội dung giữ chỗ, nhãn dùng toạ độ giả).

## 11b. Chú giải nhanh khi chạm cấu trúc lúc xem thủ thuật (thêm bởi luồng D, 2026-12-24) [F cần rà kiểu]
Đang xem một thủ thuật hay một vị trí, chạm (điện thoại) hoặc bấm (máy tính) vào cấu trúc bất kỳ trên tim 3D (không phải marker) thì hiện chú giải của cấu trúc đó, nhãn mặc định của thủ thuật vẫn giữ. Dùng lại nội dung `content/structures.json` (và bản `en/`) của chế độ Tổng quan; chạm ra ngoài tim, bấm "✕ Đóng chú giải", chọn vị trí hoặc thủ thuật khác thì đóng.
- DOM: `#panel-tip.panel-tip` (đầu `#panel-body`, trên các trạng thái panel): `#btn-tip-close`, `#tip-kicker` (nhóm · tên), `#tip-title` (câu khẳng định, `.tip-title`, không có vạch đỏ để màn hình chỉ có một điểm nhấn đỏ), `#tip-text`, `#tip-danger-wrap` > `#tip-danger`. Điện thoại: tự nâng bảng lên nấc nửa màn hình; nấc thu gọn ẩn khối này.
- Nhãn nối vào cấu trúc trên 3D: dùng lại `EPUI.setStageLabels` (một nhãn `selected`); `.label-layer` nay cũng hiện ở chế độ thủ thuật.
- EPUI mới: `showStructureTip({kicker, name, title, text, danger})` · `hideStructureTip()`; sự kiện `ep:close-tip`.

## 12. Chuyển ngôn ngữ Việt / Anh (thêm bởi luồng D, 2026-12-22)
Nút **VI | EN** (`.lang-toggle` > `#lang-vi`, `#lang-en`, `aria-pressed` cho ngôn ngữ đang dùng) nằm ở góc trên trái màn hình mở đầu, ngoài `.splash-inner`; kiểu nút `.btn.lang-btn` (≥ 44 px trên điện thoại); không có ở màn hình trong app. Chữ HTML tĩnh gắn `data-i18n` / `data-i18n-attr`; chữ do JS dựng dùng `EPI18N.t()`. Chi tiết và quy ước dịch: `docs/i18n.md`. Sự kiện `ep:lang {lang}` phát khi đổi ngôn ngữ. Khi thêm chữ mới vào khung HTML: gắn `data-i18n` và thêm bản Anh vào `js/i18n-en.js`.
