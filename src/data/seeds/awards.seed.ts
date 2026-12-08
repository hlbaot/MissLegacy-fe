import type { AwardsData } from "@/src/types/award.type";

export const awardsSeed: AwardsData = {
  eyebrow: "Cơ cấu giải thưởng",
  heading: "Danh hiệu & Phần thưởng Chính thức",
  description:
    "Hệ thống danh hiệu tôn vinh vẻ đẹp trí tuệ, bản lĩnh văn hóa và giá trị đại diện của các thí sinh xuất sắc.",
  grandAward: {
    id: "award-grand",
    rank: "grand",
    title: "Đại sứ Tinh hoa Sắc Việt",
    crownValue: "300.000.000 đồng",
    cashValue: "300.000.000 đồng",
    benefits: [
      "Giấy chứng nhận",
      "Đại diện Việt Nam tham gia hoạt động giao lưu quốc tế",
      "Đại sứ thương hiệu Quốc gia",
    ],
    imageLabel: "Vương miện Đại sứ Tinh hoa Sắc Việt (Placeholder)",
    provenance: "verified",
  },
  runnerUpAwards: [
    {
      id: "award-runner-1",
      rank: "first-runner-up",
      title: "Á quân 1",
      crownValue: "200.000.000 đồng",
      cashValue: "200.000.000 đồng",
      benefits: ["Giấy chứng nhận", "Đại sứ thương hiệu"],
      provenance: "verified",
    },
    {
      id: "award-runner-234",
      rank: "runner-up",
      title: "Á quân 2, 3 và 4",
      crownValue: "100.000.000 đồng",
      cashValue: "100.000.000 đồng",
      benefits: ["Giấy chứng nhận", "Đại sứ thương hiệu"],
      provenance: "verified",
    },
  ],
  specialTitlesHeading: "Tám danh hiệu chuyên đề",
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
  awardVisualLabel: "Hình ảnh Vương miện & Bộ giải thưởng Miss Legacy (Placeholder)",
};
