import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { useLang } from "@/lib/language";
import { leadership } from "./content";
import { ChevronRight } from "@/components/home/icons";
import { LeaderMosaic } from "./art/LeaderArt";
import { LEADER_PHOTOS } from "./leaderPhotos";
import { ChevronLeft } from "./icons";

type Member = { id: string; name: string; role: string; alt: string; bio: string };

const ProfileCard = ({ member }: { member: Member }) => {
  const { lang } = useLang();
  const labels = leadership[lang];
  const [flipped, setFlipped] = useState(false);
  const photo = LEADER_PHOTOS[member.id];
  const bioId = `bio-${member.id}`;
  const face = "absolute inset-0 overflow-hidden rounded-2xl bg-white [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";
  const arrow = "absolute right-6 top-[29px] flex size-[50px] items-center justify-center rounded-full border border-hd-hairline bg-white/80 text-hd-chevron transition-colors group-hover:bg-white";

  return (
    <button
      type="button"
      data-probe={`leader-card-${member.id}`}
      aria-label={`${member.name} — ${member.role} — ${flipped ? labels.close : labels.open}`}
      aria-expanded={flipped}
      aria-controls={bioId}
      aria-describedby={flipped ? bioId : undefined}
      onClick={() => setFlipped(!flipped)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setFlipped(false);
        if (flipped && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
          event.preventDefault();
          const bio = event.currentTarget.querySelector<HTMLElement>("[data-bio]");
          if (bio) bio.scrollTop += event.key === "ArrowDown" ? 72 : -72;
        }
      }}
      className="group relative block aspect-[345/400] w-full rounded-2xl text-left [perspective:1200px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:aspect-[389.333/460]"
    >
      <span
        className="absolute inset-0 transition-transform duration-500 ease-in-out [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        <span aria-hidden={flipped} className={face}>
          <LeaderMosaic className="pointer-events-none absolute inset-0 h-full w-full select-none" />
          {photo && (
            <img
              src={photo.src}
              alt={member.alt}
              loading="lazy"
              className="pointer-events-none absolute max-w-none select-none object-cover"
              style={{ left: photo.card.left, top: photo.card.top, width: photo.card.width, aspectRatio: photo.card.aspect }}
            />
          )}
          <span className="absolute inset-0 rounded-2xl border border-hd-card-line" />
          <span className="absolute left-6 right-[82px] top-[30px]">
            <span className="block text-[20px] font-bold leading-tight text-black">{member.name}</span>
            <span className="mt-4 block text-[14px] leading-tight text-hd-eyebrow-ink">{member.role}</span>
          </span>
          <span className={arrow}><ChevronRight /></span>
        </span>
        <span
          aria-hidden={!flipped}
          className={`${face} flex flex-col border border-hd-card-line px-6 pb-6 pt-[30px] [transform:rotateY(180deg)]`}
        >
          <span className="shrink-0 pr-14 text-[20px] font-bold leading-tight text-black">{member.name}</span>
          <span className="mt-3 shrink-0 pr-14 text-[14px] leading-tight text-hd-eyebrow-ink">{member.role}</span>
          <span className={arrow}><ChevronLeft /></span>
          <span
            id={bioId}
            key={String(flipped)}
            data-bio=""
            className="mt-5 min-h-0 overflow-y-auto border-t border-hd-hairline pt-4 text-[14px] leading-[1.65] text-hd-eyebrow-ink"
          >
            {member.bio}
          </span>
        </span>
      </span>
    </button>
  );
};

const LeadershipSection = () => {
  const { lang } = useLang();
  const t = leadership[lang];
  return (
    <div data-nav-theme="light" data-probe="s-leadership" className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-[clamp(48px,8.3333vw,120px)] lg:pb-[101px] lg:pt-[101px]">
        {[
          { id: "leadership", label: t.eyebrow, people: t.leaders },
          { id: "advisors", label: t.advisorLabel, people: t.advisors },
        ].map((group) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={group.id + "-title"}
            className="scroll-mt-24 [&+section]:mt-16 lg:[&+section]:mt-24"
          >
            <ScrollReveal>
              <h2
                id={group.id + "-title"}
                data-probe={group.id + "-eyebrow"}
                className="font-mono text-[14px] leading-none text-hd-eyebrow-ink"
              >
                {group.label}
              </h2>

              {group.id === "leadership" && (
                <p
                  data-probe="leadership-heading"
                  className="mt-[23px] text-[32px] font-bold leading-[1.0925926] text-black sm:text-[44px] lg:text-[clamp(38px,3.75vw,54px)]"
                >
                  {t.heading.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              )}
            </ScrollReveal>

            {/* One 345x400 card per row on mobile; the export's three-up grid from `lg`. */}
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-[76px] lg:grid-cols-3">
              {group.people.map((member, i) => (
                <li key={member.id}>
                  <ScrollReveal delay={i * 0.08}>
                    <ProfileCard member={member} />
                  </ScrollReveal>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};

export default LeadershipSection;
