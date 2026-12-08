"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PointerFillLink } from "./pointer-fill-link";
import { HeroRollCallPreview } from "./hero-roll-call-preview";

const WORKFLOW_STEPS = [
  {
    number: "01",
    shortLabel: "Batches",
    title: "Organize every batch and timing once",
    detail:
      "Store batch names, weekly class days, timings, and standard monthly fees once so your entire teaching week stays clear from one screen.",
  },
  {
    number: "02",
    shortLabel: "Roll call",
    title: "Mark daily attendance in two taps",
    detail:
      "Every student starts marked present. Tap only the students who are absent or late, add a short note if needed, and save the session.",
  },
  {
    number: "03",
    shortLabel: "Fee ledger",
    title: "Calculate monthly balances automatically",
    detail:
      "On the 1st of each month, student dues combine every batch they attend with any custom sibling fee or discount, separating paid, partial, and overdue accounts.",
  },
  {
    number: "04",
    shortLabel: "Parent updates",
    title: "Send WhatsApp reminders and receipts directly",
    detail:
      "Open a pre-written WhatsApp message with the student name, billing month, and exact pending balance, or issue a numbered digital receipt right away.",
  },
];

const REGISTER_COMPARISON = [
  {
    task: "Daily attendance",
    paper: "Calling out every name from a notebook",
    scribadoo: "Tap only absent or late students and save",
  },
  {
    task: "Monthly fee totals",
    paper: "Calculating batch fees and sibling discounts by hand",
    scribadoo: "Computed automatically on the 1st for every student",
  },
  {
    task: "Partial payments",
    paper: "Flipping back through pages to check old balances",
    scribadoo: "Live ledger separating paid, partial, and overdue dues",
  },
  {
    task: "Parent follow-ups",
    paper: "Saving phone numbers and writing texts one by one",
    scribadoo: "One tap opens WhatsApp with the exact amount due",
  },
  {
    task: "Payment receipts",
    paper: "Handwritten paper slips that easily get misplaced",
    scribadoo: "Numbered digital receipt ready to share anytime",
  },
];

