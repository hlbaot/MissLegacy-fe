import type { AdminSeedData } from "@/src/types/admin/admin.type";

const ALL_ROLES = [
  "Super Admin",
  "Lead/BTC",
  "Team thí sinh",
  "Team truyền thông",
  "Team bình chọn",
] as const;

export const adminSeed: AdminSeedData = {
  roles: [...ALL_ROLES],
  navigation: [
    {
      slug: "dashboard",
      label: "Dashboard",
      href: "/admin",
      allowedRoles: [...ALL_ROLES],
    },
    {
      slug: "noi-dung",
      label: "Quản lý nội dung",
      href: "/admin/noi-dung",
      allowedRoles: ["Super Admin", "Lead/BTC", "Team truyền thông"],
    },
    {
      slug: "ho-so",
      label: "Quản lý hồ sơ",
      href: "/admin/ho-so",
      allowedRoles: ["Super Admin", "Lead/BTC", "Team thí sinh"],
    },
    {
      slug: "thi-sinh",
      label: "Quản lý thí sinh",
      href: "/admin/thi-sinh",
      allowedRoles: ["Super Admin", "Lead/BTC", "Team thí sinh"],
    },
    {
      slug: "binh-chon",
      label: "Quản lý bình chọn",
      href: "/admin/binh-chon",
      allowedRoles: ["Super Admin", "Lead/BTC", "Team bình chọn"],
    },
    {
      slug: "banner",
      label: "Quản lý banner",
      href: "/admin/banner",
      allowedRoles: ["Super Admin", "Lead/BTC", "Team truyền thông"],
    },
    {
      slug: "thu-vien",
      label: "Quản lý thư viện",
      href: "/admin/thu-vien",
      allowedRoles: ["Super Admin", "Lead/BTC", "Team truyền thông"],
    },
    {
      slug: "nha-tai-tro",
      label: "Quản lý nhà tài trợ",
      href: "/admin/nha-tai-tro",
      allowedRoles: ["Super Admin", "Lead/BTC", "Team truyền thông"],
    },
    {
      slug: "thong-bao",
      label: "Quản lý thông báo",
      href: "/admin/thong-bao",
      allowedRoles: ["Super Admin", "Lead/BTC", "Team truyền thông"],
    },
    {
      slug: "tai-khoan",
      label: "Quản lý tài khoản",
      href: "/admin/tai-khoan",
      allowedRoles: ["Super Admin", "Lead/BTC"],
    },
    {
      slug: "bao-cao",
      label: "Báo cáo",
      href: "/admin/bao-cao",
      allowedRoles: ["Super Admin", "Lead/BTC", "Team bình chọn"],
    },
    {
      slug: "nhat-ky",
      label: "Nhật ký",
      href: "/admin/nhat-ky",
      allowedRoles: ["Super Admin", "Lead/BTC"],
    },
  ],
  dashboardStats: [
    {
      id: "stat-apps",
      label: "Hồ sơ dự thi",
      value: "0 (Chưa mở tuyển sinh)",
      previewBadge: "Số liệu minh họa",
      note: "Chờ tích hợp Backend & mở cổng tuyển sinh",
    },
    {
      id: "stat-contestants",
      label: "Thí sinh công khai",
      value: "0 (Chưa công bố)",
      previewBadge: "Số liệu minh họa",
      note: "Ẩn phân khu placeholder trên website công khai",
    },
    {
      id: "stat-voting",
      label: "Trạng thái bình chọn",
      value: "Chưa mở",
      previewBadge: "Số liệu minh họa",
      note: "Không cho phép chỉnh sửa kết quả vote thủ công",
    },
    {
      id: "stat-sponsors",
      label: "Đơn vị xác nhận",
      value: "1 (QTM)",
      previewBadge: "Dữ liệu tài liệu",
      note: "Các nhà tài trợ khác đang chờ ký kết",
    },
  ],
  homepageSections: [
    {
      id: "sec-announcement",
      name: "Announcement Bar",
      visible: true,
      note: "Cấu hình qua layout.seed.ts",
    },
    {
      id: "sec-hero",
      name: "Hero Banner",
      visible: true,
      note: "Luôn hiển thị đầu trang chủ",
    },
    {
      id: "sec-intro",
      name: "Giới thiệu Miss Legacy",
      visible: true,
      note: "Nội dung định vị từ PDF",
    },
    {
      id: "sec-mission",
      name: "Sứ mệnh & 5 Trụ cột",
      visible: true,
      note: "Nội dung 5 trụ cột từ PDF",
    },
    {
      id: "sec-ecosystem",
      name: "Hệ sinh thái",
      visible: true,
      note: "2 hợp phần chính + hoạt động bổ trợ",
    },
    {
      id: "sec-timeline",
      name: "Timeline dự kiến",
      visible: true,
      note: "Đánh dấu toàn bộ là dự kiến",
    },
    {
      id: "sec-awards",
      name: "Giải thưởng chính thức",
      visible: true,
      note: "Theo cơ cấu giải thưởng PDF",
    },
    {
      id: "sec-contestants",
      name: "Thí sinh nổi bật",
      visible: false,
      note: "Đang ẩn trên public site cho đến khi có danh sách chính thức",
    },
    {
      id: "sec-voting",
      name: "Bình chọn trực tuyến",
      visible: true,
      note: "Hiển thị trạng thái Chưa mở",
    },
    {
      id: "sec-reality",
      name: "Truyền hình thực tế",
      visible: true,
      note: "05 tập phát sóng dự kiến",
    },
  ],
  banners: [
    {
      id: "bn-hero-main",
      title: "Hero Banner – Đại sứ Tinh hoa Sắc Việt",
      device: "Desktop & Mobile",
      schedule: "Theo giai đoạn chương trình",
      ctaLabel: "Khám phá hành trình",
      active: true,
    },
    {
      id: "bn-announcement",
      title: "Announcement Bar – Thông báo chung",
      device: "Desktop & Mobile",
      schedule: "Chưa đặt lịch tự động",
      ctaLabel: "Không có CTA",
      active: true,
    },
  ],
  modules: {
    "noi-dung": {
      slug: "noi-dung",
      title: "Quản lý nội dung",
      description:
        "Bật/tắt hiển thị các phân khu Homepage và kiểm soát trạng thái công bố nội dung (UI Preview).",
      filterOptions: ["Tất cả", "Đang hiển thị", "Đang ẩn"],
      rows: [
        {
          id: "cnt-1",
          code: "SEC-01",
          title: "Hero Banner & Slogan chính thức",
          categoryOrRole: "Trang chủ",
          status: "Đang hiển thị",
          statusTone: "success",
          updatedAt: "UI Preview",
          note: "Nội dung theo Proposal PDF",
        },
        {
          id: "cnt-2",
          code: "SEC-08",
          title: "Thí sinh nổi bật (Placeholder SBD 001–003)",
          categoryOrRole: "Trang chủ",
          status: "Đang ẩn",
          statusTone: "neutral",
          updatedAt: "UI Preview",
          note: "Chờ danh sách thí sinh chính thức",
        },
      ],
    },
    "ho-so": {
      slug: "ho-so",
      title: "Quản lý hồ sơ",
      description:
        "Tiếp nhận, tìm kiếm, lọc trạng thái và xét duyệt hồ sơ đăng ký dự thi (UI Preview).",
      supportsReviewActions: true,
      filterOptions: [
        "Tất cả",
        "Chưa nộp",
        "Đang xét duyệt",
        "Cần bổ sung",
        "Đã được duyệt",
      ],
      rows: [
        {
          id: "app-preview-1",
          code: "ML-PREVIEW-001",
          title: "Hồ sơ minh họa 01 (UI Preview)",
          categoryOrRole: "Sơ khảo dự kiến",
          status: "Đang xét duyệt",
          statusTone: "warning",
          updatedAt: "Mẫu minh họa",
          note: "Chưa kết nối hồ sơ thật",
        },
      ],
    },
    "thi-sinh": {
      slug: "thi-sinh",
      title: "Quản lý thí sinh",
      description:
        "Quản lý thông tin công khai của thí sinh sau khi hồ sơ được duyệt (không hiển thị thông tin riêng tư).",
      filterOptions: ["Tất cả", "Chưa công bố", "Đã công bố"],
      rows: [
        {
          id: "con-preview-1",
          code: "SBD-001",
          title: "Thí sinh minh họa (Preview)",
          categoryOrRole: "Chưa phân vòng",
          status: "Chưa công bố",
          statusTone: "neutral",
          updatedAt: "Mẫu minh họa",
          note: "Ẩn trên public website",
        },
      ],
    },
    "binh-chon": {
      slug: "binh-chon",
      title: "Quản lý bình chọn",
      description:
        "Cấu hình đợt bình chọn, thời gian, đối soát và thống kê. Không cho phép chỉnh sửa kết quả vote tùy tiện từ giao diện.",
      readOnlyResultsNotice:
        "Chính sách toàn vẹn dữ liệu: Kết quả và số lượt bình chọn là dữ liệu chỉ đọc từ hệ thống đối soát, không cho phép chỉnh sửa thủ công trên giao diện Admin.",
      filterOptions: ["Tất cả", "Chưa mở", "Đang mở", "Đã kết thúc"],
      rows: [
        {
          id: "vote-round-1",
          code: "VOTE-01",
          title: "Đợt bình chọn Khán giả (Miễn phí)",
          categoryOrRole: "Chưa chốt thời gian",
          status: "Chưa mở",
          statusTone: "neutral",
          updatedAt: "UI Preview",
          note: "Không bảng xếp hạng công khai",
        },
      ],
    },
    banner: {
      slug: "banner",
      title: "Quản lý banner",
      description:
        "Cấu hình banner hiển thị cho Desktop/Mobile, lịch hiển thị và CTA theo từng giai đoạn.",
      filterOptions: ["Tất cả", "Đang bật", "Đang tắt"],
      rows: [
        {
          id: "bn-row-1",
          code: "BN-01",
          title: "Hero Banner Trang chủ",
          categoryOrRole: "Desktop & Mobile",
          status: "Đang bật",
          statusTone: "success",
          updatedAt: "UI Preview",
          note: "CTA Khám phá hành trình",
        },
      ],
    },
    "thu-vien": {
      slug: "thu-vien",
      title: "Quản lý thư viện",
      description:
        "Quản lý album ảnh, video sự kiện và 05 tập truyền hình thực tế.",
      filterOptions: ["Tất cả", "Sắp diễn ra", "Đang chuẩn bị"],
      rows: [
        {
          id: "lib-1",
          code: "ALB-01",
          title: "Họp báo công bố & Ký kết hợp tác",
          categoryOrRole: "Sự kiện công bố",
          status: "Sắp diễn ra",
          statusTone: "warning",
          updatedAt: "Dự kiến 19/01/2027",
          note: "Placeholder tư liệu",
        },
      ],
    },
    "nha-tai-tro": {
      slug: "nha-tai-tro",
      title: "Quản lý nhà tài trợ",
      description:
        "Quản lý đơn vị tổ chức, đối tác và nhà tài trợ theo cấp quyền lợi thực tế.",
      filterOptions: ["Tất cả", "Đã xác nhận", "Chờ ký kết"],
      rows: [
        {
          id: "sp-row-1",
          code: "ORG-01",
          title: "QTM",
          categoryOrRole: "Đơn vị tổ chức & truyền thông",
          status: "Đã xác nhận",
          statusTone: "success",
          updatedAt: "Theo PDF",
          note: "Hiển thị toàn site",
        },
      ],
    },
    "thong-bao": {
      slug: "thong-bao",
      title: "Quản lý thông báo",
      description:
        "Soạn thảo và điều phối thông báo BTC trên Announcement Bar và Cổng thí sinh.",
      filterOptions: ["Tất cả", "Đang bật", "Bản nháp"],
      rows: [
        {
          id: "noti-row-1",
          code: "NOTI-01",
          title: "Thông báo cập nhật thông tin mùa giải",
          categoryOrRole: "Announcement Bar",
          status: "Đang bật",
          statusTone: "success",
          updatedAt: "UI Preview",
          note: "Không thông báo mở tuyển sinh khi BTC chưa xác nhận",
        },
      ],
    },
    "tai-khoan": {
      slug: "tai-khoan",
      title: "Quản lý tài khoản",
      description:
        "Danh sách phân quyền 05 vai trò quản trị (Super Admin, Lead/BTC, Team thí sinh, Team truyền thông, Team bình chọn).",
      filterOptions: ["Tất cả", ...ALL_ROLES],
      rows: [
        {
          id: "acc-1",
          code: "ROLE-01",
          title: "Tài khoản mẫu Super Admin (UI Preview)",
          categoryOrRole: "Super Admin",
          status: "Minh họa",
          statusTone: "active",
          updatedAt: "UI Preview",
          note: "Chưa kết nối RBAC thật",
        },
        {
          id: "acc-2",
          code: "ROLE-02",
          title: "Tài khoản mẫu Lead/BTC (UI Preview)",
          categoryOrRole: "Lead/BTC",
          status: "Minh họa",
          statusTone: "active",
          updatedAt: "UI Preview",
          note: "Chưa kết nối RBAC thật",
        },
      ],
    },
    "bao-cao": {
      slug: "bao-cao",
      title: "Báo cáo",
      description:
        "Tổng hợp số liệu báo cáo hồ sơ, truyền thông và đối soát bình chọn (tất cả số liệu gắn nhãn minh họa).",
      readOnlyResultsNotice:
        "Số liệu báo cáo trong giai đoạn Frontend là dữ liệu minh họa (UI Preview), sẽ kết nối dữ liệu đối soát khi triển khai Backend.",
      filterOptions: ["Tất cả", "Hồ sơ", "Bình chọn", "Truyền thông"],
      rows: [
        {
          id: "rep-1",
          code: "RPT-01",
          title: "Báo cáo tổng hợp hồ sơ dự thi (Minh họa)",
          categoryOrRole: "Hồ sơ",
          status: "Minh họa",
          statusTone: "neutral",
          updatedAt: "UI Preview",
          note: "Chưa có dữ liệu thật",
        },
        {
          id: "rep-2",
          code: "RPT-02",
          title: "Báo cáo đối soát lượt bình chọn (Minh họa)",
          categoryOrRole: "Bình chọn",
          status: "Minh họa",
          statusTone: "neutral",
          updatedAt: "UI Preview",
          note: "Chỉ đọc",
        },
      ],
    },
    "nhat-ky": {
      slug: "nhat-ky",
      title: "Nhật ký",
      description:
        "Nhật ký thao tác hệ thống quản trị (UI Preview — chưa kết nối audit log thật).",
      filterOptions: ["Tất cả", "Nội dung", "Hồ sơ", "Bình chọn"],
      rows: [
        {
          id: "log-1",
          code: "LOG-01",
          title: "Khởi tạo cấu trúc Admin UI Preview",
          categoryOrRole: "Nội dung",
          status: "Minh họa",
          statusTone: "neutral",
          updatedAt: "UI Preview",
          note: "Chưa ghi nhận audit log thật",
        },
      ],
    },
  },
};
