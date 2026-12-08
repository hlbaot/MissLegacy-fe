import type { MediaPlanData } from "@/src/types/program.type";

/**
 * Source: Proposal PDF Pages 28-30 (Kế hoạch Truyền thông).
 * Marked internal_only: stored for reference, not automatically published on public website.
 */
export const mediaPlanSeed: MediaPlanData = {
  frameworkHeading: "Khung Truyền thông",
  frameworkIntro:
    "Đại sứ Tinh hoa Sắc Việt - Miss Legacy triển khai chiến lược truyền thông đa nền tảng, kết hợp giữa nội dung giải trí - trải nghiệm - thương mại, nhằm lan tỏa hình ảnh thí sinh, di sản và giá trị liên kết vùng một cách bền vững và có chiều sâu.",
  frameworkSourcePage: 29,
  frameworkPillars: [
    {
      order: 1,
      title: "Reality Show / Digital Series",
      description:
        "Chuỗi 4 tập hành trình di sản phát hành trên nền tảng số.",
    },
    {
      order: 2,
      title: "Short-form Content",
      description:
        "Video ngắn (TikTok, Reels, Shorts) hậu trường, thử thách, khoảnh khắc viral.",
    },
    {
      order: 3,
      title: "Livestream Commerce",
      description:
        "Bán hàng đặc sản – OCOP gắn với trải nghiệm thực tế của thí sinh.",
    },
    {
      order: 4,
      title: "PR & Editorial Content",
      description: "Bài báo, phỏng vấn, nhân vật truyền cảm hứng.",
    },
    {
      order: 5,
      title: "Event-based Content",
      description:
        "Nội dung từ các sự kiện, hoạt động cộng đồng và đêm chung kết thực cảnh.",
    },
  ],
  phasesHeading: "Các giai đoạn Truyền thông",
  phasesIntro:
    "Chiến lược truyền thông được triển khai theo lộ trình 3 giai đoạn, đảm bảo duy trì độ nóng liên tục và gia tăng giá trị thương hiệu cho chương trình.",
  phasesSourcePage: 30,
  phases: [
    {
      order: 1,
      phaseLabel: "GIAI ĐOẠN 1: Pre-Event (Khởi động & Nhận diện)",
      bullets: [
        "Tổ chức họp báo công bố cuộc thi, thông điệp và tinh thần di sản đương đại.",
        "Đẩy mạnh định vị cuộc thi trên các báo điện tử uy tín, thu hút hồ sơ thí sinh chất lượng cao từ các trường đại học quốc tế.",
        "Giới thiệu thí sinh, hành trình, đối tác đồng hành.",
        "Tạo nhận diện và kỳ vọng truyền thông.",
      ],
    },
    {
      order: 2,
      phaseLabel: "GIAI ĐOẠN 2: During Event (Lan tỏa & Tương tác)",
      bullets: [
        "Phát sóng chuỗi 5 tập truyền hình thực tế song song trên YouTube, Facebook, TikTok.",
        'Tạo các chiến dịch hashtag viral, các cuộc thi bình chọn "Đại sứ Công dân số" trực tuyến nhằm tối ưu hóa tương tác của khán giả đại chúng.',
        "Gia tăng độ phủ và gắn kết thương hiệu tài trợ.",
      ],
    },
    {
      order: 3,
      phaseLabel: "GIAI ĐOẠN 3: Post-Event (Duy trì & Dài hạn)",
      bullets: [
        "Tập trung truyền thông chuỗi dự án CSR, các chuyến công du quốc tế của Miss Legacy.",
        "Tổng kết hành trình, câu chuyện di sản và tác động xã hội.",
        "Khai thác độc quyền hình ảnh của Top thí sinh cho các chiến dịch quảng bá thương hiệu của Nhà tài trợ.",
      ],
    },
  ],
  publicationStatus: "internal_only",
};
