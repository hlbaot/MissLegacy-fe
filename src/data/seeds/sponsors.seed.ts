import { assetsManifest } from "@/src/data/assets.manifest";
import type { SponsorsSectionData } from "@/src/types/sponsor.type";

/**
 * Verified organizer (Page 6, 34, 35) and Media Patrons (Page 32) from Proposal PDF.
 */
export const sponsorsSeed: SponsorsSectionData = {
  eyebrow: "Đơn vị thực hiện & Nhà tài trợ",
  heading: "Đối tác & Nhà tài trợ",
  description:
    "Phân nhóm riêng biệt Đơn vị thực hiện và các hạng mục Nhà tài trợ theo thông tin được xác nhận.",
  pendingNotice:
    "Danh sách Nhà tài trợ theo từng hạng mục chưa được công bố chính thức.",
  groups: [
    {
      id: "group-organizer",
      groupTitle: "Đơn vị thực hiện",
      groupDescription:
        "Đơn vị tổ chức và điều phối chương trình Đại sứ Tinh hoa Sắc Việt – Miss Legacy.",
      displayTier: "primary",
      items: [
        {
          id: "sp-qtm",
          name: "Công ty Cổ phần Công nghệ Truyền thông QTM",
          logoUrl: assetsManifest.partners.qtm.src,
          logoAlt: assetsManifest.partners.qtm.alt,
          role: "Đơn vị thực hiện",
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
      groupTitle: "Nhà tài trợ",
      groupDescription:
        "Các hạng mục tài trợ được phân nhóm theo quyền lợi thực tế sau khi Ban Tổ Chức xác nhận.",
      displayTier: "secondary",
      items: [],
    },
  ],
};
