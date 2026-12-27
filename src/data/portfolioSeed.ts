import type {
  AcademicSourceRow,
  CareerDirectionItem,
  CollabToolRow,
  EthicsChallenge,
  EthicsPrinciple,
  ExplorerStep,
  FolderNode,
  InfographicFeedbackRow,
  InfographicThemeStat,
  PromptScenario,
  ReflectionSections,
  RubricCriterion,
  SevenDayPlanRow,
  StudentProfile,
  TaskData,
} from '../types/portfolio';

export const ASSETS = {
  logoHus: '/assets/aistudio/logo-hus-inkythuatso-inkythuatso-01-25-16-44-07_833298c3.jpg',
  heroStrata: '/src/assets/images/hero_geology_strata_1798373879505.jpg',
  portraitKhoa: '/assets/aistudio/26002632.jpg_621ba5bd.png',
  stratigraphyPlate: '/src/assets/images/task_stratigraphy_artifact_1798373881526.jpg',
  mineralsMacro: '/src/assets/images/fieldwork_minerals_macro_1798373879666.jpg',
  workspaceDesk: '/src/assets/images/digital_workspace_desk_1798373880537.jpg',
};

export const STUDENT_PROFILE: StudentProfile = {
  fullName: 'Thái Phạm Anh Khoa',
  shortName: 'Anh Khoa',
  studentId: '26002632',
  cohort: 'K71',
  major: 'Địa Chất Học',
  school: 'Trường Đại học Khoa học Tự nhiên — ĐHQGHN (HUS)',
  email: '26002632@hus.edu.vn',
  courseName: 'Nhập môn công nghệ số và ứng dụng trí tuệ nhân tạo',
  semester: 'Kì 1 năm 2026–2027',
  assignmentTitle: 'Bài số 1: Bài tập dự án cá nhân (Digital Portfolio)',
  gpaTarget: '3.2 – 4.0 (Tốt – Xuất sắc)',
  portraitUrl: ASSETS.portraitKhoa,
  heroImageUrl: ASSETS.heroStrata,
};

