"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useId, useMemo, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function IntroTypographySection() {
  const reduced = usePrefersReducedMotion();
  const id = useId().replace(/:/g, "");
  const filterId = `rough-${id}`;
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const titleWrapRef = useRef<HTMLDivElement | null>(null);
  const metaRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const oRef = useRef<HTMLSpanElement | null>(null);

  const cutoutFilter = [
    "drop-shadow(3px 0 0 rgba(160,24,36,0.92))",
    "drop-shadow(-3px 0 0 rgba(160,24,36,0.92))",
    "drop-shadow(0 3px 0 rgba(160,24,36,0.92))",
    "drop-shadow(0 -3px 0 rgba(160,24,36,0.92))",
    "drop-shadow(0 22px 48px rgba(24,26,31,0.16))",
  ].join(" ");

  const container = useMemo(
    () => ({
      hidden: {},
      show: {
        transition: reduced
          ? undefined
          : {
              staggerChildren: 0.08,
              delayChildren: 0.08,
            },
      },
    }),
    [reduced]
  );

  const word = useMemo(
    () => ({
      hidden: reduced
        ? { opacity: 1, y: 0 }
        : { opacity: 0, y: 24, filter: "blur(8px)" },
      show: reduced
        ? { opacity: 1, y: 0 }
        : {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
          },
    }),
    [reduced]
  );

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const frame = frameRef.current;
    const title = titleWrapRef.current;
    const meta = metaRef.current;
    const image = imageRef.current;
    const oLetter = oRef.current;
    if (!section || !frame || !title || !meta || !image || !oLetter) return;

    const ctx = gsap.context(() => {
      let deltaX = 0;
      let deltaY = 0;

      const updateGeometry = () => {
        const titleBounds = title.getBoundingClientRect();
        const oBounds = oLetter.getBoundingClientRect();
        const oCenterX = oBounds.left + oBounds.width / 2 - titleBounds.left;
        const oCenterY = oBounds.top + oBounds.height / 2 - titleBounds.top;
        const originX = (oCenterX / titleBounds.width) * 100;
        const originY = (oCenterY / titleBounds.height) * 100;
        const viewportCenterX = window.innerWidth / 2;
        const viewportCenterY = window.innerHeight / 2;

        deltaX = viewportCenterX - (oBounds.left + oBounds.width / 2);
        deltaY = viewportCenterY - (oBounds.top + oBounds.height / 2);

        gsap.set(title, {
          transformOrigin: `${originX}% ${originY}%`,
          x: 0,
          y: 0,
        });
      };

      updateGeometry();

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=150%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: updateGeometry,
        },
      });

      tl.to(
        title,
        {
          scale: 3.15,
          x: () => deltaX * 0.3,
          y: () => deltaY * 0.3,
          opacity: 1,
          filter: "blur(10px)",
          duration: 1.1,
          ease: "none",
        },
        0
      )
        .to(
          meta,
          {
            y: -18,
            opacity: 0,
            ease: "none",
          },
          0
        )
        .to(
          title,
          {
            opacity: 0,
            filter: "blur(20px)",
            ease: "none",
          },
          0.34
        )
        .to(
          image,
          {
            xPercent: 42,
            yPercent: 4,
            opacity: 0,
            ease: "none",
          },
          0
        );
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      aria-label="Intro"
      className="relative min-h-[100svh] overflow-hidden"
    >
      {/* efecto de la tipografía, me gusta  */}
      <svg width="0" height="0" className="absolute">
        <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" />
        </filter>
      </svg>

      <div
        className="absolute inset-0 bg-[rgba(247,245,240,0.96)]"
        aria-hidden="true"
      />
      <div className="bg-grid absolute inset-0 opacity-[0.18]" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-75"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(900px 520px at 16% 22%, rgba(160,24,36,0.08), transparent 60%), radial-gradient(860px 620px at 78% 20%, rgba(134,119,255,0.10), transparent 58%)",
        }}
      />

      <div
        ref={frameRef}
        className="relative mx-auto grid min-h-[100svh] w-full max-w-6xl items-end gap-10 px-4 pb-8 pt-24 md:px-6 md:pb-10 md:pt-28"
      >
        <div
          ref={metaRef}
          className="pointer-events-none absolute left-4 top-22 md:left-6"
        >
          <div className="space-y-4 text-[rgb(160,24,36)]">
            <div className="text-xs leading-5">
              <p className="font-medium">florencia sueiro</p>
              <p className="opacity-70">front-end developer</p>
            </div>
            <div className="text-xs leading-5">
              <p className="font-medium">web design</p>
              <p className="opacity-70">ux/ui · creative coding</p>
            </div>
            <div className="text-xs leading-5">
              <p className="font-medium">welcome to my portfolio</p>
              <p className="opacity-70">(the first one in my life)</p>
            </div>
            <div className="text-xs leading-5 opacity-70">©{new Date().getFullYear()}</div>
          </div>
        </div>

        <motion.div
          ref={titleWrapRef}
          initial="hidden"
          animate="show"
          variants={container}
          className="relative self-start pt-16 pr-[14vw] md:pt-20 md:pr-[28vw] lg:pr-[34vw]"
        >
          <div
            className="absolute -left-6 top-1/2 h-[2px] w-40 -translate-y-1/2 bg-[rgba(160,24,36,0.48)] blur-[0.5px] md:-left-10 md:w-60"
            aria-hidden="true"
          />

          <motion.p
            className="select-none font-[var(--font-display)] text-[clamp(4.8rem,13vw,12rem)] leading-[0.82] tracking-[-0.065em] text-[rgb(160,24,36)]"
            style={{
              filter: `url(#${filterId})`,
              textShadow: "0 8px 24px rgba(24,26,31,0.08)",
            }}
            aria-hidden="true"
          >
            <motion.span className="block" variants={word}>
              welc
              <span ref={oRef} className="inline-block">
                o
              </span>
              me
            </motion.span>
            <motion.span className="block" variants={word}>
              to my
            </motion.span>
            <motion.span className="block" variants={word}>
              portfolio
            </motion.span>
          </motion.p>

          <p className="sr-only">Mi portfolio.</p>
        </motion.div>

        <div
          ref={imageRef}
          className="pointer-events-none absolute bottom-0 right-0 w-[min(430px,44vw)] md:w-[min(470px,42vw)] lg:w-[min(520px,40vw)]"
        >
          <div
            className="absolute inset-x-[12%] bottom-8 h-24 rounded-full bg-[rgba(160,24,36,0.16)] blur-3xl"
            aria-hidden="true"
          />
          <div className="relative h-[54svh] min-h-[360px] md:h-[62svh] lg:h-[72svh]">
            <Image
              src="/Perfil.png"
              alt="Retrato de Florencia Sueiro"
              fill
              priority
              sizes="(max-width: 1024px) 62vw, 520px"
              className="object-contain object-right-bottom"
              style={{ filter: cutoutFilter }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
