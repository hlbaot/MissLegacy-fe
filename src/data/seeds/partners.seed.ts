import { assetsManifest } from "@/src/data/assets.manifest";
import type { PartnersSeedData } from "@/src/types/partner.type";

/**
 * Source: Proposal PDF Pages 31 (Quyền lợi tài trợ), 32 (Đơn vị bảo trợ Truyền thông), 33-34 (Về QTM).
 */
export const partnersSeed: PartnersSeedData = {
  mediaPatronsHeading: "Đơn vị bảo trợ Truyền thông",
  mediaPatrons: [
    {
      id: "patron-anm",
      name: "Tạp chí điện tử An ninh Mạng Việt Nam",
      subtitle: "Vietnam Cyber Security Magazine – Cơ quan ngôn luận chính thức của Hiệp hội An ninh mạng quốc gia",
      logo: assetsManifest.partners.anNinhMang.src,
      logoAlt: assetsManifest.partners.anNinhMang.alt,
      sourcePage: 32,
      publicationStatus: "confirmed_public",
    },
    {
      id: "patron-pnvn",
      name: "Báo Phụ nữ Việt Nam",
      subtitle: "Cơ quan Trung ương của Hội Liên hiệp Phụ nữ Việt Nam",
      logo: assetsManifest.partners.phuNuVietNam.src,
      logoAlt: assetsManifest.partners.phuNuVietNam.alt,
      sourcePage: 32,
      publicationStatus: "confirmed_public",
    },
  ],
  sponsorshipBenefitsHeading: "Quyền lợi tài trợ",
  sponsorshipBenefitsIntro:
    "Miss Legacy mang đến hệ sinh thái quyền lợi truyền thông - thương hiệu - trải nghiệm toàn diện, đồng hành cùng Nhà tài trợ xuyên suốt trước, trong và sau Chương trình, đảm bảo đáp ứng độ phủ - chiều sâu - giá trị bền vững.",
  sponsorshipBenefitsStatus: "proposal_pending_confirmation",
  sponsorshipBenefits: [
    {
      id: "benefit-01",
      title: "Hiện diện Thương hiệu",
      description:
        "Logo & hình ảnh thương hiệu xuất hiện xuyên suốt tại họp báo, các vòng thi, truyền hình thực tế và đêm chung kết.",
      sourcePage: 31,
    },
    {
      id: "benefit-02",
      title: "Độ phủ Truyền thông",
      description:
        "Truyền thông đa nền tảng trên truyền hình, báo chí chính thống và mạng xã hội.",
      sourcePage: 31,
    },
    {
      id: "benefit-03",
      title: "Tích hợp Nội dung",
      description:
        "Thương hiệu được tích hợp tự nhiên vào nội dung chương trình, thử thách và trải nghiệm của thí sinh.",
      sourcePage: 31,
    },
    {
      id: "benefit-04",
      title: "Tương tác Trực tiếp",
      description:
        "Trưng bày sản phẩm, trao giải, kết nối trực tiếp với thí sinh và cộng đồng sinh viên.",
      sourcePage: 31,
    },
    {
      id: "benefit-05",
      title: "Giá trị dài hạn",
      description:
        "Khai thác hình ảnh Top thí sinh cho truyền thông, CSR và hợp tác đại sứ sau cuộc thi.",
      sourcePage: 31,
    },
  ],
  qtmProfile: {
    name: "Công ty QTM",
    membership: "Thành viên Hiệp hội An ninh mạng Quốc gia (NCA)",
    paragraphs: [
      "Công ty QTM với sứ mệnh đồng hành cùng doanh nghiệp kiến tạo giá trị bền vững thông qua hệ sinh thái dịch vụ truyền thông – công nghệ – sự kiện. Với gần hai thập kỷ hoạt động, QTM không ngừng đổi mới, tiên phong trong tư duy sáng tạo và chuyên nghiệp hóa quy trình để mang đến cho khách hàng những giải pháp toàn diện và hiệu quả.",
      "Chúng tôi hoạt động đa lĩnh vực, bao gồm: Tổ chức sự kiện, Đào tạo, Thương mại, Tư vấn thương hiệu và văn hóa doanh nghiệp, Tài trợ, Bảng biển quảng cáo ngoài trời, Sản xuất ấn phẩm truyền thông, cùng các chương trình đào tạo doanh nghiệp được thiết kế theo nhu cầu thực tế. Mỗi dự án là một cam kết về chất lượng, một trải nghiệm được chăm chút bằng sự trách nhiệm và tinh thần tận tâm.",
      "Với đội ngũ nhân sự giàu kinh nghiệm và khát khao sáng tạo, QTM tự hào trở thành đối tác tin cậy của nhiều doanh nghiệp, tổ chức lớn trên hành trình nâng tầm thương hiệu và tạo dựng hiệu quả truyền thông vượt trội. Chúng tôi không chỉ cung cấp dịch vụ – chúng tôi mang đến giải pháp, cảm hứng và giá trị.",
    ],
    sourcePage: 34,
  },
};