export const TASKS: TaskData[] = [
  {
    id: 'task-1',
    number: 1,
    code: 'BT01',
    assignmentCode: 'Bài tập 1 · Bài 1',
    title: 'Máy tính và các thiết bị ngoại vi',
    shortTitle: 'Quản lý tệp & thư mục',
    subtitle: 'Thực hành tổ chức thư mục và quản lý tệp bằng Windows File Explorer',
    summary:
      'Hoàn thành 12 bước thao tác quản lý tệp và thư mục trên ổ đĩa cục bộ (D:\\Thuchanh_ThaiPhamAnhKhoa): tạo mới, đổi tên, sao chép, di chuyển, xóa và khôi phục từ Thùng rác.',
    objective:
      'Rèn luyện thao tác tổ chức dữ liệu khoa học, phân biệt rõ cơ chế sao chép (Copy) và di chuyển (Cut), xóa tạm thời (Delete) và xóa vĩnh viễn (Shift + Delete) trên hệ điều hành Windows.',
    maxPoints: 1,
    rubricCriterionId: 2,
    keyMethods: [
      'Khởi tạo thư mục thực hành Thuchanh_ThaiPhamAnhKhoa trên ổ D:',
      'Đổi tên tệp không dấu, phân cấp thư mục con TaiLieu rõ ràng',
      'Thực hành đủ Copy/Paste, Cut/Paste và theo dõi thay đổi vị trí',
      'Kiểm chứng xóa tạm, xóa vĩnh viễn và khôi phục từ Recycle Bin',
    ],
    pdfDocument: {
      id: 'pdf-task-1',
      title: 'Bài thực hành 1 — Quản lý tệp và thư mục',
      fileName: 'baitapthuchanhungdungtrituenh_26002632_thaiphamanhkhoa.pdf',
      url: '/assets/aistudio/tmpe4gm5c_baitapthuchanhungdungtrituenh_26002632_thaiphamanhkhoa_285780ba.pdf',
      sizeLabel: '639 KB',
      pageCount: 6,
      submittedDate: '16/10/2026',
      note: 'Gồm 12 bước kèm ảnh chụp màn hình Windows File Explorer thực tế',
    },
    processNotes:
      'Tài liệu thực hành ghi lại đầy đủ ảnh chụp từng bước trên máy tính cá nhân: truy cập ổ đĩa không phải ổ hệ thống (ổ D:) để tránh rối thư mục cài đặt, đặt tên thư mục gốc theo quy ước Thuchanh_ThaiPhamAnhKhoa và tạo thư mục con TaiLieu để tách biệt dữ liệu lưu trữ. Việc thực hành cả Delete thông thường và Shift + Delete giúp hiểu rõ khả năng khôi phục dữ liệu khi gặp sự cố.',
    heroImage: ASSETS.workspaceDesk,
    heroAlt: 'Bàn làm việc nghiên cứu địa chất với laptop, la bàn địa chất, tập hồ sơ và mẫu đá',
  },
  {
    id: 'task-2',
    number: 2,
    code: 'BT02',
    assignmentCode: 'Bài tập 2 · Bài 2',
    title: 'Khai thác dữ liệu và thông tin',
    shortTitle: 'Tìm kiếm & đánh giá',
    subtitle: 'Tìm kiếm học thuật và xếp hạng 14 nguồn tài liệu về trượt lở đất tại Việt Nam',
    summary:
      'Tra cứu qua Google Scholar, VNU Scholar, USGS và NASA với tổ hợp từ khóa chuyên ngành; chấm điểm độ tin cậy của 14 nguồn theo 5 tiêu chí (thang 25 điểm) và trích dẫn chuẩn Harvard.',
    objective:
      'Phát triển kỹ năng sàng lọc nguồn học thuật đáng tin cậy phục vụ nghiên cứu bản đồ nhạy cảm trượt lở đất tại Việt Nam (AHP, FR, GIS, viễn thám và học máy).',
    maxPoints: 1,
    rubricCriterionId: 3,
    keyMethods: [
      'Kết hợp từ khóa song ngữ: landslide susceptibility Vietnam, AHP, FR, Random Forest',
      'Đối chiếu siêu dữ liệu gốc, DOI, nhà xuất bản và kho lưu trữ ĐHQGHN',
      'Chấm 14 nguồn theo 5 tiêu chí: TG, XB, PP, KT, CN (tổng 25 điểm)',
      'Hoàn thiện danh mục tài liệu tham khảo chuẩn Harvard',
    ],
    pdfDocument: {
      id: 'pdf-task-2',
      title: 'Bài tập 2 — Tìm kiếm và đánh giá thông tin học thuật',
      fileName: 'bai-tap-2-tim-kiem-va-danh-gia-thong-tin-hoc-thuat_thaiphamanhkhoa_26002632.pdf',
      url: '/assets/aistudio/tmpjnj26e_bai-tap-2-tim-kiem-va-danh-gia-thong-tin-hoc-thuat-_thaiphamanhkhoa_26002632_e19ef239.pdf',
      sizeLabel: '466 KB',
      pageCount: 4,
      submittedDate: '22/10/2026',
      note: 'Bảng tổng hợp 14 nguồn (11 bài báo, 1 chuyên khảo USGS, 2 cổng dữ liệu mở)',
    },
    processNotes:
      'Báo cáo tập trung vào chủ đề trượt lở đất — một bài toán cốt lõi của ngành Địa chất công trình và địa mạo tại Việt Nam. Các nguồn được kiểm tra trực tiếp trên trang nhà xuất bản thay vì dựa vào đoạn trích công cụ tìm kiếm. Kết quả cho thấy các nghiên cứu mới trên Natural Hazards (Loke et al., 2026) và Geological Journal (Nguyen et al., 2024) đạt 24/25 điểm, còn các cổng USGS/NASA đóng vai trò chuẩn dữ liệu mở bổ trợ.',
    heroImage: ASSETS.mineralsMacro,
    heroAlt: 'Các mẫu thạch anh, bazan, cát kết đặt cạnh kính lúp địa chất 10X',
  },
  {
    id: 'task-3',
    number: 3,
    code: 'BT03',
    assignmentCode: 'Bài tập 2 · Bài 3',
    title: 'Tổng quan về trí tuệ nhân tạo',
    shortTitle: 'Kỹ thuật viết Prompt',
    subtitle: 'Nghệ thuật và kỹ thuật viết Prompt hiệu quả qua 3 tác vụ thực nghiệm trên ChatGPT',
    summary:
      'Xây dựng và đối chiếu các mức độ Prompt (Cơ bản → Cải tiến → Nâng cao) cho 3 tác vụ: tóm tắt bài báo khoa học, giải thích khái niệm Blockchain (phương pháp Feynman) và tạo câu hỏi trắc nghiệm Bloom’s Taxonomy.',
    objective:
      'Hiểu rõ cách Role, Context, Chain-of-Thought, Few-shot Example và ràng buộc định dạng đầu ra quyết định chất lượng, độ chính xác và tính ứng dụng học tập của mô hình ngôn ngữ lớn.',
    maxPoints: 1,
    rubricCriterionId: 4,
    keyMethods: [
      'Thiết kế cấu trúc Role – Task – Context – Format Output rõ ràng',
      'Áp dụng Chain-of-Thought và Few-shot Example cho tóm tắt nghiên cứu',
      'Sử dụng phương pháp Feynman để đơn giản hóa khái niệm phức tạp',
      'Ràng buộc chống đoán bừa (distractors) theo thang tư duy Bloom',
    ],
    pdfDocument: {
      id: 'pdf-task-3',
      title: 'Bài tập 3 — Nghệ thuật và kỹ thuật viết Prompt hiệu quả',
      fileName: 'bai-tap3_2-nghe-thuat-va-ky-thuat-viet-prompt-hieu-qua_26002632.pdf',
      url: '/assets/aistudio/tmpjb8oc8_bai-tap3_2-nghe-thuat-va-ky-thuat-viet-prompt-hieu-qua-cho-26002632-thai-pham-anh-khoa_88993da4.pdf',
      sizeLabel: '258 KB',
      pageCount: 4,
      submittedDate: '27/10/2026',
      note: 'Lớp QHT10/N34 · 3 tác vụ thực hành & bảng so sánh kết quả ChatGPT',
    },
    processNotes:
      'Qua bảng thử nghiệm thực tế trên ChatGPT, Prompt cơ bản thường trả lời ngắn, chung chung và phải hỏi lặp lại nhiều lần. Khi bổ sung đối tượng người đọc, vai trò chuyên gia và quy trình suy luận từng bước (Chain-of-Thought), câu trả lời trở nên có chiều sâu, trích xuất đúng trọng tâm và có thể sử dụng trực tiếp cho việc ôn thi hoặc nghiên cứu học thuật.',
    heroImage: ASSETS.heroStrata,
    heroAlt: 'Vách đá trầm tích phân lớp vùng núi đá vôi phía Bắc Việt Nam',
  },
  {
    id: 'task-4',
    number: 4,
    code: 'BT04',
    assignmentCode: 'Bài tập 3 · Bài 4',
    title: 'Giao tiếp và hợp tác trong môi trường số',
    shortTitle: 'Hợp tác trực tuyến',
    subtitle: 'Triển khai 4 công cụ cộng tác cho dự án Nhóm 13 QHT10 về đá biến chất',
    summary:
      'Thiết kế kế hoạch phối hợp trực tuyến cho đề tài “Tìm hiểu đặc điểm, quá trình hình thành và giá trị ứng dụng của đá biến chất” sử dụng Trello, Google Docs, Google Drive và Chat/Teams/Zalo.',
    objective:
      'Tổ chức phân công minh bạch, thống nhất nơi lưu trữ tài liệu duy nhất, theo dõi tiến độ theo ngày và lưu vết minh chứng cộng tác (vượt mức tối thiểu 3 công cụ theo yêu cầu).',
    maxPoints: 1,
    rubricCriterionId: 5,
    keyMethods: [
      'Quản lý thẻ nhiệm vụ, thời hạn và trạng thái trực quan trên Trello',
      'Soạn thảo cộng tác và theo dõi lịch sử phiên bản trên Google Docs',
      'Phân quyền chia sẻ và đặt tên thống nhất trên Google Drive',
      'Trao đổi nhanh, phản hồi và chốt tiến độ qua Google Chat / Teams / Zalo',
    ],
    pdfDocument: {
      id: 'pdf-task-4',
      title: 'Bài tập 4 — Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
      fileName: 'bai-43-giao-tiep-va-hop-tac-trong-moi-truong-so.pdf',
      url: '/assets/aistudio/tmpcbsxyn_bai-43-giao-tiep-va-hop-tac-trong-moi-truong-so_3e47ccd2.pdf',
      sizeLabel: '293 KB',
      pageCount: 2,
      submittedDate: 'Kì 1 · 2026–2027',
      note: 'Nhóm 13 QHT10 · Đề tài đá biến chất · Kế hoạch cá nhân 7 ngày',
    },
    processNotes:
      'Trong Nhóm 13 lớp QHT10, tôi phụ trách nghiên cứu và biên soạn phần đặc điểm cấu tạo, kiến trúc và thành phần khoáng vật của đá biến chất. Bảng kế hoạch 1 tuần chia rõ từng mốc từ thống nhất mục tiêu (Ngày 1), kiểm tra nguồn và tải lên Drive (Ngày 2), viết bản nháp trên Google Docs (Ngày 3) đến rà soát trích dẫn, quyền truy cập và tổng kết đóng góp (Ngày 6–7).',
    heroImage: ASSETS.workspaceDesk,
    heroAlt: 'Không gian học tập số và quản lý hồ sơ nhóm địa chất',
  },
  {
    id: 'task-5',
    number: 5,
    code: 'BT05',
    assignmentCode: 'Bài tập 2 · Bài 5',
    title: 'Sáng tạo nội dung số',
    shortTitle: 'Thiết kế Infographic',
    subtitle: 'Báo cáo thiết kế Infographic: Sức mạnh của Điện ảnh trong Đời sống Xã hội',
    summary:
      'Nghiên cứu số liệu từ UNESCO (2025), Cục Điện ảnh Việt Nam (2025) và Q&Me (2025) để thiết kế ấn phẩm Infographic khổ dọc trên Canva (200 DPI), sau đó cải tiến từ v1.0 lên v2.0 qua góp ý của 6 người đánh giá.',
    objective:
      'Chuyển hóa dữ liệu thống kê khô khan thành sản phẩm thị giác cân đối (~25% văn bản, ~75% đồ họa), đảm bảo luồng đọc 10–15 giây, tương phản cao và trích dẫn nguồn đầy đủ.',
    maxPoints: 1,
    rubricCriterionId: 6,
    keyMethods: [
      'Tổng hợp 3 báo cáo chính thống năm 2025 (UNESCO, Cục Điện ảnh VN, Q&Me)',
      'Hệ thống lưới 12 cột, tỷ lệ khổ dọc 1:1.414, xuất PNG 200 DPI bằng Canva',
      'Phối bảng màu tương phản cao: #18181B · #E11D48 · #0F766E · #FAF8F5',
      'Thu thập phản hồi từ 6 người đánh giá để nâng cấp từ v1.0 lên v2.0',
    ],
    pdfDocument: {
      id: 'pdf-task-5',
      title: 'Bài tập 5 — Thiết kế và tạo Infographic hiệu quả',
      fileName: '26002632-bai-tap-53_thiet-ke-va-tao-infographic-hieu-qua.pdf',
      url: '/assets/aistudio/tmperylhf_26002632-bai-tap-53_thiet-ke-va-tao-infographic-hieu-qua_4143b9b3.pdf',
      sizeLabel: '393 KB',
      pageCount: 4,
      submittedDate: '26/11/2026',
      note: 'Lớp QHT8-9/VNU1001 · Ấn phẩm Infographic hoàn chỉnh & nhật ký phản hồi',
    },
    processNotes:
      'Sản phẩm hướng đến nhóm khán giả sinh viên 18–30 tuổi với thông điệp thưởng thức phim có tư duy phản biện và tôn trọng bản quyền (Nguyên tắc 4C). Sau vòng đánh giá thử nghiệm từ 4 bạn cùng lớp và 2 thành viên CLB Truyền thông – Điện ảnh, bản v2.0 đã rút gọn chữ ở mục Tác động hai chiều, tách nhãn phần trăm khỏi thanh biểu đồ ngang, bổ sung vấn nạn “review phim tóm tắt” và chuẩn hóa trích dẫn nguồn ở chân trang.',
    heroImage: ASSETS.stratigraphyPlate,
    heroAlt: 'Minh họa bố cục đồ họa và biểu đồ thông tin khoa học',
    heroImagePosition: 'object-[92%_center] scale-[1.22]',
  },
  {
    id: 'task-6',
    number: 6,
    code: 'BT06',
    assignmentCode: 'Bài tập 4 · Bài 6',
    title: 'An toàn và liêm chính học thuật trong môi trường số',
    shortTitle: 'AI có trách nhiệm',
    subtitle: 'Bộ 7 nguyên tắc đạo đức cá nhân và giải pháp thách thức đạo đức AI',
    summary:
      'Xác lập quy tắc ứng xử cá nhân khi sử dụng công nghệ số và AI trong học tập ngành Địa Chất Học, phân tích rủi ro ảo giác trích dẫn, bảo vệ dữ liệu và đề xuất giải pháp thực tiễn.',
    objective:
      'Phát triển tư duy phản biện trước đầu ra của AI, chủ động minh bạch hóa mức độ hỗ trợ công nghệ và liên kết trực tiếp với quy định liêm chính học thuật đại học.',
    maxPoints: 1,
    rubricCriterionId: 7,
    keyMethods: [
      'Xây dựng 7 nguyên tắc hành động cá nhân cụ thể, dễ kiểm chứng',
      'Liên kết trực tiếp với quy định liêm chính học thuật trong đại học',
      'Nhận diện rủi ro ảo giác trích dẫn và thiên lệch dữ liệu địa phương',
      'Bảo vệ dữ liệu thực địa, tọa độ mẫu nhạy cảm và quyền riêng tư',
    ],
    processNotes:
      'Mục này hiện chưa đính kèm file PDF báo cáo cuối cùng. Bộ 7 nguyên tắc cá nhân và bảng thách thức – giải pháp dưới đây đã được hoàn thiện để sẵn sàng đối chiếu với yêu cầu Rubric số 7.',
    heroImage: ASSETS.mineralsMacro,
    heroAlt: 'Mẫu khoáng vật tự nhiên phục vụ kiểm chứng và nghiên cứu khoa học',
  },
];

