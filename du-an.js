// Danh sách dự án hiện trên trang danh mục. Tác giả: Lục Hồng Kỳ.
// Thêm dự án: chép một khối { ... } bên dưới, dán xuống cuối danh sách rồi sửa chữ.
// Số thứ tự, tổng số dự án và bộ lọc trên trang tự tính theo danh sách này.
// accent là màu chấm tròn của thẻ: red, blue, gold, green hoặc purple.

const CAP_NHAT = "Tháng 12, 2026";

const DU_AN = [
  {
    name: "Thống kê giải ngân",
    summary:
      "Một không gian trực quan để theo dõi và trình bày thông tin giải ngân, giúp dữ liệu tài chính dễ quét và dễ trao đổi hơn.",
    category: "Dữ liệu công",
    technology: "HTML",
    status: "Đang phát triển",
    url: "https://thongkegiaingan.pages.dev/",
    accent: "red",
  },
  {
    name: "Thư viện hỏi đáp ngoại tỉnh",
    summary:
      "Không gian tra cứu và quản lý các câu hỏi, nội dung trả lời, văn bản phản hồi và thông tin xử lý giữa các cơ quan, giúp tìm kiếm, theo dõi và khai thác dữ liệu hỏi đáp ngoại tỉnh thuận tiện hơn.",
    category: "Quản trị",
    technology: "Apps Script + AI",
    status: "Đang phát triển",
    url: "https://luchongky.github.io/tong-hop-cong-van/",
    accent: "blue",
  },
  {
    name: "Thống kê giải ngân MTQG",
    summary:
      "Bảng thống kê tình hình giải ngân Chương trình mục tiêu quốc gia trên địa bàn tỉnh Cao Bằng, tập trung vào khả năng theo dõi tổng quan.",
    category: "Dữ liệu công",
    technology: "HTML",
    status: "Đang phát triển",
    url: "https://giainganmtqg.pages.dev/",
    accent: "gold",
  },
  {
    name: "Bản tin thu chi",
    summary:
      "Một hướng tiếp cận trình bày bản tin và thông tin thu — chi theo cách ngắn gọn, dễ đọc và có thể mở rộng thành giao diện dữ liệu.",
    category: "Truyền thông",
    technology: "CSS",
    status: "Đang phát triển",
    url: "https://luchongky.github.io/bantinthuchi/",
    accent: "green",
  },
  {
    name: "Tra cứu dự thảo văn bản",
    summary:
      "Công cụ tra cứu dự thảo văn bản từ các tỉnh, thành phố, hỗ trợ tìm kiếm và lọc theo địa phương.",
    category: "Dữ liệu công",
    technology: "HTML",
    status: "Đang phát triển",
    url: "https://luchongky.github.io/DuThaoScraper/",
    accent: "purple",
  },
  {
    name: "Thư viện Prompt Ngân sách by Lục Hồng Kỳ",
    summary:
      "Thư viện tập hợp các prompt chuyên dụng hỗ trợ tra cứu, phân tích và xử lý công việc ngân sách; giúp chuẩn hóa cách đặt câu hỏi, khai thác dữ liệu và tạo nhanh các nội dung tham mưu tài chính.",
    category: "Công cụ AI",
    technology: "Claude",
    status: "Đang phát triển",
    url: "https://doi-chieu-nghi-quyet.samlequynh.workers.dev/thu-vien-prompt",
    accent: "purple",
  },
  {
    name: "Đối chiếu nghị quyết dự toán xã",
    summary:
      "Công cụ để các xã, phường tự đối chiếu biểu số liệu kèm nghị quyết dự toán của HĐND xã với số tỉnh giao; chỉ rõ vị trí chênh lệch và gợi ý cách sửa. Kết quả mang tính hỗ trợ, quyết định thuộc về người dùng.",
    category: "Quản trị",
    technology: "Cloudflare + AI",
    status: "Đang hoạt động",
    url: "https://doi-chieu-nghi-quyet.samlequynh.workers.dev/",
    accent: "blue",
  },
];
