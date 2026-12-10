import { contactSeed } from "@/src/data/seeds/contact.seed";
import type { LayoutSeedData } from "@/src/types/layout.type";

export const layoutSeed: LayoutSeedData = {
  announcement: {
    enabled: true,
    prefix: "THÔNG BÁO CHÍNH THỨC TỪ BAN TỔ CHỨC:",
    message:
      "Miss Legacy 2027 – Hành trình tìm kiếm Đại sứ Tinh hoa Sắc Việt chính thức khởi động!",
    ctaLabel: "Xem chi tiết",
    ctaHref: "/cuoc-thi",
    provenance: "verified",
  },
  header: {
    logo: {
      src: "/logo_gold.png",
      alt: "Miss Legacy – Đại sứ Tinh hoa Sắc Việt",
      width: 468,
      height: 936,
      tagline: "Đại sứ Tinh hoa Sắc Việt",
    },
    navigation: [
      {
        id: "home",
        label: "Trang chủ",
        href: "/",
        isAvailable: true,
      },
      {
        id: "about",
        label: "Về Miss Legacy",
        href: "/gioi-thieu",
        isAvailable: true,
      },
      {
        id: "competition",
        label: "Cuộc thi",
        href: "/cuoc-thi",
        isAvailable: true,
        children: [
          {
            id: "competition-overview",
            label: "Thông tin Cuộc thi",
            href: "/cuoc-thi",
            isAvailable: true,
          },
          {
            id: "journey",
            label: "Hành trình Miss Legacy",
            href: "/hanh-trinh",
            isAvailable: true,
          },
          {
            id: "contestants",
            label: "Thí sinh",
            href: "/thi-sinh",
            isAvailable: true,
          },
        ],
      },
      {
        id: "news",
        label: "Tin tức",
        href: "/tin-tuc",
        isAvailable: true,
      },
      {
        id: "partners",
        label: "Đối tác & Nhà tài trợ",
        href: "/doi-tac",
        isAvailable: true,
      },
      {
        id: "contact",
        label: "Liên hệ",
        href: "/lien-he",
        isAvailable: true,
      },
    ],
    loginAction: {
      id: "login",
      label: "Đăng nhập",
      href: "/dang-nhap",
      enabled: true,
      isAvailable: true,
    },
    primaryCta: {
      id: "register",
      label: "Cổng thông tin sắp mở",
      href: null,
      enabled: false,
      isAvailable: false,
      statusNote: "Chờ xác nhận từ Ban Tổ Chức",
    },
  },
  footer: {
    brandMessage:
      "Đại sứ Tinh hoa Sắc Việt – Miss Legacy tôn vinh vẻ đẹp trí tuệ, bản lĩnh và giá trị di sản văn hóa Việt Nam.",
    websiteLinksTitle: "Danh mục website",
    websiteLinks: [
      {
        id: "footer-home",
        label: "Trang chủ",
        href: "/",
        isAvailable: true,
      },
      {
        id: "footer-about",
        label: "Về Miss Legacy",
        href: "/gioi-thieu",
        isAvailable: true,
      },
      {
        id: "footer-competition",
        label: "Cuộc thi",
        href: "/cuoc-thi",
        isAvailable: true,
      },
      {
        id: "footer-journey",
        label: "Hành trình Miss Legacy",
        href: "/hanh-trinh",
        isAvailable: true,
      },
      {
        id: "footer-contestants",
        label: "Thí sinh",
        href: "/thi-sinh",
        isAvailable: true,
      },
      {
        id: "footer-news",
        label: "Tin tức",
        href: "/tin-tuc",
        isAvailable: true,
      },
      {
        id: "footer-partners",
        label: "Đối tác & Nhà tài trợ",
        href: "/doi-tac",
        isAvailable: true,
      },
      {
        id: "footer-contact",
        label: "Liên hệ",
        href: "/lien-he",
        isAvailable: true,
      },
    ],
    contestInfoTitle: "Thông tin cuộc thi",
    contestInfoItems: [
      {
        id: "info-season",
        label: "Tên chương trình",
        value: "Đại sứ Tinh hoa Sắc Việt – Miss Legacy",
        provenance: "verified",
      },
      {
        id: "info-registration",
        label: "Cổng đăng ký",
        value: "Chưa công bố thời gian mở chính thức",
        provenance: "placeholder",
      },
      {
        id: "info-timeline",
        label: "Lịch trình các vòng thi",
        value: "Đang cập nhật theo thông báo từ BTC",
        provenance: "placeholder",
      },
    ],
    contactTitle: "Liên hệ",
    contact: {
      organization: contactSeed.organization,
      address: contactSeed.address,
      hotlineDisplay: contactSeed.hotlineDisplay,
      hotlineHref: contactSeed.hotlineHref,
      email: contactSeed.email,
      emailHref: contactSeed.emailHref,
    },
    copyrightText: "© Miss Legacy – Đại sứ Tinh hoa Sắc Việt.",
  },
};
