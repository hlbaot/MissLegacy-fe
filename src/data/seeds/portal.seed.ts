import type { PortalSeedData } from "@/src/types/portal.type";

export const portalSeed: PortalSeedData = {
  registrationSteps: [
    {
      step: 1,
      id: "personal",
      title: "Thông tin cá nhân",
      subtitle: "Họ tên, ngày sinh và thông tin cơ bản.",
    },
    {
      step: 2,
      id: "contact",
      title: "Thông tin liên hệ",
      subtitle: "Điện thoại, email và địa chỉ liên hệ.",
    },
    {
      step: 3,
      id: "eligibility",
      title: "Điều kiện dự thi",
      subtitle: "Học vấn, ngoại ngữ và hoạt động văn hóa.",
    },
    {
      step: 4,
      id: "media",
      title: "Hồ sơ truyền thông",
      subtitle: "Kênh thông tin cá nhân và ghi chú tư liệu ảnh/video.",
    },
    {
      step: 5,
      id: "entry",
      title: "Nội dung dự thi",
      subtitle: "Câu chuyện bản sắc và định hướng đại sứ (nếu có).",
    },
    {
      step: 6,
      id: "terms",
      title: "Xác nhận điều khoản",
      subtitle: "Kiểm tra lại thông tin và xác nhận cam kết.",
    },
  ],
  statusMeta: {
    draft: {
      status: "draft",
      label: "Chưa nộp",
      description:
        "Hồ sơ đang ở trạng thái bản nháp minh họa trên giao diện, chưa gửi tới Ban Tổ Chức.",
    },
    under_review: {
      status: "under_review",
      label: "Đang xét duyệt",
      description:
        "Hồ sơ đã tiếp nhận trên giao diện minh họa và đang chờ Ban Tổ Chức kiểm tra điều kiện.",
    },
    needs_supplement: {
      status: "needs_supplement",
      label: "Cần bổ sung",
      description:
        "Ban Tổ Chức đề nghị bổ sung hoặc cập nhật thêm tư liệu ảnh, video hoặc giấy tờ liên quan.",
    },
    approved: {
      status: "approved",
      label: "Đã được duyệt",
      description:
        "Hồ sơ đáp ứng điều kiện hợp lệ (trạng thái UI minh họa, chờ đối chiếu nghiệp vụ Backend).",
    },
  },
  previewApplication: {
    applicationCode: "ML-PREVIEW-001",
    status: "under_review",
    personal: {
      fullName: "Thí sinh Minh họa (UI Preview)",
      dateOfBirth: "2002-01-01",
      hometown: "Hà Nội",
      heightCm: "Chờ cập nhật",
    },
    contact: {
      phone: "Chưa công khai",
      email: "preview@example.com",
      address: "Thông tin riêng tư chỉ hiển thị trong Cổng thí sinh",
    },
    eligibility: {
      education: "Đang cập nhật",
      languages: "Tiếng Việt, Tiếng Anh",
      culturalExperience:
        "Tham gia các hoạt động tìm hiểu và quảng bá di sản văn hóa địa phương.",
    },
    media: {
      socialOrPortfolioUrl: "",
      mediaNote: "Chưa kích hoạt tải tệp thật trong giai đoạn Frontend UI.",
    },
    entry: {
      personalStory:
        "Chia sẻ góc nhìn về việc kết nối di sản văn hóa Việt Nam với thế hệ trẻ.",
      ambassadorProject:
        "Dự án cộng đồng dự kiến gắn với văn hóa và du lịch xanh.",
    },
    terms: {
      confirmedAccuracy: true,
      agreedToRules: true,
    },
    updatedAtLabel: "Trạng thái giao diện mẫu (chưa lưu máy chủ)",
    provenance: "placeholder",
  },
  mediaSlots: [
    {
      id: "slot-portrait",
      label: "Ảnh chân dung chính diện",
      requirement: "Tỷ lệ 3:4 hoặc 4:5 (tải lên khi tích hợp Backend)",
      stateLabel: "Chưa tải lên (UI Preview)",
    },
    {
      id: "slot-fullbody",
      label: "Ảnh toàn thân",
      requirement: "Ảnh rõ nét, trang phục lịch sự",
      stateLabel: "Chưa tải lên (UI Preview)",
    },
    {
      id: "slot-intro-video",
      label: "Video giới thiệu bản thân",
      requirement: "Định dạng và thời lượng theo quy chế BTC",
      stateLabel: "Chưa tải lên (UI Preview)",
    },
    {
      id: "slot-documents",
      label: "Tài liệu / Giấy tờ bổ sung",
      requirement: "Theo yêu cầu xét duyệt của Ban Tổ Chức",
      stateLabel: "Chưa tải lên (UI Preview)",
    },
  ],
  notifications: [
    {
      id: "noti-1",
      title: "Thông báo trạng thái giao diện Cổng thí sinh",
      message:
        "Các thông báo chính thức từ Ban Tổ Chức sẽ hiển thị tại đây sau khi tích hợp hệ thống Backend.",
      statusLabel: "UI Preview",
    },
  ],
};