export const REAL_FOLDER_TREE: FolderNode[] = [
  {
    id: 'drive-d',
    name: 'Đĩa Cục bộ (D:)',
    type: 'folder',
    description: 'Ổ đĩa dữ liệu cá nhân, tách biệt với ổ hệ thống (C:) để bảo vệ tệp học tập.',
    children: [
      {
        id: 'root-prac',
        name: 'Thuchanh_ThaiPhamAnhKhoa',
        type: 'folder',
        description: 'Thư mục thực hành chính tạo ngày 16/10/2026 theo đúng cấu trúc yêu cầu.',
        children: [
          {
            id: 'note-orig',
            name: 'GhiChuQuanTrong.txt',
            type: 'file',
            description: 'Tệp gốc được tạo dưới tên GhiChu.txt, sau đó đổi tên (Rename) thành GhiChuQuanTrong.txt.',
          },
          {
            id: 'subfolder-tailieu',
            name: 'TaiLieu',
            type: 'folder',
            description: 'Thư mục con chứa các bản sao lưu và tệp được di chuyển từ thư mục cha.',
            children: [
              {
                id: 'note-copy',
                name: 'GhiChuQuanTrong.txt',
                type: 'file',
                description: 'Bản sao tạo bằng Copy & Paste; đã thử xóa vào Thùng rác (Delete) và khôi phục (Restore).',
              },
              {
                id: 'note-moved',
                name: 'DiChuyen.txt (đã xóa vĩnh viễn)',
                type: 'file',
                description: 'Tệp được di chuyển bằng Cut & Paste từ thư mục cha, sau đó kiểm chứng xóa vĩnh viễn (Shift + Delete).',
              },
            ],
          },
        ],
      },
    ],
  },
];

export const EXPLORER_STEPS: ExplorerStep[] = [
  { step: 1, title: 'Mở File Explorer', action: 'Windows + E', detail: 'Khởi động trình quản lý tệp từ thanh tác vụ hoặc phím tắt.' },
  { step: 2, title: 'Truy cập ổ đĩa D:', action: 'This PC → D:', detail: 'Chọn ổ đĩa dữ liệu riêng thay vì ổ cài đặt hệ thống (C:).' },
  { step: 3, title: 'Tạo thư mục chính', action: 'New → Folder', detail: 'Đặt tên không dấu: Thuchanh_ThaiPhamAnhKhoa.' },
  { step: 4, title: 'Mở thư mục vừa tạo', action: 'Double-click', detail: 'Đi vào không gian làm việc trống bên trong thư mục thực hành.' },
  { step: 5, title: 'Tạo tệp văn bản', action: 'New → Text Document', detail: 'Tạo tệp mới đặt tên GhiChu.txt.' },
  { step: 6, title: 'Đổi tên tệp', action: 'Rename', detail: 'Đổi tên GhiChu.txt thành GhiChuQuanTrong.txt.' },
  { step: 7, title: 'Tạo thư mục con', action: 'New → Folder', detail: 'Tạo thư mục con mang tên TaiLieu bên trong thư mục chính.' },
  { step: 8, title: 'Sao chép tệp', action: 'Ctrl + C / Ctrl + V', detail: 'Tạo bản sao của GhiChuQuanTrong.txt vào trong thư mục TaiLieu.' },
  { step: 9, title: 'Di chuyển tệp', action: 'Ctrl + X / Ctrl + V', detail: 'Tạo DiChuyen.txt ở thư mục cha rồi cắt – dán sang thư mục TaiLieu.' },
  { step: 10, title: 'Xóa tạm thời', action: 'Delete', detail: 'Xóa GhiChuQuanTrong.txt trong TaiLieu để chuyển vào Recycle Bin.' },
  { step: 11, title: 'Xóa vĩnh viễn', action: 'Shift + Delete', detail: 'Xóa DiChuyen.txt không thông qua Thùng rác sau khi xác nhận cảnh báo.' },
  { step: 12, title: 'Khôi phục tệp', action: 'Restore', detail: 'Mở Recycle Bin và khôi phục GhiChuQuanTrong.txt về lại vị trí ban đầu.' },
];

