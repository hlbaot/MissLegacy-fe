import Image from "next/image";
import Link from "next/link";
import type { PersonRecord } from "@/src/types/person.type";
import "@/src/css/home/judgesMentorsStrip.css";

interface JudgesMentorsStripProps {
  members: PersonRecord[];
}

function PortraitPlaceholder({ name }: { name: string }) {
  return (
    <div
      className="ml-jms__silhouette"
      role="img"
      aria-label={`${name} – Chân dung đang cập nhật`}
    >
      <svg
        viewBox="0 0 120 150"
        fill="none"
        className="ml-jms__silhouette-svg"
        aria-hidden="true"
      >
        <circle cx="60" cy="44" r="22" fill="currentColor" opacity="0.28" />
        <path
          d="M22 142C22 108 38 86 60 86C82 86 98 108 98 142"
          fill="currentColor"
          opacity="0.24"
        />
      </svg>
    </div>
  );
}

/**
 * Horizontal scrolling showcase of Judges & Mentors placed below Timeline on the homepage.
 * Supports cutout transparent portraits with smooth CSS marquee + horizontal scroll.
 */
export function JudgesMentorsStrip({ members }: JudgesMentorsStripProps) {
  const trackItems = [...members, ...members];

  return (
    <section
      id="hoi-dong-chuyen-mon"
      aria-labelledby="jms-heading"
      className="ml-jms"
    >
      <div className="ml-jms__container">
        <header className="ml-jms__header">
          <div className="ml-jms__eyebrow-row">
            <span className="ml-jms__eyebrow-line" aria-hidden="true" />
            <p className="ml-jms__eyebrow">HỘI ĐỒNG CHUYÊN MÔN</p>
            <span className="ml-jms__eyebrow-line" aria-hidden="true" />
          </div>
          <h2 id="jms-heading" className="ml-jms__heading">
            Ban Giám khảo &amp; Mentor
          </h2>
        </header>

        <div className="ml-jms__viewport">
          <div className="ml-jms__track">
            {trackItems.map((member, index) => {
              const isDuplicate = index >= members.length;

              return (
                <article
                  key={`${member.id}-${index}`}
                  className="ml-jms__card"
                  aria-hidden={isDuplicate ? true : undefined}
                >
                  <div className="ml-jms__portrait-wrap">
                    <div className="ml-jms__halo" aria-hidden="true" />
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={isDuplicate ? "" : member.imageAlt}
                        width={260}
                        height={320}
                        className="ml-jms__portrait"
                      />
                    ) : (
                      <PortraitPlaceholder name={member.name} />
                    )}
                  </div>

                  <h3 className="ml-jms__name">{member.name}</h3>
                  <p className="ml-jms__role">{member.role}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="ml-jms__footer">
          <Link href="/cuoc-thi" className="ml-jms__more-link">
            <span>Xem toàn bộ Hội đồng Chuyên môn</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
