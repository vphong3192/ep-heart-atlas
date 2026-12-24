/* ==========================================================================
   EP HEART ATLAS 3D – bản tiếng Anh của chữ giao diện (luồng D)
   Khóa = chuỗi tiếng Việt đúng như trong index.html / js/*.js (khoảng trắng thừa được gộp). Chỗ có {tên} là chỗ thay giá trị.
   Chuỗi chưa có ở đây thì app hiện tiếng Việt. Kiểm tra độ phủ: node tests/check-i18n.mjs. Quy ước: docs/i18n.md.
   Tên cấu trúc 3D (danh sách lớp, nhãn): js/labels-en.js. Nội dung chuyên môn (thủ thuật, chú giải cấu trúc): content/.../en/ (docs/i18n.md).
   ========================================================================== */
EPI18N.add('en', {
  /* ---- Trang <head> ---- */
  'EP Heart Atlas 3D – Giải phẫu tim ứng dụng cho triệt đốt': 'EP Heart Atlas 3D – Applied heart anatomy for catheter ablation',
  'Mô hình tim 3D minh họa vị trí triệt đốt cho fellow điện sinh lý tim.': '3D heart model showing ablation sites, for cardiac electrophysiology fellows.',

  /* ---- Màn hình chính (home) ---- */
  'Giải phẫu tim ứng dụng cho thủ thuật triệt đốt, dành cho fellow điện sinh lý': 'Applied heart anatomy for catheter ablation, for electrophysiology fellows',
  'Menu': 'Menu',
  'Mô hình tim chung': 'General heart model',
  'Cắt, mở, bóc lớp và gọi tên cấu trúc bên trong': 'Cut, open, peel layers and name the structures inside',
  'Thủ thuật triệt đốt': 'Ablation procedures',
  'AVNRT, cuồng nhĩ CTI, rung nhĩ, đường phụ, PVC': 'AVNRT, CTI-dependent flutter, atrial fibrillation, accessory pathways, PVCs',
  'Tài liệu tham khảo': 'References',
  'Danh sách bài báo và sách dùng trong nội dung': 'Articles and books used in the content',
  'Thông tin app': 'About this app',
  'Tác giả, nguồn hình Atlas, lưu ý sử dụng': 'Author, Atlas figure credits, notes on use',
  'Mô hình tim là minh họa giản lược, đúng quan hệ không gian giữa các cấu trúc, không thay thế hướng dẫn lâm sàng.':
    'The heart model is a simplified illustration. It keeps the spatial relationships between structures right and does not replace clinical guidance.',
  'Menu chính': 'Main menu',
  'Logo EP Heart Atlas 3D: quả tim, điện tâm đồ và ống thông': 'EP Heart Atlas 3D logo: a heart, an ECG trace and a catheter',
  'Logo EP Heart Atlas 3D': 'EP Heart Atlas 3D logo',

  /* ---- Thanh trên, danh sách thủ thuật ---- */
  'Trang chính': 'Home',
  'Về trang chính': 'Back to home',
  'Thủ thuật': 'Procedures',
  'Tổng quan': 'Overview',
  'Giải phẫu tim': 'Heart anatomy',
  'Danh sách thủ thuật': 'Procedure list',
  'Chế độ xem trước: đang hiện cả nội dung bản nháp.': 'Preview mode: draft content is shown too.',

  /* ---- Thanh công cụ khung 3D ---- */
  'Công cụ khung 3D': '3D view tools',
  'Góc chiếu': 'Projection',
  'Điều khiển camera': 'Camera controls',
  'Tự xoay': 'Auto-rotate',
  'Đặt lại': 'Reset',
  'Về góc mặc định của thủ thuật': 'Back to the default view of this procedure',
  'Mặt cắt, lớp, chú giải': 'Cut plane, layers, legend',
  'Mặt cắt': 'Cut plane',
  'Lớp': 'Layers',
  'Chú giải': 'Legend',
  'Công cụ tổng quan': 'Overview tools',
  'Mặt cắt dựng sẵn': 'Preset cuts',
  'Bốn buồng': 'Four-chamber',
  'Trục ngắn': 'Short axis',
  'Qua vách liên nhĩ': 'Transseptal',
  'Dọc qua CTI': 'Along the CTI',
  'Gốc ĐM chủ': 'Aortic root',
  'Ngang gốc ĐM chủ': 'Across the aortic root',
  'Không cắt': 'No cut',
  'Mở và bóc': 'Open and peel',
  'Mở nhĩ phải': 'Open RA',
  'Bóc lớp': 'Peel layers',
  'Bóc lớp ›': 'Peel ›',
  'Trả lại một lớp': 'Put back one layer',
  'Vị trí mặt cắt': 'Cut position',
  'Kéo xoay mặt cắt tự do (chuột)': 'Drag to rotate the cut plane freely (mouse)',
  'Lớp cấu trúc': 'Structure layers',
  'Danh sách cấu trúc sẽ hiện khi mô hình 3D được nạp.': 'The list of structures appears once the 3D model has loaded.',
  'Mở thành tự do nhĩ phải (dạng cánh cửa)': 'Open the right atrial free wall (door style)',
  'Góc chiếu: {v}': 'Projection: {v}',
  'Độ trong suốt: {name}': 'Opacity: {name}',
  'Đã bóc {a} trên {b} lớp': '{a} of {b} layers peeled',
  'Chưa bóc lớp': 'No layers peeled',
  'Mô hình tim 3D: kéo để xoay, cuộn hoặc chụm để phóng to': '3D heart model: drag to rotate, scroll or pinch to zoom',

  /* ---- Chú giải màu ---- */
  'Cơ tâm thất': 'Ventricular myocardium',
  'Thành nhĩ': 'Atrial wall',
  'Động mạch chủ, tĩnh mạch phổi, động mạch vành': 'Aorta, pulmonary veins, coronary arteries',
  'Tĩnh mạch chủ, động mạch phổi, xoang vành': 'Vena cavae, pulmonary artery, coronary sinus',
  'Van và lá van': 'Valves and leaflets',
  'Nút nhĩ thất, bó His, bó nhánh trái': 'AV node, His bundle, left bundle branch',
  'Cấu trúc liên quan thủ thuật (navy)': 'Structures relevant to the procedure (navy)',
  'Vị trí triệt đốt đang chọn': 'Selected ablation site',
  'Cấu trúc nguy hiểm (viền đứt nét + nhãn): nút nhĩ thất/His, thực quản, động mạch vành, thần kinh hoành':
    'Dangerous structures (dashed outline + label): AV node/His, esophagus, coronary arteries, phrenic nerve',
  '(P)': '(R)', '(T)': '(L)',

  /* ---- Panel nội dung ---- */
  'Nội dung giải phẫu': 'Anatomy content',
  'Kéo hoặc bấm để đổi kích thước bảng nội dung': 'Drag or tap to resize the content panel',
  'Chọn một thủ thuật để xem vị trí triệt đốt trên mô hình tim': 'Choose a procedure to see the ablation sites on the heart model',
  'Camera sẽ xoay về góc chiếu phù hợp, cấu trúc liên quan được làm nổi bật và các vị trí triệt đốt thường gặp hiện lên mô hình.':
    'The camera turns to a suitable projection, related structures are highlighted, and the usual ablation sites appear on the model.',
  'Tổng quan · Tim nguyên vẹn': 'Overview · Intact heart',
  'Chọn một cấu trúc trên mô hình hoặc trong danh sách để xem tên, vị trí và liên quan thủ thuật':
    'Select a structure on the model or from the list to see its name, location and relevance to procedures',
  'Dùng mặt cắt dựng sẵn, bóc lớp hoặc mở thành tự do nhĩ phải để nhìn vào bên trong tim.':
    'Use a preset cut, peel layers or open the right atrial free wall to look inside the heart.',
  'Chọn cấu trúc': 'Select a structure',
  '‹ Quay lại tổng quan': '‹ Back to overview',
  '✕ Đóng chú giải': '✕ Close note',
  'Liên quan thủ thuật': 'Relevance to procedures',
  'Cấu trúc nguy hiểm lân cận': 'Dangerous neighboring structures',
  'Vị trí triệt đốt': 'Ablation sites',
  '‹ Quay lại thủ thuật': '‹ Back to procedure',
  'Giải phẫu liên quan': 'Relevant anatomy',
  'Cách tiếp cận': 'Approach',
  'Tip & trick': 'Tips & tricks',
  'Cạm bẫy': 'Pitfalls',
  'Tài liệu': 'References',
  'Thủ thuật {n}': 'Procedure {n}',
  'bản nháp': 'draft',
  'Bản nháp': 'Draft',
  'kinh nghiệm': 'experience-based',
  'cấu trúc liên quan': 'related structure',
  'cấu trúc nguy hiểm lân cận': 'dangerous neighboring structure',
  'Gồm: {list}. Chú giải chi tiết đang được soạn.': 'Includes: {list}. A detailed explanation is being written.',
  'Nội dung thủ thuật này đang chờ chủ dự án duyệt nên chưa hiển thị.': 'The content for this procedure is awaiting review and is not shown yet.',
  'Nội dung thủ thuật này đang được soạn.': 'The content for this procedure is being written.',
  'Hình': 'Figure',
  'tr.': 'p.',
  '[Hình Atlas giữ chỗ]': '[Atlas figure placeholder]',
  'Trình duyệt này không bật được WebGL nên chưa hiện được mô hình 3D.': 'This browser cannot start WebGL, so the 3D model cannot be shown.',
  'Không khởi tạo được cảnh 3D:': 'Could not initialize the 3D scene:',

  /* ---- Hộp Giới thiệu và Tài liệu tham khảo ---- */
  'EP Heart Atlas 3D là công cụ học giải phẫu cho thủ thuật triệt đốt': 'EP Heart Atlas 3D is a tool for learning the anatomy behind ablation procedures',
  'Tác giả và người duyệt nội dung chuyên môn: BS Đặng Việt Phong, Khoa Rối loạn nhịp và Điện sinh lý tim, Bệnh viện Đại học Y Hà Nội.':
    'Author and reviewer of the clinical content: Dr. Dang Viet Phong, Department of Arrhythmia and Cardiac Electrophysiology, Hanoi Medical University Hospital.',
  'Mô hình 3D': '3D model',
  'Mô hình minh họa giản lược: đúng quan hệ không gian giữa các cấu trúc, không chính xác từng milimét. Nguồn và giấy phép mô hình:':
    'A simplified illustrative model: the spatial relationships between structures are right, but it is not accurate to the millimeter. Model sources and licenses:',
  'Hình giải phẫu thật': 'Real anatomic figures',
  'Hình và chú thích giải phẫu thật được trích từ Tung R, Mori S, Shivkumar K.': 'The real anatomic figures and captions are taken from Tung R, Mori S, Shivkumar K.',
  'Cardiotext Publishing; 2024, dùng với sự cho phép cho mục đích giáo dục. Hình được hiển thị nguyên vẹn, không cắt và không vẽ thêm lên ảnh. Chú thích dưới mỗi hình là bản dịch rút gọn của dự án (đã được tác giả cho phép), không phải bản dịch nguyên văn; chú thích gốc tiếng Anh có trong sách.':
    'Cardiotext Publishing; 2024, used with permission for educational purposes. Figures are shown intact, without cropping or anything drawn over them. In English mode the caption under each figure is the original caption from the book; in Vietnamese mode it is the project\'s shortened Vietnamese translation (permitted by the authors), not a literal translation.',
  'Thống kê truy cập': 'Usage statistics',
  'App đếm số lượt truy cập và các thủ thuật, vị trí, cấu trúc được mở, để biết nội dung nào được dùng nhiều. Dùng GoatCounter: không cookie, không theo dõi cá nhân.':
    'The app counts visits and which procedures, sites and structures are opened, to see which content is used most. It uses GoatCounter: no cookies, no tracking of individuals.',
  'Lưu ý sử dụng': 'Notes on use',
  'Nội dung dùng cho đào tạo, không thay thế guideline hay đánh giá lâm sàng từng người bệnh. Nội dung chưa được duyệt hiển thị ở chế độ bản nháp chỉ khi bật xem trước.':
    'The content is for training. It does not replace guidelines or the clinical assessment of an individual patient. Content that has not been reviewed is shown as a draft only when preview is switched on.',
  'Đóng': 'Close',
  'Tài liệu tham khảo của các thủ thuật': 'References for the procedures',
  'Đang tải danh sách…': 'Loading the list…',
  'Tung R, Mori S, Shivkumar K. Atlas of Interventional Electrophysiology. Cardiotext Publishing; 2024. Dùng {n} hình, ghi số hình và trang ở từng vị trí.':
    'Tung R, Mori S, Shivkumar K. Atlas of Interventional Electrophysiology. Cardiotext Publishing; 2024. {n} figures used, with the figure number and page given at each site.',
  '{n} tài liệu, sắp theo tên tác giả. Mỗi vị trí đốt có danh sách riêng ở cuối panel.':
    '{n} references, sorted by author name. Each ablation site also has its own list at the bottom of the panel.',
  'Chưa có tài liệu để hiển thị.': 'No references to show yet.',
  'Không tải được danh sách tài liệu.': 'Could not load the reference list.',

  /* ---- Tên thủ thuật (js/config.js) ---- */
  'Nhịp nhanh vòng vào nút nhĩ thất: triệt đốt đường chậm': 'AV nodal reentrant tachycardia: slow pathway ablation',
  'Cuồng nhĩ phụ thuộc CTI': 'CTI-dependent atrial flutter',
  'Eo tĩnh mạch chủ dưới–van ba lá': 'Cavotricuspid isthmus',
  'Rung nhĩ (AF)': 'Atrial fibrillation (AF)',
  'Cô lập tĩnh mạch phổi ± đường mái, eo van hai lá, thành sau': 'Pulmonary vein isolation ± roof line, mitral isthmus, posterior wall',
  'Đường phụ (AP)': 'Accessory pathway (AP)',
  'Thành tự do trái, sau vách, thành tự do phải': 'Left free wall, posteroseptal, right free wall',
  'PVC đường ra thất phải': 'PVCs from the right ventricular outflow tract',
  'RVOT, xoang Valsalva của ĐM phổi': 'RVOT, pulmonary sinuses of Valsalva',
  'PVC xoang Valsalva ĐM chủ': 'PVCs from the aortic sinuses of Valsalva',
  'LCC, RCC, NCC, tam giác gian lá LCC–RCC': 'LCC, RCC, NCC, LCC–RCC interleaflet triangle',
  'PVC vùng AMC': 'PVCs from the AMC region',
  'Màn sợi ĐM chủ–van hai lá': 'Aortomitral curtain',
  'PVC LV summit': 'LV summit PVCs',
  'Dưới thân chung ĐM vành trái, tĩnh mạch tim lớn': 'Below the left main, great cardiac vein',
  'PVC phân nhánh trái': 'Left fascicular PVCs',
  'Bó nhánh trái và các phân nhánh, phân biệt với cơ nhú': 'Left bundle branch and fascicles, distinguishing them from papillary muscles',

  /* ---- Nhóm cấu trúc chế độ Tổng quan (js/structures.js) ---- */
  'Buồng tim': 'Heart chambers', 'Nhĩ phải': 'Right atrium', 'Nhĩ trái': 'Left atrium', 'Thất phải': 'Right ventricle', 'Thất trái': 'Left ventricle',
  'Van tim': 'Heart valves', 'Van ba lá': 'Tricuspid valve', 'Van hai lá': 'Mitral valve', 'Van ĐM chủ': 'Aortic valve', 'Van ĐM phổi': 'Pulmonic valve',
  'Mạch lớn': 'Great vessels', 'ĐM chủ': 'Aorta', 'ĐM phổi': 'Pulmonary artery', 'TM chủ trên': 'SVC', 'TM chủ dưới': 'IVC', 'TM phổi': 'Pulmonary veins',
  'Xoang vành': 'Coronary sinus', 'TM tim lớn': 'Great cardiac vein',
  'Mạch vành': 'Coronary arteries', 'Thân chung': 'Left main',
  'Hệ dẫn truyền': 'Conduction system', 'Nút nhĩ thất': 'AV node', 'Bó His': 'His bundle', 'Bó nhánh trái': 'Left bundle branch',
  'Mốc nhĩ phải': 'Right atrial landmarks', 'Tam giác Koch': 'Triangle of Koch', 'Eo CTI': 'CTI', 'Gờ Eustachian': 'Eustachian ridge', 'Mào tận': 'Crista terminalis',
  'Hố bầu dục': 'Fossa ovalis', 'Vách liên nhĩ': 'Interatrial septum', 'Lỗ xoang vành': 'CS ostium',
  'Mốc thất và gốc ĐM chủ': 'Ventricular and aortic root landmarks',
  'Lân cận tim': 'Neighboring structures', 'Thực quản': 'Esophagus', 'Thần kinh hoành': 'Phrenic nerve',

  /* ---- Các bước bóc lớp (js/structures.js) ---- */
  'Bỏ mạch lớn và tiểu nhĩ': 'Remove the great vessels and appendages',
  'Bỏ thành tự do nhĩ phải': 'Remove the right atrial free wall',
  'Bỏ hai nhĩ, nhìn từ trên xuống thấy các vòng van': 'Remove both atria: the valve annuli show from above',
  'Chỉ còn van và hệ dẫn truyền': 'Only the valves and conduction system remain'
});