export const ACADEMIC_SOURCES_14: AcademicSourceRow[] = [
  { id: 1, source: 'Loke et al. (2026)', type: 'Review – Natural Hazards', tg: 5, xb: 5, pp: 4, kt: 5, cn: 5, total: 24, assessment: 'Rất cao; tổng quan mới, sát chủ đề AI/viễn thám; không phải dữ liệu thực địa mới.' },
  { id: 2, source: 'Nguyen et al. (2024)', type: 'Geological Journal – Huế', tg: 5, xb: 5, pp: 5, kt: 5, cn: 4, total: 24, assessment: 'Rất cao; mô hình học máy/viễn thám và thông tin xuất bản rõ.' },
  { id: 3, source: 'Duong et al. (2024)', type: 'JMES – Bát Xát', tg: 5, xb: 4, pp: 4, kt: 5, cn: 5, total: 23, assessment: 'Rất cao; nghiên cứu khu vực cụ thể, có DOI và phương pháp GIS.' },
  { id: 4, source: 'Nguyen et al. (2023)', type: 'Transactions in GIS', tg: 5, xb: 5, pp: 4, kt: 5, cn: 4, total: 23, assessment: 'Rất cao; tạp chí quốc tế, kết hợp viễn thám và học máy cho đa tai biến.' },
  { id: 5, source: 'Trinh et al. (2023)', type: 'Big Earth Data – Hà Giang', tg: 5, xb: 5, pp: 5, kt: 5, cn: 3, total: 23, assessment: 'Rất cao; so sánh các mô hình có trọng số và nhiều chỉ số đánh giá.' },
  { id: 6, source: 'Nhu et al. (2020)', type: 'IJERPH', tg: 5, xb: 4, pp: 5, kt: 5, cn: 3, total: 22, assessment: 'Rất cao; bài có DOI, dữ liệu viễn thám và thuật toán ML.' },
  { id: 7, source: 'Hung et al. (2016)', type: 'Landslides – sông Lô', tg: 5, xb: 5, pp: 5, kt: 5, cn: 2, total: 22, assessment: 'Rất cao về phương pháp/nơi xuất bản; dữ liệu nền tảng cũ hơn.' },
  { id: 8, source: 'USGS (n.d.)', type: 'Landslide Hazards Data', tg: 5, xb: 5, pp: 3, kt: 5, cn: 4, total: 22, assessment: 'Rất cao cho dữ liệu/chỉ dẫn cơ quan chính thức; chủ yếu bao phủ Hoa Kỳ.' },
  { id: 9, source: 'Khuc et al. (2023a)', type: 'JMES – AHP so với FR', tg: 4, xb: 4, pp: 4, kt: 5, cn: 4, total: 21, assessment: 'Cao; đối chiếu hai phương pháp trên dữ liệu điểm trượt lở.' },
  { id: 10, source: 'Phong et al. (2020)', type: 'Vietnam J. Earth Sciences', tg: 4, xb: 4, pp: 5, kt: 5, cn: 3, total: 21, assessment: 'Cao; mô hình học máy có đánh giá ROC/AUC rõ ràng.' },
  { id: 11, source: 'Highland & Bobrowsky (2008)', type: 'USGS Circular 1325', tg: 5, xb: 5, pp: 4, kt: 5, cn: 2, total: 21, assessment: 'Cao cho khái niệm, cơ chế và khảo sát tai biến nền tảng.' },
  { id: 12, source: 'Khuc et al. (2023b)', type: 'Int. J. Geoinformatics', tg: 4, xb: 3, pp: 5, kt: 4, cn: 4, total: 20, assessment: 'Cao; so sánh AHP, FR và Random Forest; báo cáo chỉ số kiểm định.' },
  { id: 13, source: 'Thanh et al. (2020)', type: 'Vietnam J. Earth Sciences', tg: 4, xb: 4, pp: 4, kt: 5, cn: 3, total: 20, assessment: 'Cao; dùng 8 yếu tố và 70 điểm trượt lở tại Đà Lạt.' },
  { id: 14, source: 'NASA Science (n.d.)', type: 'Landslide Reporter / COOLR', tg: 5, xb: 5, pp: 3, kt: 4, cn: 3, total: 20, assessment: 'Cao cho dữ liệu sự kiện; dữ liệu cộng đồng cần xác minh độc lập.' },
];

