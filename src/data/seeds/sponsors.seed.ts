import type { SponsorsSectionData } from "@/src/types/sponsor.type";

export const sponsorsSeed: SponsorsSectionData = {
  eyebrow: "Đồng hành & Bảo trợ",
  heading: "Đối tác & Nhà tài trợ",
  description:
    "Phân nhóm đơn vị tổ chức, đối tác đồng hành và các hạng mục tài trợ theo quyền lợi thực tế được Ban Tổ Chức xác nhận.",
  pendingNotice:
    "Danh sách Nhà tài trợ và Đối tác theo từng hạng mục sẽ được cập nhật chính thức sau khi hoàn tất ký kết hợp tác.",
  groups: [
    {
      id: "group-organizer",
      groupTitle: "Đơn vị thực hiện & Truyền thông",
      groupDescription: "Đơn vị phụ trách tổ chức và điều phối truyền thông chương trình.",
      displayTier: "primary",
      items: [
        {
          id: "sp-qtm",
          name: "QTM",
          logoUrl: null,
          logoAlt: "Logo đơn vị QTM",
          role: "Đơn vị tổ chức & truyền thông",
          tier: null,
          order: 1,
          placement: "all",
          href: "mailto:info@qtmmedia.vn",
          status: "confirmed",
          provenance: "verified",
        },
      ],
    },
    {
      id: "group-sponsors",
      groupTitle: "Nhà tài trợ & Đối tác đồng hành",
      groupDescription: "Các vị trí tài trợ được phân cấp riêng theo thỏa thuận quyền lợi chính thức.",
      displayTier: "secondary",
      items: [],
    },
  ],
};
