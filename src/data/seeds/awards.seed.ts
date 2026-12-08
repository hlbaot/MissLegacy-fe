import { assetsManifest } from "@/src/data/assets.manifest";
import type { AwardsData } from "@/src/types/award.type";

/**
 * Verbatim official titles and awards directly from Proposal PDF Pages 11-12.
 */
export const awardsSeed: AwardsData = {
  eyebrow: "Cơ cấu giải thưởng",
  heading: "Danh hiệu & Phần thưởng Chính thức",
  description:
    "Hệ thống Danh hiệu & Phần thưởng Chính thức cùng 08 Danh hiệu Đại sứ Chuyên đề theo tài liệu Proposal (Trang 11–12).",
  grandAward: {
    id: "award-grand",
    rank: "grand",
    title: "ĐẠI SỨ TINH HOA SẮC VIỆT",
    englishSubtitle: "LEGACY GRAND AMBASSADOR",
    crownValue: "300.000.000đ",
    cashValue: "300.000.000đ",
    benefits: [
      "Giấy chứng nhận",
      "Đại diện Việt Nam tham gia các hoạt động giao lưu quốc tế",
      "Trở thành Đại sứ thương hiệu Quốc gia",
    ],
    imageLabel: assetsManifest.awards.crownPrimary.alt,
    sourcePage: 11,
    provenance: "verified",
  },
  runnerUpAwards: [
    {
      id: "award-runner-1",
      rank: "first-runner-up",
      title: "Á QUÂN 1 ĐẠI SỨ TINH HOA SẮC VIỆT",
      englishSubtitle: "1 RUNNER UP",
      crownValue: "200.000.000đ",
      cashValue: "200.000.000đ",
      benefits: ["Giấy chứng nhận", "Trở thành Đại sứ thương hiệu"],
      sourcePage: 11,
      provenance: "verified",
    },
    {
      id: "award-runner-234",
      rank: "runner-up",
      title: "Á QUÂN 2-3-4 ĐẠI SỨ TINH HOA SẮC VIỆT",
      englishSubtitle: "2-3-4 RUNNER UP",
      crownValue: "100.000.000đ",
      cashValue: "100.000.000đ",
      benefits: ["Giấy chứng nhận", "Trở thành Đại sứ thương hiệu"],
      sourcePage: 11,
      provenance: "verified",
    },
  ],
  specialTitlesHeading: "Hệ thống Danh hiệu Đại sứ Chuyên đề",
  specialTitles: [
    {
      id: "sp-01",
      order: "01",
      title: "Người đẹp Di sản",
      provenance: "verified",
    },
    {
      id: "sp-02",
      order: "02",
      title: "Người đẹp Áo dài Việt Nam",
      provenance: "verified",
    },
    {
      id: "sp-03",
      order: "03",
      title: "Người đẹp Nghệ thuật & Tinh hoa Làng nghề",
      provenance: "verified",
    },
    {
      id: "sp-04",
      order: "04",
      title: "Người đẹp Du lịch Xanh & Sinh thái",
      provenance: "verified",
    },
    {
      id: "sp-05",
      order: "05",
      title: "Người đẹp Nhân ái & Hoạt động Cộng đồng",
      provenance: "verified",
    },
    {
      id: "sp-06",
      order: "06",
      title: "Người đẹp Trí tuệ & Ứng xử",
      provenance: "verified",
    },
    {
      id: "sp-07",
      order: "07",
      title: "Người đẹp Phong cách & Thời trang",
      provenance: "verified",
    },
    {
      id: "sp-08",
      order: "08",
      title: "Người đẹp Truyền thông & Văn hóa Số",
      provenance: "verified",
    },
  ],
  awardVisualLabel: assetsManifest.awards.specialTitlesVisual.alt,
};