export const PROMPT_SCENARIOS: PromptScenario[] = [
  {
    id: 'blockchain',
    tabLabel: 'Tác vụ 2 · Blockchain',
    title: 'Giải thích khái niệm phức tạp (Blockchain)',
    description: 'Đối chiếu 3 cấp độ câu lệnh từ cơ bản đến ứng dụng phương pháp giảng dạy Feynman.',
    versions: [
      {
        level: 'Prompt Cơ bản',
        subtitle: 'Câu hỏi mở, không giới hạn đối tượng',
        keyTechnique: 'Thiếu Role, Context và cấu trúc đầu ra',
        promptText: '"Giải thích khái niệm \'BlockChain\' là gì."',
      },
      {
        level: 'Prompt Cải tiến',
        subtitle: 'Bổ sung đối tượng sinh viên năm nhất và yêu cầu rõ ràng',
        keyTechnique: 'Context + Ràng buộc độ phức tạp + Bullet checklist',
        promptText:
          '"Hãy giải thích khái niệm \'Blockchain\' cho sinh viên năm nhất ngành Kinh tế. Bản giải thích cần đáp ứng:\n• Định nghĩa đơn giản, không dùng quá nhiều thuật ngữ kỹ thuật sâu.\n• Cho 1 ví dụ minh họa thực tế dễ hiểu.\n• Nêu 3 ưu điểm chính và 2 hạn chế của công nghệ này."',
      },
      {
        level: 'Prompt Nâng cao',
        subtitle: 'Kết hợp vai trò giáo sư, phương pháp Feynman và Chain-of-Thought',
        keyTechnique: 'Role + Context + Analogy + Chain-of-Thought 4 bước',
        promptText:
          'Role: Bạn là một giáo sư giỏi tại Đại học Harvard, nổi tiếng với phương pháp giảng dạy Feynman — biến những khái niệm phức tạp nhất trở nên vô cùng đơn giản và sống động.\nContext: Tôi là một sinh viên không thuộc ngành công nghệ nhưng muốn hiểu rõ bản chất của "Blockchain" để áp dụng vào phân tích tài chính.\nChain-of-Thought:\n1. Sử dụng một phép ẩn dụ/so sánh gần gũi (sổ thư tay công cộng, lớp học,...) để mô tả Blockchain.\n2. Chia nhỏ cơ chế hoạt động thành 3 bước cơ bản.\n3. Phân biệt rõ sự khác nhau giữa Blockchain và Ngân hàng truyền thống.\n4. Nêu một tình huống thực tế giải thích tại sao thông tin trên Blockchain lại không thể sửa đổi.',
      },
    ],
  },
  {
    id: 'philosophy',
    tabLabel: 'Tác vụ 3 · Triết học',
    title: 'Tạo bộ câu hỏi ôn tập (Quy luật Mâu thuẫn)',
    description: 'Nâng cấp từ câu lệnh yêu cầu trắc nghiệm chung sang thiết kế đề theo Bloom’s Taxonomy.',
    versions: [
      {
        level: 'Prompt Cơ bản',
        subtitle: 'Không xác định phạm vi chương hay dạng câu hỏi',
        keyTechnique: 'Yêu cầu chung, dễ lặp lại câu hỏi nhận biết',
        promptText: '"Tạo 5 câu hỏi trắc nghiệm ôn tập về Triết học Mác - Lênin."',
      },
      {
        level: 'Prompt Cải tiến',
        subtitle: 'Thu hẹp vào Quy luật Mâu thuẫn kèm cấu trúc đáp án',
        keyTechnique: 'Specific Topic + Format ràng buộc + Giải thích ngắn',
        promptText:
          '"Hãy tạo bộ câu hỏi ôn tập gồm 5 câu trắc nghiệm về chủ đề \'Quy luật Mâu thuẫn\' trong Triết học Mác - Lênin. Yêu cầu:\n• Mỗi câu hỏi có 4 lựa chọn (A, B, C, D).\n• Đáp án đúng phải được ghi ở cuối tài liệu.\n• Kèm theo lời giải thích ngắn gọn (2–3 câu) cho lý do tại sao đáp án đó đúng."',
      },
      {
        level: 'Prompt Nâng cao',
        subtitle: 'Phân bổ cấp độ tư duy Bloom và phương án nhiễu hợp lý',
        keyTechnique: 'Role + Bloom’s Taxonomy + Anti-guessing + Output Schema',
        promptText:
          'Role: Bạn là một chuyên gia ra đề thi và đánh giá năng lực tư duy cấp độ cao (Bloom’s Taxonomy).\nTask: Tạo bộ 5 câu hỏi trắc nghiệm khách quan nâng cao về chủ đề "Quy luật Mâu thuẫn" nhằm giúp sinh viên luyện thi cuối kỳ.\nPhân bổ cấp độ tư duy:\n• 1 câu Nhận biết (Remembering)\n• 2 câu Thông hiểu (Understanding)\n• 2 câu Vận dụng / Phân tích (Applying/Analyzing)\nChống đoán bừa: Các phương án nhiễu (distractors) phải logic, dựa trên lỗi tư duy thường gặp.\nFormat Output: Câu [Số]: [Nội dung] A. [...] B. [...] C. [...] D. [...]',
      },
    ],
  },
  {
    id: 'cnn',
    tabLabel: 'Tác vụ 1 · Tóm tắt CNN',
    title: 'Tóm tắt tài liệu khoa học (Few-shot + CoT)',
    description: 'Prompt nâng cao sử dụng ví dụ mẫu để chuẩn hóa cấu trúc tóm tắt nghiên cứu AI.',
    versions: [
      {
        level: 'Prompt Nâng cao (Áp dụng đầy đủ)',
        subtitle: 'Role + Task + Chain-of-Thought 3 bước + Few-Shot Example',
        keyTechnique: 'Chain-of-Thought + Few-shot Output Pattern',
        promptText:
          'Role: Bạn là một chuyên gia tóm tắt tài liệu khoa học hàng đầu với khả năng chắt lọc thông tin cốt lõi chính xác và súc tích.\nTask: Tóm tắt tài liệu học thuật được cung cấp bên dưới để giúp sinh viên chuyên ngành CNTT nắm bắt nhanh nội dung nghiên cứu.\nChain-of-Thought:\n• Bước 1: Xác định vấn đề cốt lõi mà bài báo muốn giải quyết.\n• Bước 2: Trích xuất các số liệu hoặc phát hiện quan trọng nhất.\n• Bước 3: Đánh giá đóng góp mới của nghiên cứu đối với ngành.\nFew-Shot Example:\nInput: [Trích đoạn nghiên cứu về thuật toán CNN]\nOutput:\n• Chủ đề: Tối ưu hóa mô hình CNN trong phân loại hình ảnh y tế.\n• Đóng góp chính: Giảm 15% dung lượng mô hình nhưng duy trì độ chính xác 98.2%.\n• Ứng dụng: Chẩn đoán hình ảnh trên thiết bị di động cấu hình thấp.',
      },
    ],
  },
];

export const PROMPT_COMPARISON_TABLE = [
  {
    criterion: 'Độ chính xác & Đúng hướng',
    basic: 'Thường chung chung, dễ đi lan man hoặc quá ngắn không đủ thông tin.',
    structured: 'Đúng cấu trúc yêu cầu, bám sát các mục được chỉ định.',
    advanced: 'Rất chính xác, tập trung đúng vào đối tượng và mục tiêu học tập.',
  },
  {
    criterion: 'Độ chi tiết & Chiều sâu',
    basic: 'Nông, chỉ lặp lại thông tin bề nổi.',
    structured: 'Có chiều sâu vừa phải, phân chia rõ ràng các phần.',
    advanced: 'Rất sâu sắc, trích xuất được insight, có bối cảnh và lập luận tốt.',
  },
  {
    criterion: 'Tính ứng dụng học tập',
    basic: 'Thấp (cần phải hỏi lại nhiều lần).',
    structured: 'Trung bình – Khá (dùng được ngay nhưng vẫn cần chỉnh sửa).',
    advanced: 'Rất cao (dùng trực tiếp cho nghiên cứu, ôn thi, giảng dạy).',
  },
];

export const COLLAB_TOOLS_MATRIX: CollabToolRow[] = [
  {
    group: 'Quản lý dự án',
    tool: 'Trello',
    usage: 'Tạo/nhận thẻ nhiệm vụ, đặt hạn, cập nhật trạng thái thực hiện.',
    evidence: 'Ảnh bảng và thẻ có tên/tài khoản cá nhân.',
  },
  {
    group: 'Soạn thảo cộng tác',
    tool: 'Google Docs',
    usage: 'Viết và chỉnh sửa trực tiếp phần được giao; nhận xét nội dung.',
    evidence: 'Ảnh phần chỉnh sửa hoặc lịch sử phiên bản.',
  },
  {
    group: 'Lưu trữ, chia sẻ',
    tool: 'Google Drive',
    usage: 'Tạo thư mục, lưu tài liệu, sắp xếp và chia sẻ đúng quyền.',
    evidence: 'Ảnh cấu trúc thư mục và tệp.',
  },
  {
    group: 'Giao tiếp nhóm',
    tool: 'Google Chat / Teams / Zalo',
    usage: 'Trao đổi tiến độ, hỏi đáp, phản hồi và xác nhận nhiệm vụ.',
    evidence: 'Ảnh tin nhắn có tài khoản và nội dung trao đổi.',
  },
];

