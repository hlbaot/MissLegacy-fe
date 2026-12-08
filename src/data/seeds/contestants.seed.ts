import type { FeaturedContestantsData } from "@/src/types/contestant.type";

/**
 * Official contestants list is empty until BTC announces the confirmed roster.
 * No fake names, AI images, fake SBD, or vote counts are generated.
 */
export const contestantsSeed: FeaturedContestantsData = {
  eyebrow: "Gương mặt dự thi",
  heading: "Thí sinh Miss Legacy",
  description:
    "Danh sách và hồ sơ thí sinh chính thức chưa được Ban Tổ Chức công bố.",
  isPreviewMode: false,
  previewNotice:
    "Danh sách thí sinh chính thức sẽ được cập nhật khi Ban Tổ Chức công bố kết quả tuyển sinh.",
  contestants: [],
};
