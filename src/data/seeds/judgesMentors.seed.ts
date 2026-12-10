import type { JudgesMentorsData } from "@/src/types/judgesMentors";

/**
 * Sample seed data for the homepage "Ban Giám khảo & Mentor" marquee section.
 * Keep this list separate from official proposal people seeds so it can be
 * replaced cleanly once the final confirmed roster is published.
 */
export const judgesMentorsSeed: JudgesMentorsData = {
  eyebrow: "HỘI ĐỒNG CHUYÊN MÔN",
  heading: "Ban Giám khảo & Mentor",
  backgroundSrc: "/images/ban_giam_khao/bg_bgk.png",
  members: [
    {
      id: "jm-01",
      name: "Nguyễn Thanh Hà",
      role: "Chủ tịch Hội đồng",
      imageSrc: "/images/ban_giam_khao/nguyen_thanh_ha.png",
    },
    {
      id: "jm-02",
      name: "Trần Quốc Minh",
      role: "Giám khảo",
      imageSrc: "/images/ban_giam_khao/tran_quoc_minh.png",
    },
    {
      id: "jm-03",
      name: "Lê Khánh Linh",
      role: "Giám khảo",
      imageSrc: "/images/ban_giam_khao/le_khanh_linh.png",
    },
    {
      id: "jm-04",
      name: "Phạm Hữu Đăng",
      role: "Mentor",
      imageSrc: "/images/ban_giam_khao/pham_huu_dang.png",
    },
    {
      id: "jm-05",
      name: "Vũ Ngọc Diệp",
      role: "Mentor",
      imageSrc: "/images/ban_giam_khao/vu_ngoc_diep.png",
    },
  ],
};
