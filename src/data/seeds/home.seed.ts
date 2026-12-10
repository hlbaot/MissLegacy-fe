import { assetsManifest } from "@/src/data/assets.manifest";
import type { HomeSeedData } from "@/src/types/home.type";
import type { ProgramTrailerConfig } from "@/src/types/trailer";

// Excerpts from the proposal's program positioning (p. 2) and objectives (pp. 3–4).
const missLegacyPurpose = "tìm kiếm đại sứ trẻ lan tỏa di sản ra thế giới";
const legacyWomenAwardsPurpose = "tôn vinh các giá trị nền tảng";
const missionSummary =
  "Tìm kiếm, vinh danh những người phụ nữ tiêu biểu đại diện cho vẻ đẹp trí tuệ, bản lĩnh, nhân ái và trách nhiệm.";

/**
 * Verbatim homepage seed data grounded directly in Proposal PDF Pages 1-6, 9-10.
 */
export const homeSeed: HomeSeedData = {
  hero: {
    eyebrow: "Miss Legacy",
    title: "Đại Sứ Tinh Hoa Sắc Việt",
    sloganVi: "“Tinh Hoa Sắc Việt - Tỏa Sáng Toàn Cầu”",
    sloganEn: "From Vietnamese Legacy to Global Identity",
    description:
      "Miss Legacy không dừng lại ở việc tìm kiếm một danh hiệu nhan sắc đơn thuần. Chúng tôi tìm kiếm một người phụ nữ có đủ trí tuệ, bản lĩnh và trái tim để trở thành Đại sứ Tinh hoa Sắc Việt – người mang bản sắc văn hóa Việt Nam đến với thế giới bằng ngôn ngữ của thời đại.",
    keyVisualLabel: assetsManifest.editorial.heroKeyVisual.alt,
    ctas: [
      {
        id: "hero-register",
        label: "Đăng ký ngay",
        href: "/dang-ky-du-thi",
        variant: "primary",
        enabled: true,
        isAvailable: true,
        statusNote: "Xem trước biểu mẫu đăng ký (chưa mở tuyển sinh chính thức)",
      },
      {
        id: "hero-vote",
        label: "Bình chọn",
        href: "/binh-chon",
        variant: "secondary",
        enabled: true,
        isAvailable: true,
        statusNote: "Cổng bình chọn hiện chưa mở chính thức",
      },
    ],
    provenance: "verified",
  },
  introduction: {
    eyebrow: "Bối cảnh & định vị chương trình",
    heading: "Từ “thực thể bảo tàng” thành “nguồn lực kinh tế sáng tạo”",
    lead: 'Chương trình tích hợp cấp quốc gia định vị thương hiệu địa phương từ di sản văn hóa, chuyển hóa kho tàng di sản Ninh Bình và tiểu vùng liên kết (Ninh Bình - Nam Định - Hà Nam) từ "thực thể bảo tàng" thành "nguồn lực kinh tế sáng tạo".',
    body: `Gồm hai hợp phần chính: Legacy Women Awards (${legacyWomenAwardsPurpose}) và Miss Legacy (${missLegacyPurpose}) — hình thành hệ sinh thái Văn hóa - Truyền thông - Thương mại thực chiến thúc đẩy công nghiệp văn hóa và kinh tế số Việt Nam.`,
    highlights: [
      "Thời gian tổ chức: 3 tháng",
      "Địa điểm: Tỉnh Ninh Bình (kết hợp các chuỗi hoạt động tại Nam Định và Hà Nam)",
      "Đơn vị thực hiện: Công ty Cổ phần Công nghệ Truyền thông QTM",
    ],
    imageLabel: assetsManifest.editorial.introLotus.alt,
    provenance: "verified",
  },
  mission: {
    summary: missionSummary,
    eyebrow: "Mục tiêu & 5 Trụ cột chiến lược",
    heading: "5 Trụ cột chiến lược",
    description:
      "Năm trụ cột chiến lược định hướng toàn bộ hành trình Đại sứ Tinh hoa Sắc Việt – Miss Legacy.",
    pillars: [
      {
        id: "pillar-1",
        order: "01",
        title: "Tôn vinh Tinh hoa Việt",
        description: `${missionSummary} Khơi dậy khát vọng cống hiến vì cộng đồng và bản sắc dân tộc.`,
        icon: "heritage",
        provenance: "verified",
      },
      {
        id: "pillar-2",
        order: "02",
        title: "Đào tạo Đại sứ Văn hóa",
        description:
          "Xây dựng nền tảng tri thức chuyên sâu thông qua mô hình Miss Legacy Academy, trang bị toàn diện kỹ năng Ngoại giao văn hóa, Lễ tân quốc tế, Truyền thông số và ứng dụng AI trong sáng tạo nội dung.",
        icon: "academy",
        provenance: "verified",
      },
      {
        id: "pillar-3",
        order: "03",
        title: "Quảng bá Văn hóa Đương đại",
        description:
          "Biến mỗi thí sinh thành một chủ thể kể chuyện (Storyteller) chuyên nghiệp về Áo dài, ẩm thực, làng nghề, nghệ thuật truyền thống và danh thắng quốc gia bằng ngôn ngữ số hiện đại.",
        icon: "contemporary",
        provenance: "verified",
      },
      {
        id: "pillar-4",
        order: "04",
        title: "Lan tỏa Quốc tế & Xúc tiến Thương mại",
        description:
          "Tận dụng các nền tảng số đa biên giới để đưa du lịch xanh, nông sản đặc sản vùng miền, các sản phẩm OCOP và thủ công mỹ nghệ tinh xảo tiếp cận trực tiếp với thị trường quốc tế.",
        icon: "global",
        provenance: "verified",
      },
      {
        id: "pillar-5",
        order: "05",
        title: "Kiến tạo Giá trị Bền vững",
        description:
          "Đảm bảo sau cuộc thi, Top thí sinh xuất sắc sẽ cam kết đồng hành lâu dài cùng các Bộ, ngành, địa phương tham gia các tuần lễ văn hóa, hoạt động đối ngoại, gây quỹ khuyến học và phát triển du lịch xanh.",
        icon: "sustainability",
        provenance: "verified",
      },
    ],
  },
  ecosystem: {
    eyebrow: "Hệ sinh thái Văn hóa - Truyền thông - Thương mại thực chiến",
    heading: "Cấu trúc chương trình Miss Legacy",
    description:
      "Chương trình gồm hai hợp phần chính song hành cùng hệ thống đào tạo độc quyền, truyền hình thực tế và hoạt động văn hóa cộng đồng.",
    mainComponentsTitle: "Hai hợp phần chính",
    mainComponents: [
      {
        id: "eco-miss-legacy",
        badge: "Hợp phần chính 01",
        title: "Miss Legacy",
        summary: missLegacyPurpose,
        subtitle: "Đại sứ Tinh hoa Sắc Việt",
        description:
          "Hành trình tìm kiếm đại sứ trẻ lan tỏa di sản ra thế giới – người phụ nữ có đủ trí tuệ, bản lĩnh và trái tim mang bản sắc văn hóa Việt Nam đến với thế giới bằng ngôn ngữ của thời đại.",
        provenance: "verified",
      },
      {
        id: "eco-awards",
        badge: "Hợp phần chính 02",
        title: "Legacy Women Awards",
        summary: legacyWomenAwardsPurpose,
        subtitle: "Vinh danh Phụ nữ Kiến tạo Di sản – Vì những giá trị làm nên di sản",
        description:
          "Giải thưởng tôn vinh những người phụ nữ tiêu biểu đã có những đóng góp, cống hiến bền bỉ cho quê hương và đất nước, được lồng ghép trang trọng ngay trong Đêm Chung kết (Tập 5).",
        provenance: "verified",
      },
    ],
    activitiesTitle: "Hoạt động đào tạo & đồng hành",
    activitiesNote:
      "Các hoạt động bổ trợ thuộc hệ sinh thái chương trình theo tài liệu Proposal.",
    activities: [
      {
        id: "act-academy",
        title: "Miss Legacy Academy",
        description:
          "Hệ thống Đào tạo độc quyền 1:1 và theo nhóm bởi các chuyên gia đầu ngành: Ngoại giao văn hóa, Storytelling & Làm chủ ống kính, Công nghệ số & AI, Biện luận & Diễn thuyết song ngữ Anh - Việt.",
        provenance: "verified",
      },
      {
        id: "act-reality-tv",
        title: "Truyền hình thực tế (5 tập)",
        description:
          "Phát sóng trực tiếp trên các nền tảng số ghi lại hành trình khám phá Ninh Bình, Nam Định, Hà Nam, Ngày hội Tinh hoa Việt và Đêm Chung kết.",
        provenance: "verified",
      },
      {
        id: "act-community",
        title: "Hoạt động văn hóa và cộng đồng",
        description:
          "Kết nối quốc tế qua các Tuần lễ Văn hóa Việt Nam, Đại sứ Truyền cảm hứng quảng bá du lịch – OCOP tỉnh Ninh Bình và vận hành Quỹ Nhân ái hỗ trợ tài năng trẻ hiếu học.",
        provenance: "verified",
      },
    ],
  },
};

/**
 * Program Trailer section config.
 * Add video file to public/videos/ and update videoSrc/posterSrc here when ready.
 */
export const programTrailerSeed: ProgramTrailerConfig = {
  eyebrow: "MISS LEGACY 2027",
  title: "Trailer chương trình",
  videoSrc: null,
  posterSrc: null,
  autoPlay: true,
  muted: true,
  loop: false,
};
