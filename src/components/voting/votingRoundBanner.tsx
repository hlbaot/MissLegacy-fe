import type { VotingStatus, VotingSystemConfig } from "@/src/types/voting.type";

interface VotingRoundBannerProps {
  config: VotingSystemConfig;
  activeStatus: VotingStatus;
}

/**
 * Displays voting round status, free voting rule, no-leaderboard policy, and pending BTC configurations.
 */
export function VotingRoundBanner({
  config,
  activeStatus,
}: VotingRoundBannerProps) {
  return (
    <div className="ml-voting-banner">
      <div className="ml-voting-banner__top">
        <h2 className="ml-voting-banner__title">{config.roundTitle}</h2>
        <div className="ml-voting__badges">
          <span
            className={`ml-voting__status-badge ml-voting__status-badge--${activeStatus}`}
          >
            {config.statusLabels[activeStatus]}
          </span>
          {config.isFreeVoting ? (
            <span className="ml-voting__free-badge">Bình chọn miễn phí</span>
          ) : null}
        </div>
      </div>

      <div className="ml-voting-banner__meta">
        <div className="ml-voting-banner__meta-item">
          <strong>Thời gian đợt bình chọn</strong>
          <span>{config.votingWindowLabel ?? "Chưa công bố"}</span>
        </div>
        <div className="ml-voting-banner__meta-item">
          <strong>Giới hạn lượt hằng ngày</strong>
          <span>
            {config.dailyVoteLimit !== null
              ? `${config.dailyVoteLimit} lượt/ngày`
              : "Đang chờ BTC chốt quy chế"}
          </span>
        </div>
        <div className="ml-voting-banner__meta-item">
          <strong>Phương thức xác thực</strong>
          <span>{config.authMethod ?? "Chưa chốt phương thức xác thực"}</span>
        </div>
      </div>

      {!config.showLeaderboard ? (
        <p className="ml-voting__note">
          Quy chế công khai: Không hiển thị bảng xếp hạng công khai
          {config.showVoteCount ? "" : " và không hiển thị số lượt bình chọn"}.
        </p>
      ) : null}
    </div>
  );
}