export function LandingMotionSections({
  isAuthenticated = false,
}: {
  isAuthenticated?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stepNumRef = useRef<HTMLSpanElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [selectedRow, setSelectedRow] = useState<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".hero-mask-line", {
        yPercent: 105,
        duration: 0.68,
        stagger: 0.055,
        ease: "power4.out",
      });

      gsap.from(".hero-fade-in", {
        y: 10,
        opacity: 0,
        duration: 0.55,
        delay: 0.1,
        stagger: 0.05,
        ease: "power3.out",
      });

      gsap.fromTo(
        "[data-scroll-band='left']",
        { xPercent: 0 },
        {
          xPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: ".contrast-band",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        "[data-scroll-band='right']",
        { xPercent: -6 },
        {
          xPercent: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".contrast-band",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      const stepEls = gsap.utils.toArray<HTMLElement>("[data-step-chapter]");
      stepEls.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 54%",
          end: "bottom 46%",
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !stepNumRef.current
    ) {
      return;
    }
    gsap.fromTo(
      stepNumRef.current,
      { y: 12, opacity: 0.4 },
      { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" }
    );
  }, [activeStep]);

  const jumpToStep = (idx: number) => {
    setActiveStep(idx);
    const target = document.querySelector<HTMLElement>(`[data-step-chapter="${idx}"]`);
    if (target) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    }
  };

  const scrollToWorkflow = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("workflow");
    if (target) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <div ref={containerRef} className="w-full flex flex-col">
      {/* Full-viewport 7:5 editorial hero */}
      <section className="lg:min-h-[calc(100svh-84px)] flex items-center py-8 sm:py-14 lg:py-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center gap-6 sm:gap-8">
            <h1
              className="font-heading font-extrabold text-[#18181B] dark:text-[#EDEDED] tracking-[-0.04em] leading-[0.94] lg:-ml-[0.04em]"
              style={{ fontSize: "clamp(3rem, 5.8vw, 5.5rem)" }}
            >
              <span className="block overflow-hidden pb-1.5">
                <span className="block hero-mask-line">Daily roll call</span>
              </span>
              <span className="block overflow-hidden pb-1.5">
                <span className="block hero-mask-line">and monthly fees,</span>
              </span>
              <span className="block overflow-hidden pb-1.5 text-[#52525B] dark:text-[#A3A3A3]">
                <span className="block hero-mask-line">settled in seconds.</span>
              </span>
            </h1>

            <p className="hero-fade-in text-[#52525B] dark:text-[#A3A3A3] text-lg sm:text-xl leading-[1.56] max-w-xl">
              Built for independent tuition teachers and coaching classes. Mark batch attendance in two taps, compute monthly fee dues automatically, and message parents directly on WhatsApp.
            </p>

            <div className="hero-fade-in flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-6 pt-1">
              {isAuthenticated ? (
                <>
                  <PointerFillLink href="/batches" variant="primary" size="lg" className="w-full sm:w-auto">
                    Open your batches
                  </PointerFillLink>
                  <PointerFillLink href="/students" variant="secondary" size="lg" className="w-full sm:w-auto">
                    View student roster
                  </PointerFillLink>
                </>
              ) : (
                <>
                  <PointerFillLink href="/login" variant="primary" size="lg" className="w-full sm:w-auto">
                    Create teacher account
                  </PointerFillLink>
                  <a
                    href="#workflow"
                    onClick={scrollToWorkflow}
                    className="text-center sm:text-left text-base font-semibold text-[#18181B] dark:text-[#EDEDED] underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-[#18181B] dark:hover:decoration-[#EDEDED] transition-colors py-2.5"
                  >
                    <span className="roll">
                      <span>See how a class runs</span>
                      <span aria-hidden="true">See how a class runs</span>
                    </span>
                  </a>
                </>
              )}
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 hero-fade-in">
            <HeroRollCallPreview />
          </div>
        </div>
      </section>

      {/* Full-bleed inverted tonal shift with scroll-linked typographic motion */}
      <section className="contrast-band bg-[#18181B] text-[#FBFBF9] dark:bg-[#1A1A1A] dark:text-[#EDEDED] -mx-6 sm:-mx-10 lg:-mx-14 xl:-mx-16 px-6 sm:px-10 lg:px-14 xl:px-16 py-20 sm:py-28 overflow-x-clip">
        <div className="flex flex-col gap-3 select-none" aria-hidden="true">
          <div
            data-scroll-band="left"
            className="font-heading font-extrabold tracking-[-0.03em] whitespace-nowrap will-change-transform"
            style={{ fontSize: "clamp(2rem, 4.4vw, 4.25rem)" }}
          >
            Two-tap roll call &nbsp;&nbsp; Monthly fee balances &nbsp;&nbsp; WhatsApp drafts
          </div>
          <div
            data-scroll-band="right"
            className="font-heading font-bold tracking-[-0.03em] text-[#A3A3A3] whitespace-nowrap will-change-transform"
            style={{ fontSize: "clamp(2rem, 4.4vw, 4.25rem)" }}
          >
            Zero paper notebooks &nbsp;&nbsp; Sibling discounts &nbsp;&nbsp; Numbered receipts
          </div>
        </div>

        <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <h2 className="lg:col-span-4 font-heading text-2xl sm:text-3xl font-bold leading-snug tracking-tight">
            Built for evening classes, not office spreadsheets.
          </h2>
          <p className="lg:col-span-8 text-xl sm:text-2xl leading-[1.52] text-[#D4D4D8] dark:text-[#B4B4B4] max-w-3xl">
            Teaching takes enough energy without spending nights totaling half-paid fees across paper registers, hunting back for missed dates, or writing reminder messages to parents one by one after your final batch.
          </p>
        </div>
      </section>

      {/* Borderless sticky workflow narrative */}
      <section id="workflow" className="py-20 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="hidden lg:flex lg:col-span-5 lg:sticky lg:top-28 flex-col gap-8">
            <div className="overflow-hidden">
              <span
                ref={stepNumRef}
                className="block font-heading font-extrabold tabular-nums text-[#18181B] dark:text-[#EDEDED] tracking-[-0.055em] leading-[0.86]"
                style={{ fontSize: "clamp(7rem, 12.5vw, 11.5rem)" }}
              >
                {WORKFLOW_STEPS[activeStep].number}
              </span>
            </div>

            <nav aria-label="Workflow steps" className="flex flex-col items-start gap-2.5">
              {WORKFLOW_STEPS.map((step, i) => {
                const isCurrent = activeStep === i;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => jumpToStep(i)}
                    className={`text-base transition-colors cursor-pointer py-1 ${
                      isCurrent
                        ? "font-bold text-[#18181B] dark:text-[#EDEDED]"
                        : "font-medium text-[#52525B] dark:text-[#A3A3A3] hover:text-[#18181B] dark:hover:text-[#EDEDED]"
                    }`}
                  >
                    <span className="tabular-nums mr-3">{step.number}</span>
                    <span>{step.shortLabel}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-16 sm:gap-24 lg:gap-32">
            {WORKFLOW_STEPS.map((step, idx) => (
              <article
                key={step.number}
                data-step-chapter={idx}
                className="flex flex-col gap-4 max-w-2xl"
              >
                <span className="lg:hidden font-heading text-4xl font-extrabold tabular-nums text-[#52525B] dark:text-[#A3A3A3]">
                  {step.number}
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#18181B] dark:text-[#EDEDED] tracking-[-0.03em] leading-[1.12]">
                  {step.title}
                </h2>
                <p className="text-lg sm:text-xl text-[#52525B] dark:text-[#A3A3A3] leading-[1.6]">
                  {step.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Borderless tonal row comparison */}
      <section className="py-12 sm:py-20 flex flex-col gap-10">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-heading text-3xl sm:text-5xl text-[#18181B] dark:text-[#EDEDED] font-bold tracking-[-0.035em] leading-[1.05]">
            Paper notebook vs. Scribadoo
          </h2>
          <p className="text-lg text-[#52525B] dark:text-[#A3A3A3] leading-relaxed">
            Keep the familiarity of a class register without manual totaling or lost payment slips.
          </p>
        </div>

        <div className="md:hidden flex flex-col gap-3">
          {REGISTER_COMPARISON.map((row, idx) => (
            <div
              key={row.task}
              className={`p-5 rounded-2xl flex flex-col gap-2.5 ${
                idx % 2 === 0
                  ? "bg-[#F4F4F0] dark:bg-[#1A1A1A]"
                  : "bg-transparent"
              }`}
            >
              <div className="text-lg font-bold text-[#18181B] dark:text-[#EDEDED]">
                {row.task}
              </div>
              <div className="text-base text-[#52525B] dark:text-[#A3A3A3]">
                Paper: {row.paper}
              </div>
              <div className="text-base font-semibold text-[#18181B] dark:text-[#EDEDED]">
                Scribadoo: {row.scribadoo}
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-base font-bold text-[#52525B] dark:text-[#A3A3A3]">
                <th scope="col" className="py-4 px-5 lg:px-7 font-bold w-1/4">
                  Routine
                </th>
                <th scope="col" className="py-4 px-5 lg:px-7 font-bold w-3/8">
                  Paper notebook
                </th>
                <th scope="col" className="py-4 px-5 lg:px-7 font-bold text-[#18181B] dark:text-[#EDEDED] w-3/8">
                  With Scribadoo
                </th>
              </tr>
            </thead>
            <tbody>
              {REGISTER_COMPARISON.map((row, idx) => {
                const isHighlighted = selectedRow === idx;
                return (
                  <tr
                    key={row.task}
                    onMouseEnter={() => setSelectedRow(idx)}
                    onMouseLeave={() => setSelectedRow(null)}
                    onClick={() => setSelectedRow(isHighlighted ? null : idx)}
                    className={`transition-colors duration-200 ${
                      isHighlighted
                        ? "bg-[#EAEAE6] dark:bg-[#242424]"
                        : idx % 2 === 0
                        ? "bg-[#F4F4F0] dark:bg-[#1A1A1A]"
                        : "bg-transparent"
                    }`}
                  >
                    <td className="py-6 px-5 lg:px-7 text-lg font-bold text-[#18181B] dark:text-[#EDEDED] rounded-l-2xl">
                      {row.task}
                    </td>
                    <td className="py-6 px-5 lg:px-7 text-lg text-[#52525B] dark:text-[#A3A3A3]">
                      {row.paper}
                    </td>
                    <td className="py-6 px-5 lg:px-7 text-lg font-semibold text-[#18181B] dark:text-[#EDEDED] rounded-r-2xl">
                      {row.scribadoo}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Architectural finale */}
      <section className="py-20 sm:py-28 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
        <div className="flex flex-col gap-4 max-w-3xl">
          <h2
            className="font-heading font-extrabold text-[#18181B] dark:text-[#EDEDED] tracking-[-0.04em] leading-[0.95]"
            style={{ fontSize: "clamp(2.75rem, 6.2vw, 5.75rem)" }}
          >
            Put the paper register away tonight.
          </h2>
          <p className="text-lg sm:text-xl text-[#52525B] dark:text-[#A3A3A3] leading-relaxed max-w-xl">
            Add your first batch in two minutes. Your roster, attendance logs, and monthly fee records stay private to your workspace.
          </p>
        </div>

        <div className="shrink-0">
          {isAuthenticated ? (
            <PointerFillLink href="/batches" variant="primary" size="lg">
              Open your batches
            </PointerFillLink>
          ) : (
            <PointerFillLink href="/login" variant="primary" size="lg">
              Add your first batch
            </PointerFillLink>
          )}
        </div>
      </section>
    </div>
  );
}
