// Generated from design-handoff/content/*.json, then maintained by hand.
import type { FrameworkContent } from '../types';

export const framework: FrameworkContent = {
  "meta": {
    "title": "Phân tích framework — Avery Thao Huynh",
    "description": "Cách Avery thiết kế framework Playwright end-to-end cho một nền tảng du lịch nhiều sản phẩm: các lớp, vòng phản hồi, cấu trúc repo và một test mẫu."
  },
  "hero": {
    "back": "← Quay lại các test case",
    "eyebrow": "PHÂN TÍCH FRAMEWORK · TC-001 · BAKUUN",
    "heading": "Giải phẫu một test framework chạy ở mỗi lần phát hành.",
    "intro": "Cách tôi thiết kế framework end-to-end cho một nền tảng du lịch nhiều sản phẩm: lớp nào đảm nhận việc gì, test được viết nhanh hơn với AI agent ra sao, và lỗi production quay ngược lại bộ test như thế nào.",
    "facts": [
      {
        "term": "CÔNG NGHỆ",
        "value": "Playwright · TypeScript"
      },
      {
        "term": "MẪU THIẾT KẾ",
        "value": "Page objects + fixtures"
      },
      {
        "term": "CHẠY",
        "value": "CI, mỗi lần phát hành"
      },
      {
        "term": "HỖ TRỢ",
        "value": "Claude Code test agent"
      }
    ]
  },
  "architecture": {
    "eyebrow": "01 — KIẾN TRÚC",
    "heading": "Mỗi lớp chỉ làm một việc.",
    "layersLabel": "Các lớp của framework, từ test đến CI",
    "layers": [
      {
        "tag": "1 · SPECS",
        "name": "Ý định của test",
        "text": "Ngắn, dễ đọc, theo ngôn ngữ nghiệp vụ."
      },
      {
        "tag": "2 · FIXTURES",
        "name": "Thiết lập & xác thực",
        "text": "Trạng thái mới, tách biệt cho từng test."
      },
      {
        "tag": "3 · PAGES + API",
        "name": "Page objects, API clients",
        "text": "Quản lý mọi locator và endpoint."
      },
      {
        "tag": "4 · RUNNER",
        "name": "Playwright",
        "text": "Chạy song song theo từng sản phẩm."
      },
      {
        "tag": "5 · CI",
        "name": "Cổng phát hành",
        "text": "Regression chạy trước mỗi lần phát hành.",
        "highlight": true
      }
    ],
    "loops": [
      {
        "label": "VÒNG PHẢN HỒI · TRƯỚC KHI CODE",
        "steps": [
          "Yêu cầu",
          "Claude Code agent",
          "Nháp case + script",
          "QA review → Specs"
        ]
      },
      {
        "label": "VÒNG PHẢN HỒI · SAU PHÁT HÀNH",
        "steps": [
          "Lỗi trên production",
          "Cảnh báo Sentry",
          "Nguyên nhân gốc",
          "Test regression mới"
        ]
      }
    ]
  },
  "structure": {
    "eyebrow": "02 — CẤU TRÚC",
    "heading": "Một repo mà ai cũng dễ dàng tìm đường.",
    "treeLabel": "Cấu trúc repository",
    "tree": "# simplified\ne2e/\n├── tests/\n│   ├── smoke/            tagged @smoke\n│   └── regression/       one folder per product\n├── fixtures/             auth, data, page wiring\n├── pages/                page objects\n├── api/                  typed API clients\n├── data/                 factories, isolated per test\n├── agents/               Claude Code prompts\n└── playwright.config.ts",
    "decisions": [
      {
        "id": "D1",
        "title": "Page object giữ locator; test giữ ý định",
        "text": "Thay đổi giao diện chỉ sửa ở một chỗ, không phải năm mươi file spec."
      },
      {
        "id": "D2",
        "title": "Fixture để thiết lập, không dùng trạng thái chung",
        "text": "Test chạy song song, theo bất kỳ thứ tự nào mà không ảnh hưởng nhau."
      },
      {
        "id": "D3",
        "title": "Thiết lập qua API, kiểm tra qua giao diện",
        "text": "Test giao diện ngắn gọn, nhanh và chỉ kiểm tra những gì người dùng thấy."
      },
      {
        "id": "D4",
        "title": "AI soạn nháp, con người duyệt",
        "text": "Agent giúp viết nhanh hơn; mọi test được sinh ra đều được review như code."
      }
    ]
  },
  "example": {
    "eyebrow": "03 — MỘT TEST TRÔNG NHƯ THẾ NÀO",
    "heading": "Năm dòng mà product manager cũng đọc được.",
    "text": "Fixture cung cấp mọi thứ test cần, nên spec đọc như chính user story mà nó bảo vệ.",
    "codeLabel": "Test mẫu",
    "code": "// illustrative\ntest('buyer books a room @regression', async ({ portal, bookingApi }) => {\n  const hotel = await bookingApi.seedHotel();\n  await portal.search(hotel.city);\n  await portal.book(hotel.rooms[0]);\n  await expect(portal.confirmation).toBeVisible();\n});"
  },
  "results": {
    "eyebrow": "04 — KẾT QUẢ",
    "metrics": [
      {
        "label": "THỜI GIAN REGRESSION",
        "value": "Thủ công → mỗi lần phát hành"
      },
      {
        "label": "SẢN PHẨM ĐƯỢC BAO PHỦ",
        "value": "Toàn bộ"
      },
      {
        "label": "LỖI REGRESSION LỌT RA",
        "value": "Lặp lại → phát hiện sớm"
      }
    ],
    "ctaHome": "← Tất cả test case",
    "ctaQuality": "Xem trang này tự test →"
  }
};
