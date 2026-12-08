"use client";

import { useMemo, useState } from "react";
import { ContestantCard } from "@/src/components/common";
import type { ContestantProfile } from "@/src/types/contestant.type";
import type {
  CompetitionRoundFilter,
  ThiSinhPageData,
} from "@/src/types/pages.type";
import type { VotingStatus } from "@/src/types/voting.type";

interface ThiSinhDirectoryProps {
  pageData: ThiSinhPageData;
  contestants: ContestantProfile[];
  votingStatus: VotingStatus;
  votingUiReady: boolean;
}

/**
 * Client-side contestant search and round filter directory reusing ContestantCard.
 */
export function ThiSinhDirectory({
  pageData,
  contestants,
  votingStatus,
  votingUiReady,
}: ThiSinhDirectoryProps) {
  const [query, setQuery] = useState("");
  const [round, setRound] = useState<CompetitionRoundFilter>("all");

  const filteredContestants = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return contestants.filter((item) => {
      if (item.isPreviewPlaceholder) {
        return false;
      }

      if (round !== "all" && item.round && item.round !== round) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return (
        item.fullName.toLowerCase().includes(normalizedQuery) ||
        item.sbd.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [contestants, query, round]);

  return (
    <>
      <div className="ml-filter-bar" role="search" aria-label="Tìm kiếm thí sinh">
        <div className="ml-filter-bar__field">
          <label htmlFor="contestant-search" className="ml-filter-bar__label">
            Tìm theo tên hoặc số báo danh
          </label>
          <input
            id="contestant-search"
            type="search"
            className="ml-filter-bar__input"
            placeholder={pageData.searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="ml-filter-bar__field">
          <label htmlFor="contestant-round" className="ml-filter-bar__label">
            Lọc theo vòng thi
          </label>
          <select
            id="contestant-round"
            className="ml-filter-bar__select"
            value={round}
            onChange={(event) =>
              setRound(event.target.value as CompetitionRoundFilter)
            }
          >
            {pageData.roundOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredContestants.length > 0 ? (
        <div className="ml-directory-grid">
          {filteredContestants.map((contestant) => (
            <ContestantCard
              key={contestant.id}
              contestant={contestant}
              votingStatus={votingStatus}
              votingUiReady={votingUiReady}
            />
          ))}
        </div>
      ) : (
        <div className="ml-empty-panel" role="status">
          <h2 className="ml-empty-panel__title">{pageData.emptyStateTitle}</h2>
          <p className="ml-empty-panel__desc">
            {pageData.emptyStateDescription}
          </p>
        </div>
      )}
    </>
  );
}
