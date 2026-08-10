import fs from 'fs';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle } from 'docx';

const doc = new Document({
  sections: [
    {
      properties: {},
      children: [
        new Paragraph({
          text: "HƯỚNG DẪN CÀI ĐẶT MÔI TRƯỜNG & CHẠY WEB PORTFOLIO TẠI NHÀ",
          heading: HeadingLevel.HEADING_1,
          alignment: AlignmentType.CENTER,
          spacing: { after: 300 },
        }),

        new Paragraph({
          children: [
            new TextRun({ text: "Dành cho: ", bold: true }),
            new TextRun("Motion Graphic Designer & 2D Animator (Non-tech)\n"),
            new TextRun({ text: "Mục đích: ", bold: true }),
            new TextRun("Cài đặt phần mềm ở máy nhà để chạy và ra lệnh cho Antigravity AI Agent tiếp tục sửa web.\n"),
            new TextRun({ text: "Chi phí: ", bold: true }),
            new TextRun("100% Miễn phí vĩnh viễn."),
          ],
          spacing: { after: 400 },
        }),

        new Paragraph({
          text: "PHẦN 1: CÁC PHẦN MỀM CẦN CÀI ĐẶT Ở MÁY NHÀ (CHỈ CÀI 1 LẦN)",
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 200 },
        }),

        new Paragraph({
          children: [
            new TextRun({ text: "1. Node.js (Môi trường chạy Web Local):\n", bold: true }),
            new TextRun("- Truy cập trang chủ: https://nodejs.org/\n"),
            new TextRun("- Tải bản LTS (khuyên dùng, ví dụ v20 hoặc v22).\n"),
            new TextRun("- Mở file đã tải về (.msi) -> Bấm 'Next' cho tới khi hoàn tất.\n\n"),

            new TextRun({ text: "2. Git (Công cụ đồng bộ mã nguồn):\n", bold: true }),
            new TextRun("- Truy cập trang chủ: https://git-scm.com/\n"),
            new TextRun("- Tải bản dành cho Windows -> Bấm 'Next' mặc định cho tới khi cài xong.\n\n"),

            new TextRun({ text: "3. VS Code (Visual Studio Code - Trình xem file):\n", bold: true }),
            new TextRun("- Truy cập: https://code.visualstudio.com/\n"),
            new TextRun("- Tải về và cài đặt bình thường.\n\n"),

            new TextRun({ text: "4. Antigravity CLI / Antigravity IDE (AI Agent ở máy nhà):\n", bold: true }),
            new TextRun("- Mở ứng dụng Antigravity ở máy nhà -> Đăng nhập tài khoản Google của bạn.\n"),
          ],
          spacing: { after: 300 },
        }),

        new Paragraph({
          text: "PHẦN 2: HƯỚNG DẪN TẢI MÃ NGUỒN VỀ MÁY NHÀ & CHẠY THỬ",
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 200 },
        }),

        new Paragraph({
          children: [
            new TextRun({ text: "Bước 1: ", bold: true }),
            new TextRun("Tải mã nguồn từ GitHub về máy nhà:\n"),
            new TextRun("Mở Terminal / PowerShell ở máy nhà và gõ lệnh:\n"),
            new TextRun({ text: "git clone <link-github-repo-cua-ban>\n", italic: true, color: "0066CC" }),
            new TextRun("Hoặc giải nén file ZIP dự án được gửi từ máy công ty vào thư mục trên máy nhà (ví dụ: D:\\Portfolio-2D).\n\n"),

            new TextRun({ text: "Bước 2: ", bold: true }),
            new TextRun("Cài đặt thư viện dự án ở máy nhà:\n"),
            new TextRun("Mở VS Code -> File -> Open Folder (Chọn thư mục web) -> Mở Terminal (Ctrl + `) -> Gõ lệnh:\n"),
            new TextRun({ text: "npm install\n", bold: true, color: "008000" }),
            new TextRun("(Thao tác này chỉ cần chạy 1 lần duy nhất trên máy nhà).\n\n"),

            new TextRun({ text: "Bước 3: ", bold: true }),
            new TextRun("Xem thử trang web chạy trên máy nhà:\n"),
            new TextRun("Tại Terminal của VS Code, gõ lệnh:\n"),
            new TextRun({ text: "npm run dev\n", bold: true, color: "008000" }),
            new TextRun("Trang web sẽ lập tức tự động mở lên tại địa chỉ http://localhost:3000 để bạn xem thử!\n"),
          ],
          spacing: { after: 300 },
        }),

        new Paragraph({
          text: "PHẦN 3: CÁCH RA LỆNH CHO ANTIGRAVITY AI AGENT Ở MÁY NHÀ SỬA WEB",
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 200 },
        }),

        new Paragraph({
          children: [
            new TextRun("Khi ở máy nhà, bạn không cần tự mình sửa code! Chỉ cần mở Antigravity lên và gõ bằng Tiếng Việt như sau:\n\n"),
            new TextRun({ text: "Mẫu câu 1 (Thêm dự án): ", bold: true }),
            new TextRun('"Antigravity ơi, thêm giúp tôi 1 dự án 2D Animation mới tên là Cyber Explainer, video link YouTube là https://youtube.com/..., danh mục 2D Animation."\n\n'),

            new TextRun({ text: "Mẫu câu 2 (Đổi màu/Giao diện): ", bold: true }),
            new TextRun('"Antigravity ơi, đổi tông màu nút bấm sang màu tím neon và chỉnh con trỏ chuột phình to hơn giúp tôi."\n\n'),

            new TextRun({ text: "Mẫu câu 3 (Đăng web lên mạng): ", bold: true }),
            new TextRun('"Antigravity ơi, hãy đẩy bản mới nhất lên GitHub và Vercel giúp tôi."\n'),
          ],
          spacing: { after: 400 },
        }),

        new Paragraph({
          text: "Chúc bạn có một trang Web Portfolio hoành tráng & đẳng cấp!",
          alignment: AlignmentType.CENTER,
          spacing: { before: 300 },
        })
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync("Huong_Dan_Cai_Dat_Website_Portfolio.docx", buffer);
  console.log("File Huong_Dan_Cai_Dat_Website_Portfolio.docx generated successfully!");
});
