import type {
  CuocThiPageData,
  DoiTacPageData,
  GioiThieuPageData,
  HanhTrinhPageData,
  LienHePageData,
  ThiSinhPageData,
  TinTucPageData,
} from "@/src/types/pages.type";

export const gioiThieuSeed: GioiThieuPageData = {
  hero: {
    eyebrow: "Về Miss Legacy",
    title: "Đại sứ Tinh hoa Sắc Việt",
    description:
      "Tìm hiểu bối cảnh, định vị, năm trụ cột chiến lược và cấu trúc hệ sinh thái của chương trình Miss Legacy.",
  },
};

export const cuocThiSeed: CuocThiPageData = {
  hero: {
    eyebrow: "Thông tin chính thức",
    title: "Cuộc thi Miss Legacy",
    description:
      "Tổng quan cấu trúc giải thưởng, lộ trình dự kiến và trạng thái ban hành thể lệ tuyển chọn từ Ban Tổ Chức.",
  },
  regulationsNotice:
    "Lưu ý: Các mốc thời gian dưới đây mang tính chất dự kiến. Đối tượng, tiêu chí tuyển chọn và thể lệ chính thức sẽ chỉ được áp dụng khi có văn bản phê duyệt và công bố từ Ban Tổ Chức.",
  policyBlocks: [
    {
      id: "policy-eligibility",
      title: "Đối tượng dự thi",
      statusLabel: "Chờ BTC công bố chính thức",
      description:
        "Thông tin chi tiết về độ tuổi, điều kiện dự thi và hồ sơ đăng ký sẽ được cập nhật khi cổng tuyển sinh mở chính thức.",
      provenance: "placeholder",
    },
    {
      id: "policy-criteria",
      title: "Tiêu chí tuyển chọn",
      statusLabel: "Chờ BTC công bố chính thức",
      description:
        "Hệ thống tiêu chí đánh giá tri thức văn hóa, bản lĩnh sân khấu, năng lực truyền thông và định hướng đại sứ đang chờ Ban Tổ Chức ban hành.",
      provenance: "placeholder",
    },
    {
      id: "policy-rules",
      title: "Thể lệ & Quy chế cuộc thi",
      statusLabel: "Chưa ban hành văn bản chính thức",
      description:
        "Thể lệ chi tiết từng vòng thi và quy chế bình chọn sẽ được đăng tải nguyên văn khi Ban Tổ Chức chính thức phát hành.",
      provenance: "placeholder",
    },
  ],
};

export const hanhTrinhSeed: HanhTrinhPageData = {
  hero: {
    eyebrow: "Hành trình Miss Legacy",
    title: "Lộ trình, Phát sóng & Tư liệu",
    description:
      "Theo dõi lộ trình dự kiến các vòng thi, 05 tập truyền hình thực tế và không gian tư liệu hình ảnh của chương trình.",
  },
};

export const thiSinhSeed: ThiSinhPageData = {
  hero: {
    eyebrow: "Hồ sơ dự thi",
    title: "Thí sinh Miss Legacy",
    description:
      "Tra cứu danh sách, tìm kiếm theo tên hoặc số báo danh (SBD) và lọc hồ sơ thí sinh theo từng vòng thi.",
  },
  searchPlaceholder: "Tìm theo tên thí sinh hoặc SBD...",
    roundOptions: [
      { value: "all", label: "Tất cả vòng thi" },
      { value: "north-audition", label: "Sơ khảo miền Bắc" },
      { value: "south-audition", label: "Sơ khảo miền Nam" },
      { value: "finale", label: "Chung kết" },
    ],
    emptyStateTitle: "Chưa công bố danh sách thí sinh chính thức",
  emptyStateDescription:
    "Hồ sơ thí sinh chính thức sẽ được hiển thị tại đây sau khi Ban Tổ Chức hoàn tất tiếp nhận và công bố kết quả tuyển sinh.",
};

export const tinTucSeed: TinTucPageData = {
  hero: {
    eyebrow: "Truyền thông & Báo chí",
    title: "Tin tức & Thông báo",
    description:
      "Tổng hợp tin tức, thông cáo báo chí, thông báo từ Ban Tổ Chức và câu chuyện văn hóa di sản.",
  },
};

export const doiTacSeed: DoiTacPageData = {
  hero: {
    eyebrow: "Đồng hành & Tài trợ",
    title: "Đối tác & Nhà tài trợ",
    description:
      "Ghi nhận các đơn vị tổ chức, đối tác đồng hành và nhà tài trợ theo đúng phân nhóm quyền lợi thực tế.",
  },
  partnershipNoteTitle: "Kết nối đồng hành cùng Miss Legacy",
  partnershipNoteDescription:
    "Các đơn vị quan tâm hợp tác truyền thông hoặc đồng hành tài trợ vui lòng liên hệ trực tiếp với Ban Tổ Chức qua kênh chính thức của QTM.",
};

export const lienHeSeed: LienHePageData = {
  hero: {
    eyebrow: "Thông tin liên hệ",
    title: "Liên hệ Ban Tổ Chức",
    description:
      "Thông tin liên hệ chính thức của đơn vị thực hiện chương trình Đại sứ Tinh hoa Sắc Việt – Miss Legacy.",
  },
  officeHoursNote:
    "Vui lòng liên hệ qua Hotline hoặc Email chính thức để được hỗ trợ thông tin về chương trình, truyền thông và hợp tác.",
  channelNotice:
    "Website hiện chưa kích hoạt biểu mẫu gửi trực tuyến; mọi trao đổi chính thức được tiếp nhận qua Hotline và Email của QTM.",
};