export const COLLAB_7_DAY_PLAN: SevenDayPlanRow[] = [
  { day: 'Ngày 1', activity: 'Tham gia nhóm, thống nhất mục tiêu, nhận/tạo nhiệm vụ.', tool: 'Trello' },
  { day: 'Ngày 2', activity: 'Tìm tài liệu, kiểm tra nguồn, tạo thư mục và tải tệp.', tool: 'Google Drive' },
  { day: 'Ngày 3', activity: 'Lập dàn ý và viết bản nháp phần đặc điểm, kiến trúc đá biến chất.', tool: 'Google Docs' },
  { day: 'Ngày 4', activity: 'Trao đổi với nhóm, đặt câu hỏi và phản hồi góp ý.', tool: 'Chat / Teams / Zalo' },
  { day: 'Ngày 5', activity: 'Chỉnh sửa nội dung, bổ sung trích dẫn và hình minh họa.', tool: 'Google Docs' },
  { day: 'Ngày 6', activity: 'Rà soát sản phẩm, kiểm tra liên kết và quyền truy cập.', tool: 'Google Drive' },
  { day: 'Ngày 7', activity: 'Cập nhật trạng thái, tổng kết đóng góp và lưu minh chứng.', tool: 'Trello' },
];

export const INFOGRAPHIC_KPIS = [
  { value: '74%', label: 'Giới trẻ 18–30 xem phim là giải trí & kết nối số 1', source: 'Q&Me Vietnam (2025)' },
  { value: '4.700 Tỷ', label: 'Doanh thu phòng vé VN (phim Việt ~45% thị phần)', source: 'Cục Điện ảnh VN (2025)' },
  { value: '62%', label: 'Khán giả thay đổi góc nhìn xã hội sau phim tài liệu/tâm lý', source: 'UNESCO (2025)' },
];

export const INFOGRAPHIC_THEME_STATS: InfographicThemeStat[] = [
  { label: 'Gia đình, khoảng cách thế hệ & áp lực trang lứa', percent: 82 },
  { label: 'Lịch sử, bản sắc văn hóa dân tộc & ký ức cộng đồng', percent: 71 },
  { label: 'Sức khỏe tâm thần, sự cô đơn trong đô thị hiện đại', percent: 65 },
  { label: 'Bất bình đẳng xã hội, mưu sinh & di cư đô thị', percent: 54 },
  { label: 'Biến đổi khí hậu, môi trường & tương lai nhân loại', percent: 46 },
];

export const INFOGRAPHIC_PALETTE = [
  { name: 'Đen than', hex: '#18181B', role: 'Nền tiêu đề & văn bản chính' },
  { name: 'Đỏ rượu vang', hex: '#E11D48', role: 'Điểm nhấn & cảnh báo thách thức' },
  { name: 'Xanh ngọc', hex: '#0F766E', role: 'Giá trị tích cực & hành động' },
  { name: 'Kem ấm', hex: '#FAF8F5', role: 'Nền đọc thoáng dễ tiếp nhận' },
];

export const INFOGRAPHIC_FEEDBACK_LOG: InfographicFeedbackRow[] = [
  {
    reviewer: 'Người 1 & 2 (Sinh viên cùng lớp)',
    positive: 'Tông màu đen – đỏ rượu vang cuốn hút, đúng chất chủ đề điện ảnh.',
    issue: 'Mục 3 viết câu khá dài, nhiều chữ làm giảm tính cô đọng.',
    revision: 'Rút gọn mỗi luận điểm xuống 2 dòng ngắn, in đậm từ khóa chính.',
  },
  {
    reviewer: 'Người 3 (Sinh viên cùng lớp)',
    positive: 'Con số 74% và 4.700 tỷ đặt ngay đầu trang tạo ấn tượng mạnh.',
    issue: 'Nhãn tên 5 đề tài xã hội bị dính sát vào thanh màu, hơi khó đọc.',
    revision: 'Tách nhãn chữ lên phía trên từng thanh biểu đồ ngang và căn lề thẳng.',
  },
  {
    reviewer: 'Người 4 (Sinh viên cùng lớp)',
    positive: 'Các đề tài rất sát với đời sống sinh viên.',
    issue: 'Chưa đề cập vấn nạn “review phim tóm tắt” và xem phim lậu.',
    revision: 'Bổ sung vào cột Thách thức và nhấn mạnh bản quyền ở Nguyên tắc 4C.',
  },
  {
    reviewer: 'Người 5 (CLB Phim)',
    positive: 'Phân tích hiệu ứng “Set-jetting” rất hay và cập nhật.',
    issue: 'Cần bổ sung thuật ngữ chuyên môn tiếng Anh để tăng chiều sâu.',
    revision: 'Chèn thuật ngữ Set-jetting, Stereotype ngắn gọn trong ngoặc đơn.',
  },
  {
    reviewer: 'Người 6 (CLB Truyền thông)',
    positive: 'Bố cục 4 tầng mạch lạc, kết thúc bằng thông điệp rõ ràng.',
    issue: 'Trích dẫn nguồn ban đầu thiếu năm công bố và tên đầy đủ báo cáo.',
    revision: 'Chuẩn hóa đầy đủ tên tổ chức, năm xuất bản (2025) và tên 3 báo cáo.',
  },
];

export const ETHICS_PRINCIPLES: EthicsPrinciple[] = [
  {
    number: 1,
    title: 'Minh bạch hóa mức độ sử dụng AI',
    statement:
      'Luôn ghi rõ công cụ AI nào đã hỗ trợ, ở khâu nào (gợi ý dàn ý, sửa diễn đạt hay tạo hình minh họa) và phần nào do bản thân tự nghiên cứu.',
    geologyContext: 'Đính kèm ghi chú sử dụng công cụ số/AI trong báo cáo thực hành và Portfolio.',
  },
  {
    number: 2,
    title: 'Kiểm chứng mọi dữ liệu khoa học gốc',
    statement:
      'Không sao chép nguyên văn nhận định, số liệu độ tuổi địa tầng hay tên hóa thạch từ AI nếu chưa đối chiếu giáo trình hoặc bài báo bình duyệt.',
    geologyContext: 'Trích dẫn lại nguồn gốc USGS, NASA, tạp chí có DOI như đã làm ở Bài tập 2.',
  },
  {
    number: 3,
    title: 'Tôn trọng quyền tác giả và liêm chính học thuật',
    statement:
      'Không sử dụng AI để làm giả bài nộp, gian lận kiểm tra hoặc tạo trích dẫn ma không có thật.',
    geologyContext: 'Mỗi tài liệu trong danh mục Harvard đều được tự tay kiểm tra siêu dữ liệu.',
  },
  {
    number: 4,
    title: 'Bảo mật dữ liệu thực địa và thông tin cá nhân',
    statement:
      'Không tải lên các công cụ AI công cộng những dữ liệu nội bộ của khoa, thông tin cá nhân của bạn học hoặc tọa độ mẫu nhạy cảm chưa công bố.',
    geologyContext: 'Ẩn danh hóa thông tin trước khi dùng công cụ trực tuyến để rà soát bản nháp.',
  },
  {
    number: 5,
    title: 'Cảnh giác với thiên lệch và thiếu sót dữ liệu địa phương',
    statement:
      'Hiểu rằng các mô hình AI thường thiên về tài liệu tiếng Anh và có thể thiếu chính xác với địa danh hay hệ tầng đặc thù tại Việt Nam.',
    geologyContext: 'Luôn đối chiếu với tài liệu địa chất Việt Nam như Bát Xát, Hà Giang, Đà Lạt, sông Lô.',
  },
  {
    number: 6,
    title: 'Giữ quyền chủ động tư duy phản biện',
    statement:
      'Chỉ sử dụng AI như trợ lý gợi mở câu hỏi và tăng tốc xử lý bản nháp; quyết định phân tích và kết luận cuối cùng phải thuộc về sinh viên.',
    geologyContext: 'Chủ động hoàn thành khung phân tích trước khi nhờ AI phản biện cấu trúc.',
  },
  {
    number: 7,
    title: 'Tuân thủ an toàn và trách nhiệm xã hội',
    statement:
      'Không lan truyền thông tin địa chất chưa kiểm chứng về động đất, sạt lở hay tài nguyên khoáng sản có thể gây hiểu sai cho cộng đồng.',
    geologyContext: 'Chỉ dẫn lại cảnh báo thiên tai từ cơ quan chuyên môn chính thức.',
  },
];

