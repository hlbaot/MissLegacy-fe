import type { EcosystemDetailData } from "@/src/types/program.type";

/**
 * Source: Proposal PDF Pages 5 (Legacy Women Awards), 9 (Hành trình đào tạo), 10 (Miss Legacy Academy).
 */
export const ecosystemSeed: EcosystemDetailData = {
  legacyWomenAwards: {
    title: "VINH DANH PHỤ NỮ KIẾN TẠO DI SẢN",
    englishName: "Legacy Women Awards",
    slogan: "VÌ NHỮNG GIÁ TRỊ LÀM NÊN DI SẢN",
    intro:
      "Legacy Women Awards là giải thưởng tôn vinh những người phụ nữ tiêu biểu đã có những đóng góp, cống hiến bền bỉ cho quê hương và đất nước thuộc các nhóm đối tượng:",
    targetGroups: [
      "Các nữ nghệ nhân, nữ doanh nhân đi đầu trong công cuộc bảo tồn, khôi phục làng nghề truyền thống, gìn giữ bản sắc quê hương.",
      "Những phụ nữ tiên phong phát triển sản phẩm OCOP, xây dựng chuỗi cung ứng nông sản bền vững, tạo sinh kế lâu dài cho người dân bản địa.",
      "Các nhà hoạt động xã hội, giáo dục, khoa học đổi mới sáng tạo, truyền cảm hứng mạnh mẽ về ý chí vươn lên và trách nhiệm cộng đồng.",
    ],
    ceremonyNote:
      "Lễ vinh danh sẽ được lồng ghép trang trọng ngay trong Đêm Chung kết (Tập 5) của chương trình, tạo thành nhịp cầu kết nối di sản tiếp nối giữa các thế hệ.",
    sourcePage: 5,
  },
  trainingIntro: [
    "Các thí sinh được đào tạo bởi những chuyên gia hàng đầu từ trong nước đến quốc tế, đồng hành cùng thí sinh suốt thời gian diễn ra cuộc thi.",
    "Chương trình có khóa học đào tạo 1:1 chuyên sâu, đặc biệt dành riêng cho thí sinh, nhà đầu tư có nhu cầu.",
  ],
  trainingSteps: [
    {
      step: 1,
      description:
        "Thí sinh tiềm năng sẽ được nhận ngay cẩm nang độc quyền của BTC, được tham gia đào tạo trực tuyến, đồng thời cần sẵn sàng kêu gọi ủng hộ từ gia đình, nhà trường, mạng xã hội, nhà tài trợ,...",
      sourcePage: 9,
    },
    {
      step: 2,
      description:
        "Được tham gia khóa đào tạo về làm đẹp, định hình phong cách thời trang, tự chụp ảnh, quay phim bằng điện thoại cá nhân.",
      sourcePage: 9,
    },
    {
      step: 3,
      description:
        "Được tham gia khóa đào tạo xây dựng thương hiệu cá nhân, truyền thông đại chúng, kỹ năng bán hàng, xử lý khủng hoảng, thu hút lượt xem...",
      sourcePage: 9,
    },
  ],
  academyHeading: "Hệ thống Đào tạo độc quyền",
  academyTitle: "Miss Legacy Academy",
  academyIntro:
    "Các thí sinh lọt vào vòng trong sẽ được tham gia khóa học đào tạo đặc biệt 1:1 và theo nhóm bởi các chuyên gia đầu ngành:",
  academyModules: [
    {
      step: 1,
      title: "Ngoại giao văn hóa",
      description:
        "Nghi thức ngoại giao, ứng xử trước truyền thông trong nước và quốc tế.",
      sourcePage: 10,
    },
    {
      step: 2,
      title: "Kỹ năng kể chuyện (Storytelling) & Làm chủ ống kính",
      description: "Đào tạo sản xuất hình ảnh, làm phim, podcast chất lượng cao.",
      sourcePage: 10,
    },
    {
      step: 3,
      title: "Công nghệ số & AI",
      description:
        "Ứng dụng trí tuệ nhân tạo trong tối ưu hóa nội dung truyền thông, tiếp cận tệp khán giả toàn cầu.",
      sourcePage: 10,
    },
    {
      step: 4,
      title: "Biện luận & Diễn thuyết (Public Speaking & Debate)",
      description: "Nâng cao tư duy phản biện bằng song ngữ Anh - Việt.",
      sourcePage: 10,
    },
  ],
};
