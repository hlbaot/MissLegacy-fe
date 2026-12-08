import type { CompetitionSeedData } from "@/src/types/competition.type";

/**
 * Source: Proposal PDF Pages 6 (Phương pháp tuyển chọn) and 7 (Tiêu chí tuyển chọn & Đối tượng ưu tiên).
 */
export const competitionSeed: CompetitionSeedData = {
  sourcePage: 7,
  publicationStatus: "proposal_pending_confirmation",
  criteriaHeading: "TIÊU CHÍ TUYỂN CHỌN",
  criteria: [
    {
      id: "crit-beauty",
      weightPercent: 20,
      label: "Nhan sắc & Hình thể",
      description:
        "Sự duyên dáng, phong thái tự tin mang đậm bản sắc Việt Nam.",
    },
    {
      id: "crit-ethics",
      weightPercent: 20,
      label: "Phẩm chất, đạo đức và trách nhiệm xã hội",
      description: "Phẩm chất, đạo đức và trách nhiệm xã hội.",
    },
    {
      id: "crit-culture",
      weightPercent: 20,
      label: "Tri thức & Văn hóa",
      description:
        "Hiểu biết sâu sắc về lịch sử, di sản, địa lý và kinh tế vùng miền.",
    },
    {
      id: "crit-languages",
      weightPercent: 10,
      label: "Ngoại ngữ (Tiếng Anh, Tiếng Hàn, Tiếng Trung, Tiếng Nhật)",
      description: "Năng lực làm việc quốc tế, thuyết trình, tranh biện lưu loát.",
    },
    {
      id: "crit-digital",
      weightPercent: 15,
      label: "Sáng tạo nội dung, kể chuyện số và AI",
      description: "Làm chủ không gian mạng và nội dung số.",
    },
    {
      id: "crit-community",
      weightPercent: 15,
      label: "Dự án cộng đồng và tác động đối với di sản",
      description: "Dự án cộng đồng và tác động đối với di sản.",
    },
  ],
  eligibilityTarget:
    "Nữ công dân Việt Nam; sinh sống, học tập trong nước; Du học sinh; Sinh viên Quốc tế tại Việt Nam...",
  eligibilityAge: "18-25 tuổi",
  eligibilityRequirements: "Phẩm chất đạo đức, ngoại hình, học vấn...",
  priorityHeading: "ĐỐI TƯỢNG ƯU TIÊN",
  priorityCriteria: [
    "Có năng khiếu khác (Ví dụ: Đàn, hát, múa, diễn xuất,...).",
    "Có khả năng thuyết trình trước đám đông (Đã từng tham gia các cuộc thi sắc đẹp, tài năng là một lợi thế).",
    "Đã và đang tích cực tham gia các hoạt động xã hội, hoạt động cộng đồng.",
    "Có sức ảnh hưởng tốt trong trường và trên các nền tảng mạng xã hội online.",
  ],
  recruitmentMethod:
    "Hợp tác với Hiệp hội các trường Đại học, Cao đẳng tại Việt Nam để mở rộng mạng lưới tuyển chọn và tiếp cận nguồn ứng viên tiềm năng.",
};
