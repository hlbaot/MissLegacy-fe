import Image from "next/image";
import type { MissionPillarItem } from "@/src/types/home.type";
import "@/src/css/gioiThieu.css";

interface StrategicPillarsProps {
  pillars: MissionPillarItem[];
}

function PillarItem({ pillar }: { pillar: MissionPillarItem }) {
  return (
    <article className="ml-sp__item">
      <span className="ml-sp__order">{pillar.order}</span>
      <div className="ml-sp__divider" aria-hidden="true" />
      <h3 className="ml-sp__item-title">{pillar.title}</h3>
      <p className="ml-sp__item-desc">{pillar.description}</p>
    </article>
  );
}

/**
 * Luxury Heritage Editorial section for "Mục tiêu & 5 Trụ cột chiến lược"
 * on /gioi-thieu, inspired by Proposal PDF Slides 03–04.
 */
export function StrategicPillars({ pillars }: StrategicPillarsProps) {
  const leftPillars = pillars.slice(0, 3);
  const rightPillars = pillars.slice(3, 5);

  return (
    <section
      id="muc-tieu-tru-cot"
      aria-labelledby="strategic-pillars-heading"
      className="ml-sp"
    >
      <div className="ml-sp__container">
        <header className="ml-sp__header">
          <p className="ml-sp__eyebrow">MỤC TIÊU &amp;</p>
          <h2 id="strategic-pillars-heading" className="ml-sp__heading">
            5 Trụ cột chiến lược
          </h2>
        </header>

        <div className="ml-sp__layout">
          <div className="ml-sp__col ml-sp__col--left">
            {leftPillars.map((pillar) => (
              <PillarItem key={pillar.id} pillar={pillar} />
            ))}
          </div>

          <div className="ml-sp__center">
            <div className="ml-sp__portrait-frame" aria-hidden="true" />
            <div className="ml-sp__figure-wrap">
              <Image
                src="/images/trucot_chienluoc.png"
                alt="Người phụ nữ trong trang phục truyền thống Việt Nam – Đại sứ Tinh hoa Sắc Việt"
                width={1238}
                height={1271}
                className="ml-sp__figure"
                priority={false}
              />
            </div>
          </div>

          <div className="ml-sp__col ml-sp__col--right">
            {rightPillars.map((pillar) => (
              <PillarItem key={pillar.id} pillar={pillar} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
