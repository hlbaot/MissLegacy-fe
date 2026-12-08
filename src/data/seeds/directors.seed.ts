import type { DirectorRecord } from "@/src/types/person.type";

/**
 * Source: Proposal PDF Page 20 (Tổng đạo diễn Hồng Ngân).
 */
export const directorsSeed: DirectorRecord[] = [
  {
    id: "dir-01",
    name: "Hồng Ngân",
    role: "Tổng đạo diễn",
    title: "Đạo diễn & Sản xuất",
    description:
      "Là đạo diễn, nhà sản xuất với hơn 20 năm kinh nghiệm trong lĩnh vực điện ảnh, truyền hình và chương trình thực tế; có nhiều năm làm việc tại Hoa Kỳ, cập nhật xu hướng sản xuất và nghệ thuật đương đại quốc tế.",
    image: null,
    imageAlt: "Tổng đạo diễn Hồng Ngân",
    sourcePage: 20,
    displayOrder: 1,
    publicationStatus: "proposal_pending_confirmation",
    careerHighlights: [
      "Tiên phong dàn dựng và đạo diễn các Game Show và Reality Show quốc tế tại Việt Nam.",
      "Đạo diễn, biên kịch và nhà sản xuất nhiều chương trình truyền hình, âm nhạc, thời trang và truyền hình thực tế.",
      "Hơn 10 năm sinh sống và làm việc tại Hoa Kỳ, nghiên cứu và cập nhật các xu hướng nghệ thuật, truyền thông hiện đại.",
      "Có hơn 10 năm cộng tác cùng HTV và các chuyên gia truyền hình trong và ngoài nước.",
    ],
    filmAndTvProjects: [
      "Sorry My Love; I'm A Superstar",
      "Beautiful Girl Reluctantly (La-Lola)",
      "The Female Bodyguard",
      "Dancing With The Stars (Series)",
      "A Jump-Up In The Air",
    ],
    gameAndRealityProjects: [
      "Golden Dragon",
      "Teamwork",
      "MC Audition",
      "Newscaster Vietnam",
      "Fake Idol",
    ],
  },
];
