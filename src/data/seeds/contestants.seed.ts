import type { FeaturedContestantsData } from "@/src/types/contestant.type";

export const contestantsSeed: FeaturedContestantsData = {
  eyebrow: "Gương mặt dự thi",
  heading: "Thí sinh Tiêu biểu",
  description:
    "Hồ sơ thí sinh chính thức sẽ được Ban Tổ Chức cập nhật sau khi hoàn tất các vòng sơ khảo.",
  isPreviewMode: false,
  previewNotice:
    "Chế độ xem trước (Preview): Dữ liệu SBD 001–003 dưới đây là thẻ minh họa cấu trúc hiển thị, chưa phải danh sách thí sinh chính thức.",
  contestants: [
    {
      id: "preview-001",
      sbd: "SBD 001",
      fullName: "Thí sinh minh họa 01",
      bio: "Thông tin giới thiệu thí sinh sẽ được cập nhật khi Ban Tổ Chức công bố danh sách chính thức.",
      imageUrl: null,
      profileHref: null,
      isPreviewPlaceholder: true,
      provenance: "placeholder",
    },
    {
      id: "preview-002",
      sbd: "SBD 002",
      fullName: "Thí sinh minh họa 02",
      bio: "Thông tin giới thiệu thí sinh sẽ được cập nhật khi Ban Tổ Chức công bố danh sách chính thức.",
      imageUrl: null,
      profileHref: null,
      isPreviewPlaceholder: true,
      provenance: "placeholder",
    },
    {
      id: "preview-003",
      sbd: "SBD 003",
      fullName: "Thí sinh minh họa 03",
      bio: "Thông tin giới thiệu thí sinh sẽ được cập nhật khi Ban Tổ Chức công bố danh sách chính thức.",
      imageUrl: null,
      profileHref: null,
      isPreviewPlaceholder: true,
      provenance: "placeholder",
    },
  ],
};
