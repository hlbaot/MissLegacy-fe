import type { HomeSeedData } from "@/src/types/home.type";

export const homeSeed: HomeSeedData = {
  hero: {
    eyebrow: "MISS LEGACY",
    title: "Đại sứ Tinh hoa Sắc Việt",
    sloganVi: "Tinh Hoa Sắc Việt – Tỏa Sáng Toàn Cầu",
    sloganEn: "From Vietnamese Legacy to Global Identity",
    description:
      "Hành trình tìm kiếm và đào tạo những đại sứ mang bản sắc văn hóa Việt Nam vươn tầm quốc tế.",
    keyVisualLabel: "Key Visual Miss Legacy – Đại sứ Tinh hoa Sắc Việt (Placeholder)",
    ctas: [
      {
        id: "hero-explore",
        label: "Khám phá hành trình",
        href: "#gioi-thieu",
        variant: "primary",
        enabled: true,
        isAvailable: true,
      },
      {
        id: "hero-register",
        label: "Đăng ký dự thi",
        href: null,
        variant: "secondary",
        enabled: true,
        isAvailable: false,
        statusNote: "Chưa mở đăng ký chính thức",
      },
      {
        id: "hero-vote",
        label: "Bình chọn",
        href: null,
        variant: "tertiary",
        enabled: true,
        isAvailable: false,
        statusNote: "Chưa mở cổng bình chọn",
      },
    ],
    provenance: "verified",
  },
  introduction: {
    eyebrow: "Bối cảnh & Định vị",
    heading: "Hành trình tìm kiếm và đào tạo Đại sứ Tinh hoa Sắc Việt",
    lead: "Miss Legacy là hành trình tìm kiếm và đào tạo Đại sứ Tinh hoa Sắc Việt, gắn với văn hóa, truyền thông, thương mại thực chiến và lan tỏa bản sắc Việt Nam.",
    body: "Chương trình được định vị vượt lên khuôn khổ một cuộc thi sắc đẹp thông thường, hướng đến việc bồi dưỡng thế hệ đại sứ hội tụ tri thức, bản lĩnh, năng lực truyền thông và tư duy kết nối giá trị văn hóa với đời sống đương đại.",
    highlights: [
      "Gắn kết di sản văn hóa Việt Nam với truyền thông hiện đại",
      "Chú trọng đào tạo thực chiến và năng lực đại diện hình ảnh",
      "Lan tỏa bản sắc Việt Nam trong giao lưu văn hóa và thương mại",
    ],
    imageLabel: "Hình ảnh giới thiệu Miss Legacy & Văn hóa Việt (Placeholder)",
    provenance: "verified",
  },
  mission: {
    eyebrow: "Mục tiêu & Giá trị cốt lõi",
    heading: "Năm Trụ cột Chiến lược",
    description:
      "Định hướng phát triển xuyên suốt của Miss Legacy trong hành trình tôn vinh, đào tạo và lan tỏa giá trị Việt.",
    pillars: [
      {
        id: "pillar-1",
        order: "01",
        title: "Tôn vinh Tinh hoa Việt",
        description:
          "Đề cao vẻ đẹp trí tuệ, bản lĩnh, tâm hồn và những giá trị văn hóa truyền thống đặc sắc của người phụ nữ Việt Nam.",
        icon: "heritage",
        provenance: "verified",
      },
      {
        id: "pillar-2",
        order: "02",
        title: "Đào tạo Đại sứ Văn hóa",
        description:
          "Bồi dưỡng kiến thức di sản, kỹ năng truyền thông, bản lĩnh sân khấu và năng lực đại diện hình ảnh chuyên nghiệp.",
        icon: "academy",
        provenance: "verified",
      },
      {
        id: "pillar-3",
        order: "03",
        title: "Quảng bá Văn hóa Đương đại",
        description:
          "Kết nối giá trị truyền thống với ngôn ngữ sáng tạo đương đại thông qua các dự án văn hóa và truyền thông đa nền tảng.",
        icon: "contemporary",
        provenance: "verified",
      },
      {
        id: "pillar-4",
        order: "04",
        title: "Lan tỏa Quốc tế & Xúc tiến Thương mại",
        description:
          "Mở rộng giao lưu quốc tế, gắn kết câu chuyện văn hóa Việt Nam với hoạt động xúc tiến thương mại thực chiến.",
        icon: "global",
        provenance: "verified",
      },
      {
        id: "pillar-5",
        order: "05",
        title: "Kiến tạo Giá trị Bền vững",
        description:
          "Thúc đẩy các sáng kiến cộng đồng thiết thực, tạo dựng tác động tích cực và bền vững cho xã hội.",
        icon: "sustainability",
        provenance: "verified",
      },
    ],
  },
  ecosystem: {
    eyebrow: "Hệ sinh thái chương trình",
    heading: "Cấu trúc Hệ sinh thái Miss Legacy",
    description:
      "Hệ sinh thái gồm hai hợp phần chính song hành cùng các hoạt động đào tạo, truyền thông và kết nối cộng đồng.",
    mainComponentsTitle: "Hai hợp phần chính",
    mainComponents: [
      {
        id: "eco-miss-legacy",
        badge: "Hợp phần chính 01",
        title: "Miss Legacy",
        subtitle: "Đại sứ Tinh hoa Sắc Việt",
        description:
          "Cuộc thi và hành trình tìm kiếm, đào tạo những đại sứ mang bản sắc văn hóa Việt Nam, gắn với truyền thông và xúc tiến thương mại thực chiến.",
        provenance: "verified",
      },
      {
        id: "eco-awards",
        badge: "Hợp phần chính 02",
        title: "Legacy Women Awards",
        subtitle: "Giải thưởng Vinh danh",
        description:
          "Hợp phần vinh danh những người phụ nữ tiêu biểu có đóng góp nổi bật trong gìn giữ giá trị văn hóa, tri thức và lan tỏa cảm hứng cộng đồng.",
        provenance: "verified",
      },
    ],
    activitiesTitle: "Hoạt động đào tạo & đồng hành",
    activitiesNote:
      "Các hoạt động bổ trợ giúp nâng cao năng lực thực tiễn và lan tỏa giá trị của hai hợp phần chính.",
    activities: [
      {
        id: "act-academy",
        title: "Miss Legacy Academy",
        description:
          "Chương trình đào tạo chuyên sâu về văn hóa, kỹ năng truyền thông, ứng xử và năng lực đại sứ.",
        provenance: "verified",
      },
      {
        id: "act-reality-tv",
        title: "Truyền hình thực tế",
        description:
          "Chuỗi nội dung ghi lại hành trình trải nghiệm, thử thách văn hóa và quá trình trưởng thành của các đại sứ.",
        provenance: "verified",
      },
      {
        id: "act-community",
        title: "Hoạt động văn hóa và cộng đồng",
        description:
          "Các chương trình giao lưu văn hóa, thiện nguyện và kết nối giá trị di sản với công chúng.",
        provenance: "verified",
      },
    ],
  },
};
