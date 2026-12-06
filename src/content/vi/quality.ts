// Generated from design-handoff/content/*.json, then maintained by hand.
import type { QualityContent } from '../types';

export const quality: QualityContent = {
  "meta": {
    "title": "Live QA — kết quả test của chính trang này",
    "description": "Portfolio này tự kiểm thử: mỗi lần push đều chạy Playwright, axe-core và Lighthouse trên GitHub Actions, và chỉ lần chạy xanh mới được deploy."
  },
  "hero": {
    "eyebrow": "LIVE QA · KẾT QUẢ TEST CỦA CHÍNH TRANG NÀY",
    "heading": "Portfolio này tự kiểm thử chính nó.",
    "intro": "Mỗi lần push đều chạy bộ test Playwright trên GitHub Actions: chức năng, khả năng truy cập, giao diện, responsive và hiệu năng. Đây là lần chạy gần nhất, đúng như CI báo cáo.",
    "sampleBadge": "DỮ LIỆU MẪU · được thay bằng kết quả CI khi build"
  },
  "latest": {
    "label": "Lần chạy gần nhất",
    "passed": "ĐẠT",
    "failed": "LỖI",
    "flaky": "CHẬP CHỜN",
    "duration": "THỜI GIAN",
    "headlines": {
      "pass": "Tất cả kiểm tra đều đạt",
      "retry": "Đạt, 1 test phải chạy lại",
      "fail": "Chạy lỗi, đã chặn deploy"
    },
    "runPrefix": "lần chạy #",
    "blockingSuffix": " lỗi chặn"
  },
  "history": {
    "heading": "20 lần chạy gần nhất",
    "legend": {
      "pass": "đạt",
      "retry": "đạt sau khi chạy lại",
      "fail": "lỗi"
    },
    "groupLabel": "Chọn một lần chạy để xem chi tiết",
    "runLabelPrefix": "Lần chạy #",
    "showing": "Đang xem",
    "clickRun": "bấm vào một lần chạy để xem chi tiết"
  },
  "suites": {
    "heading": "Các bộ test",
    "status": "ĐẠT",
    "passedSuffix": " đạt",
    "items": {
      "smoke": {
        "name": "Smoke",
        "desc": "Mọi trang đều tải được, điều hướng và liên kết neo hoạt động."
      },
      "a11y": {
        "name": "Khả năng truy cập",
        "desc": "Quy tắc WCAG 2.2 AA trên mọi trang."
      },
      "visual": {
        "name": "Hồi quy giao diện",
        "desc": "So sánh ảnh chụp với bản chuẩn đã duyệt."
      },
      "responsive": {
        "name": "Responsive",
        "desc": "Khung nhìn điện thoại, máy tính bảng và desktop."
      },
      "interactions": {
        "name": "Tương tác",
        "desc": "Mức độ phù hợp, chạy lại test và chọn lần chạy."
      },
      "links": {
        "name": "Liên kết hỏng",
        "desc": "Mọi liên kết nội bộ và liên kết neo đều hoạt động."
      }
    }
  },
  "lighthouse": {
    "eyebrow": "LIGHTHOUSE · DI ĐỘNG",
    "heading": "Bản phát hành bị chặn nếu hiệu năng dưới 90, hoặc bất kỳ điểm nào khác dưới 100.",
    "labels": {
      "performance": "Hiệu năng",
      "accessibility": "Truy cập",
      "bestPractices": "Thực hành tốt",
      "seo": "SEO"
    }
  },
  "how": {
    "heading": "Cách hoạt động",
    "steps": [
      {
        "label": "BƯỚC 1",
        "name": "Mở pull request",
        "text": "Mọi thay đổi đều đi qua một pull request và kích hoạt workflow GitHub Actions."
      },
      {
        "label": "BƯỚC 2",
        "name": "Chạy mọi bộ test",
        "text": "Playwright và axe-core kiểm thử bản build trong Docker; Lighthouse chấm điểm mọi trang."
      },
      {
        "label": "BƯỚC 3",
        "name": "Kiểm soát deploy",
        "text": "Chỉ lần chạy xanh mới được deploy, và kết quả được đăng lên trang này."
      }
    ],
    "ctaContact": "Muốn điều này cho sản phẩm của bạn? Hãy trao đổi",
    "ctaFramework": "Đọc phân tích chi tiết framework"
  }
};