export const ETHICS_CHALLENGES: EthicsChallenge[] = [
  {
    id: 'ec1',
    issue: 'Ảo giác trích dẫn (AI tự bịa tên bài báo, tác giả và số DOI)',
    policyLink: 'Quy định liêm chính học thuật về trung thực dữ liệu nghiên cứu',
    solution:
      'Kiểm tra 2 bước: chỉ giữ lại tài liệu khi tự mở được bản gốc trên Google Scholar, VNU Scholar hoặc cơ sở dữ liệu DOI hợp lệ.',
  },
  {
    id: 'ec2',
    issue: 'Phụ thuộc quá mức vào AI làm suy giảm năng lực tự viết và lập luận',
    policyLink: 'Chuẩn đầu ra học phần: làm chủ công nghệ, không bị công nghệ thay thế',
    solution:
      'Áp dụng quy tắc “viết nháp trước – phản biện sau”: tự lên dàn ý và luận điểm chính trước, sau đó mới dùng AI góp ý diễn đạt.',
  },
  {
    id: 'ec3',
    issue: 'Rủi ro lộ dữ liệu nghiên cứu hoặc thông tin riêng tư của thành viên nhóm',
    policyLink: 'Nguyên tắc bảo vệ quyền riêng tư và dữ liệu số trong trường đại học',
    solution:
      'Không dán tài liệu mật hay danh sách thông tin cá nhân đầy đủ vào prompt trên các công cụ AI công cộng.',
  },
  {
    id: 'ec4',
    issue: 'Thông tin và đồ họa truyền thông dễ gây hiểu lầm nếu thiếu trích dẫn',
    policyLink: 'Chuẩn mực chính xác và minh bạch trong truyền thông khoa học',
    solution:
      'Ghi rõ tổ chức, năm công bố và tên báo cáo ở chân trang giống quy trình đã áp dụng ở Bài tập 5.',
  },
];

export const RUBRIC_CRITERIA: RubricCriterion[] = [
  {
    id: 1,
    name: 'Thiết kế & cấu trúc Portfolio',
    maxPoints: 3,
    linkedView: 'home',
    levels: {
      1: 'Có ít hơn 2 trang; thiếu trang giới thiệu hoặc tổng kết; cấu trúc khó điều hướng.',
      2: 'Có đầy đủ trang giới thiệu và tổng kết; thiết kế đơn giản nhưng cấu trúc rõ ràng.',
      3: 'Thiết kế chuyên nghiệp, màu sắc nhất quán; cấu trúc logic, liên kết chặt chẽ giữa các trang.',
      4: 'Thiết kế sáng tạo, độc đáo; tích hợp yếu tố đa phương tiện; tối ưu hóa trải nghiệm người dùng.',
    },
  },
  {
    id: 2,
    name: 'Bài 1: Quản lý tệp và thư mục',
    maxPoints: 1,
    linkedView: 'task-detail',
    linkedTaskId: 'task-1',
    levels: {
      1: 'Không có ảnh chụp minh họa; cấu trúc thư mục không logic hoặc thiếu quy tắc đặt tên.',
      2: 'Có ảnh chụp và mô tả ngắn; cấu trúc thư mục và quy tắc đặt tên đã được tạo nhưng chưa tối ưu.',
      3: 'Cấu trúc thư mục logic; quy tắc đặt tên nhất quán; có mô tả giải thích lý do thiết kế.',
      4: 'Cấu trúc khoa học; quy tắc đặt tên sáng tạo; mô tả thể hiện sự hiểu sâu sắc về tổ chức dữ liệu.',
    },
  },
  {
    id: 3,
    name: 'Bài 2: Tìm kiếm & đánh giá thông tin',
    maxPoints: 1,
    linkedView: 'task-detail',
    linkedTaskId: 'task-2',
    levels: {
      1: 'Không áp dụng toán tử tìm kiếm nâng cao; thiếu ảnh chụp kết quả và phân tích.',
      2: 'Sử dụng 2–3 toán tử nhưng chưa hiệu quả; ảnh chụp chưa rõ hoặc phân tích còn hời hợt.',
      3: 'Sử dụng thành thạo 3–4 toán tử (site:, filetype:...); ảnh rõ ràng; phân tích sâu sắc.',
      4: 'Sử dụng linh hoạt trên 4 toán tử; phân tích rất sâu sắc về chiến lược tìm kiếm và đánh giá.',
    },
  },
  {
    id: 4,
    name: 'Bài 3: Viết Prompt hiệu quả',
    maxPoints: 1,
    linkedView: 'task-detail',
    linkedTaskId: 'task-3',
    levels: {
      1: 'Chỉ có 1 phiên bản prompt; prompt không liên quan hoặc không có sự so sánh.',
      2: 'Có prompt ban đầu và cải tiến nhưng sự khác biệt nhỏ; giải thích còn đơn giản.',
      3: 'Áp dụng hiệu quả nguyên tắc viết prompt (vai trò, bối cảnh...); so sánh và giải thích logic.',
      4: 'Áp dụng thành thạo kỹ thuật Prompt Engineering; so sánh rất sâu sắc về cơ chế hoạt động của AI.',
    },
  },
  {
    id: 5,
    name: 'Bài 4: Hợp tác trực tuyến',
    maxPoints: 1,
    linkedView: 'task-detail',
    linkedTaskId: 'task-4',
    levels: {
      1: 'Không sử dụng công cụ quản lý dự án; thiếu ảnh chụp màn hình và mô tả cách sử dụng.',
      2: 'Có sử dụng công cụ nhưng chưa hiệu quả; thiếu chi tiết về phân công và theo dõi tiến độ.',
      3: 'Sử dụng công cụ hiệu quả để lập kế hoạch và phân công; ảnh chụp minh họa rõ các tính năng.',
      4: 'Tích hợp các tính năng nâng cao; mô tả chi tiết cách tối ưu hóa quy trình làm việc nhóm.',
    },
  },
  {
    id: 6,
    name: 'Bài 5: Sáng tạo nội dung với AI',
    maxPoints: 1,
    linkedView: 'task-detail',
    linkedTaskId: 'task-5',
    levels: {
      1: 'Không có sản phẩm nội dung số hoặc sản phẩm thiếu chất lượng; mô tả quy trình sơ sài.',
      2: 'Có sản phẩm nhưng còn lỗi kỹ thuật hoặc nội dung chưa hấp dẫn; mô tả được vài bước sản xuất.',
      3: 'Sản phẩm rõ ràng, hấp dẫn; mô tả chi tiết các bước sản xuất và công cụ sử dụng.',
      4: 'Sản phẩm rất chuyên nghiệp và sáng tạo; thể hiện khả năng tận dụng tối đa các công cụ AI.',
    },
  },
  {
    id: 7,
    name: 'Bài 6: AI có trách nhiệm',
    maxPoints: 1,
    linkedView: 'task-detail',
    linkedTaskId: 'task-6',
    levels: {
      1: 'Không có bộ nguyên tắc hoặc nguyên tắc chung chung; không liên kết được với chính sách.',
      2: 'Có bộ nguyên tắc (5–7 điều) nhưng thiếu cụ thể; phân tích mối liên hệ còn chưa rõ.',
      3: 'Bộ nguyên tắc cá nhân rõ ràng (5–7 điều); phân tích sâu sắc các vấn đề đạo đức AI.',
      4: 'Bộ nguyên tắc chi tiết; tư duy phản biện cao; đề xuất giải pháp cho các thách thức đạo đức.',
    },
  },
  {
    id: 8,
    name: 'Tổng kết và đánh giá bản thân',
    maxPoints: 1,
    linkedView: 'reflection',
    levels: {
      1: 'Không có trang tổng kết.',
      2: 'Nội dung tổng kết hời hợt, chưa thể hiện rõ những gì đã học.',
      3: 'Thể hiện rõ kiến thức/kỹ năng đã học; đánh giá được thách thức và bài học kinh nghiệm.',
      4: 'Phân tích sâu sắc sự trưởng thành và cách áp dụng các kỹ năng trong tương lai.',
    },
  },
];

