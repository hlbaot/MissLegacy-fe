import Image from "next/image";
import { Button, ImagePlaceholder } from "@/src/components/common";
import type { ContestantProfile } from "@/src/types/contestant.type";
import type { VotingStatus } from "@/src/types/voting.type";
import "@/src/css/common/contestantCard.css";

interface ContestantCardProps {
  contestant: ContestantProfile;
  votingStatus: VotingStatus;
  votingUiReady: boolean;
}

/**
 * Editorial contestant card supporting real profiles or labeled preview placeholders.
 */
export function ContestantCard({
  contestant,
  votingStatus,
  votingUiReady,
}: ContestantCardProps) {
  const canVote =
    !contestant.isPreviewPlaceholder &&
    votingStatus === "open" &&
    votingUiReady;

  return (
    <article className="ml-contestant-card">
      <div className="ml-contestant-card__media">
        {contestant.imageUrl ? (
          <Image
            src={contestant.imageUrl}
            alt={`${contestant.fullName} (${contestant.sbd})`}
            width={600}
            height={800}
            className="ml-contestant-card__img"
          />
        ) : (
          <ImagePlaceholder
            aspectRatio="3/4"
            label={`Ảnh ${contestant.sbd} (Minh họa Preview)`}
            tone="on-light"
          />
        )}
      </div>

      <div className="ml-contestant-card__body">
        <div className="ml-contestant-card__meta">
          <span className="ml-contestant-card__sbd">{contestant.sbd}</span>
          {contestant.isPreviewPlaceholder ? (
            <span className="ml-contestant-card__preview-tag">
              Minh họa Preview
            </span>
          ) : null}
        </div>

        <h3 className="ml-contestant-card__name">{contestant.fullName}</h3>
        <p className="ml-contestant-card__bio">{contestant.bio}</p>

        <div className="ml-contestant-card__actions">
          <Button
            variant="secondary"
            size="sm"
            tone="on-light"
            href={contestant.profileHref ?? undefined}
            disabled={!contestant.profileHref}
            title={
              contestant.profileHref
                ? undefined
                : "Hồ sơ thí sinh chưa được công bố"
            }
          >
            Xem hồ sơ
          </Button>

          <Button
            variant="primary"
            size="sm"
            tone="on-light"
            disabled={!canVote}
            title={
              canVote
                ? "Bình chọn cho thí sinh"
                : "Cổng bình chọn chưa mở"
            }
          >
            Bình chọn
          </Button>
        </div>
      </div>
    </article>
  );
}
