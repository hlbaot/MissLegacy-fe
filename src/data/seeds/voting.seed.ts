import type {
  VotingSectionData,
  VotingSystemConfig,
} from "@/src/types/voting.type";

export const votingSeed: VotingSectionData = {
  eyebrow: "Bình chọn khán giả",
  heading: "Cổng Bình chọn Miễn phí",
  description:
    "Khán giả đồng hành cùng các thí sinh Miss Legacy thông qua hình thức bình chọn miễn phí theo quy định của Ban Tổ Chức.",
  status: "not_open",
  statusLabels: {
    not_open: "Chưa mở bình chọn",
    open: "Đang mở bình chọn",
    closed: "Đã kết thúc bình chọn",
  },
  freeVotingLabel: "Bình chọn miễn phí",
  noPublicRankingNote:
    "Chương trình không hiển thị bảng xếp hạng công khai nhằm đảm bảo tính công bằng và trải nghiệm đồng hành văn minh.",
  ctaLabel: "Cổng bình chọn chưa mở",
  ctaHref: null,
  isUiReady: false,
  metaItems: [
    {
      id: "vote-time",
      label: "Thời gian bình chọn",
      value: null,
      fallbackText: "Chưa công bố",
    },
    {
      id: "vote-limit",
      label: "Giới hạn lượt bình chọn",
      value: null,
      fallbackText: "Đang chờ BTC chốt quy chế",
    },
    {
      id: "vote-auth",
      label: "Phương thức xác thực",
      value: null,
      fallbackText: "Đang chờ BTC công bố",
    },
  ],
  provenance: "planned",
};

export const votingSystemSeed: VotingSystemConfig = {
  roundTitle: "Cổng Bình chọn Khán giả – Miss Legacy",
  status: "not_open",
  statusLabels: {
    not_open: "Chưa mở bình chọn",
    open: "Đang mở (UI Preview)",
    closed: "Đã kết thúc bình chọn",
  },
  isFreeVoting: true,
  showLeaderboard: false,
  showVoteCount: false,
  dailyVoteLimit: null,
  authMethod: null,
  votingWindowLabel: null,
  captchaPlaceholderLabel:
    "Vị trí tích hợp CAPTCHA xác minh người dùng (chưa kích hoạt).",
  previewDisclaimer:
    "Giao diện luồng bình chọn minh họa (UI Preview): Không thực hiện bình chọn thật, không chống bot giả và không lưu kết quả phía client.",
};