export const ABOUT_BIO =
  'Tôi là Thái Phạm Anh Khoa, sinh viên khóa K71 ngành Địa Chất Học tại Trường Đại học Khoa học Tự nhiên — ĐHQGHN. Trong bối cảnh khoa học Trái Đất ngày càng gắn chặt với GIS, viễn thám, phân tích dữ liệu và trí tuệ nhân tạo, học phần Nhập môn công nghệ số và ứng dụng AI giúp tôi hình thành thói quen làm việc khoa học: tổ chức dữ liệu chặt chẽ, đánh giá nguồn tin bằng tiêu chí rõ ràng, thiết kế Prompt có cấu trúc, cộng tác trực tuyến hiệu quả và sáng tạo nội dung minh bạch nguồn gốc.';

export const LEARNING_GOALS = [
  'Chuẩn hóa thao tác quản lý thư mục và quy tắc đặt tên tệp xuyên suốt 4 năm học Địa Chất Học.',
  'Thành thạo chiến lược tìm kiếm học thuật (Google Scholar, VNU Scholar, USGS, NASA) và chấm điểm độ tin cậy nguồn.',
  'Ứng dụng linh hoạt Prompt Engineering (Role, Chain-of-Thought, Few-shot, Feynman) trong học tập và nghiên cứu.',
  'Duy trì tính minh bạch, kiểm chứng nguồn gốc và liêm chính học thuật khi sử dụng công cụ số và AI.',
];

export const REFLECTION_SECTIONS: ReflectionSections = {
  learned:
    'Qua chuỗi bài tập từ Bài 1 đến Bài 6, tôi đã hình thành trọn vẹn quy trình làm việc số: từ tổ chức và bảo toàn dữ liệu trên File Explorer, sàng lọc và xếp hạng 14 nguồn học thuật về trượt lở đất Việt Nam theo thang 25 điểm, so sánh 3 cấp độ viết Prompt thực nghiệm trên ChatGPT, phối hợp 4 công cụ nhóm cho đề tài đá biến chất (Nhóm 13 QHT10), cho đến thiết kế và cải tiến Infographic dựa trên phản hồi thực tế của 6 người đánh giá.',
  challenges:
    'Thử thách lớn nhất là giữ vững tính chính xác và khả năng kiểm chứng nguồn. Ở Bài 2, có những bài báo mới nhưng phạm vi dữ liệu hạn chế; ở Bài 5, việc rút gọn thông tin thống kê vào một trang Infographic đòi hỏi cắt bỏ nhiều chi tiết phụ nhưng vẫn không làm sai lệch số liệu gốc. Quá trình tiếp nhận góp ý từ người đọc giúp tôi thấy rõ khoảng cách giữa “người làm hiểu” và “người xem hiểu nhanh”.',
  growth:
    'So với đầu học kỳ 1 năm 2026–2027, tôi làm việc có kế hoạch hơn (rõ vai trò, rõ mốc thời gian, rõ phiên bản v1.0 → v2.0), tự tin hơn trong việc đặt câu hỏi đúng cho AI thay vì nhận kết quả chung chung và ý thức rõ hơn về đạo đức học thuật khi trích dẫn tài liệu.',
  futureApplication:
    'Trong các học phần chuyên ngành Địa Chất Học tiếp theo (Thạch học, Địa chất cấu tạo, Bản đồ địa chất và GIS/Viễn thám), tôi sẽ áp dụng trực tiếp cấu trúc thư mục rõ ràng để quản lý dữ liệu thực địa, dùng chuẩn trích dẫn Harvard cho báo cáo tiểu luận, tiếp tục khai thác Trello/Google Drive cho đề tài nhóm và tuân thủ 7 nguyên tắc AI có trách nhiệm trong nghiên cứu khoa học.',
};

export const CAREER_DIRECTIONS: CareerDirectionItem[] = [
  {
    number: '01',
    phase: 'Nền tảng học thuật · 2026–2030',
    title: 'Duy trì GPA 3.2 – 4.0 (Tốt đến Xuất sắc)',
    description:
      'Xây dựng lộ trình học tập kỷ luật xuyên suốt các học phần đại cương và chuyên ngành Địa Chất Học, chủ động ôn luyện và đạt thành tích ổn định từ mức Tốt đến Xuất sắc.',
    highlight: 'Mục tiêu GPA: 3.2 – 4.0',
  },
  {
    number: '02',
    phase: 'Chuyên môn & công nghệ số',
    title: 'Kết hợp Địa chất với GIS, Viễn thám & AI',
    description:
      'Tích lũy năng lực xử lý bản đồ số, phân tích dữ liệu không gian, đọc ảnh viễn thám và ứng dụng AI có kiểm chứng trong nghiên cứu tai biến địa chất như trượt lở đất.',
    highlight: 'GIS · Viễn thám · Dữ liệu số',
  },
  {
    number: '03',
    phase: 'Thực địa & nghiên cứu khoa học',
    title: 'Tham gia đề tài nhóm và khảo sát thực tế',
    description:
      'Chủ động phối hợp trong các nhóm nghiên cứu khoa học sinh viên, rèn luyện kỹ năng thu thập – chuẩn hóa mẫu địa chất, viết báo cáo chuẩn trích dẫn Harvard.',
    highlight: 'Thực địa · Báo cáo khoa học',
  },
  {
    number: '04',
    phase: 'Định hướng nghề nghiệp tương lai',
    title: 'Kỹ sư / Nhà nghiên cứu Địa Chất hiện đại',
    description:
      'Hướng tới vị trí kỹ sư địa chất, chuyên viên phân tích tai biến – tài nguyên môi trường hoặc tiếp tục học cao hơn với nền tảng học thuật vững chắc (GPA 3.2 – 4.0) và tư duy số.',
    highlight: 'Nghiên cứu · Kỹ thuật · Bền vững',
  },
];
