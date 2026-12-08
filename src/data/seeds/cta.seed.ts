export interface CtaActionItem {
  id: string;
  label: string;
  href: string;
  variant: "primary" | "secondary";
  isReady: boolean;
}

export interface CallToActionData {
  eyebrow: string;
  heading: string;
  description: string;
  actions: CtaActionItem[];
}

export const ctaSeed: CallToActionData = {
  eyebrow: "Miss Legacy – Đại sứ Tinh hoa Sắc Việt",
  heading: "Cùng lan tỏa Tinh hoa Sắc Việt ra thế giới",
  description:
    "Theo dõi thông tin chính thức của chương trình hoặc kết nối đồng hành cùng Ban Tổ Chức trong hành trình kiến tạo giá trị văn hóa Việt.",
  actions: [
    {
      id: "cta-explore",
      label: "Khám phá chương trình",
      href: "#gioi-thieu",
      variant: "primary",
      isReady: true,
    },
    {
      id: "cta-register",
      label: "Đăng ký dự thi",
      href: "#",
      variant: "secondary",
      isReady: false,
    },
    {
      id: "cta-vote",
      label: "Bình chọn",
      href: "#",
      variant: "secondary",
      isReady: false,
    },
    {
      id: "cta-partner",
      label: "Đồng hành cùng Miss Legacy",
      href: "mailto:info@qtmmedia.vn",
      variant: "secondary",
      isReady: true,
    },
  ],
};
