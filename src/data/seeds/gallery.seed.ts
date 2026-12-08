import type { GalleryData } from "@/src/types/media.type";

export const gallerySeed: GalleryData = {
  eyebrow: "Thư viện tư liệu",
  heading: "Hình ảnh & Video Hành trình",
  description:
    "Không gian lưu trữ tư liệu hình ảnh và video theo từng giai đoạn sự kiện, hoạt động đào tạo và vòng thi.",
  albums: [
    {
      id: "gal-press",
      categoryLabel: "Sự kiện công bố",
      title: "Họp báo công bố & Ký kết hợp tác",
      mediaType: "image",
      aspectRatio: "16/9",
      placeholderLabel:
        "Album ảnh Họp báo công bố – Tư liệu sẽ được cập nhật khi sự kiện diễn ra",
      statusLabel: "Sắp diễn ra",
      provenance: "planned",
    },
    {
      id: "gal-audition",
      categoryLabel: "Các vòng thi",
      title: "Sơ khảo Miền Bắc & Miền Nam",
      mediaType: "image",
      aspectRatio: "4/3",
      placeholderLabel:
        "Album ảnh Sơ khảo – Tư liệu sẽ được cập nhật khi vòng thi diễn ra",
      statusLabel: "Sắp diễn ra",
      provenance: "planned",
    },
    {
      id: "gal-academy",
      categoryLabel: "Hoạt động đào tạo",
      title: "Miss Legacy Academy & Cộng đồng",
      mediaType: "video",
      aspectRatio: "4/3",
      placeholderLabel:
        "Tư liệu video Đào tạo & Cộng đồng – Đang chờ ghi hình",
      statusLabel: "Đang chuẩn bị",
      provenance: "planned",
    },
  ],
};
