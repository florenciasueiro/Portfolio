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
    const image = imageRef.current;
    const oLetter = oRef.current;
    const reveal = document.getElementById("home-reveal");
    if (!section || !frame || !title || !image || !oLetter || !reveal) return;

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

      const updateRevealOrigin = () => {
        gsap.set(reveal, {
          transformOrigin: `50% ${window.innerHeight / 2}px`,
        });
      };

      updateGeometry();
      updateRevealOrigin();

      gsap.set(reveal, {
        scale: 0,
        opacity: 0,
        filter: "blur(28px)",
        willChange: "transform, filter, opacity",
      });

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=100%",
          scrub: 1,
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: updateGeometry,
        },
      })
        .to(
          title,
          {
            scale: 3.15,
            x: () => deltaX * 0.3,
            y: () => deltaY * 0.3,
            filter: "blur(10px)",
            duration: 0.6,
            ease: "none",
          },
          0
        )
        .to(
          title,
          {
            opacity: 0,
            filter: "blur(22px)",
            duration: 0.4,
            ease: "none",
          },
          0.6
        )
        .to(
          image,
          {
            xPercent: 42,
            yPercent: 4,
            opacity: 0,
            duration: 0.7,
            ease: "none",
          },
          0
        );

      gsap.to(reveal, {
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        ease: "power2.out",
        scrollTrigger: {
          trigger: reveal,
          start: "top top",
          end: "+=100%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: updateRevealOrigin,
        },
      });
    }, section);

    return () => {
      ctx.revert();
      gsap.set(reveal, { clearProps: "all" });
    };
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
        className="relative mx-auto grid min-h-[100svh] w-full max-w-6xl items-center gap-10 px-4 pb-8 pt-24 md:px-6 md:pb-10 md:pt-28"
      >
        <motion.div
          ref={titleWrapRef}
          initial="hidden"
          animate="show"
          variants={container}
          className="relative self-center"
        >
          <motion.p
            className="select-none whitespace-nowrap font-[var(--font-display)] text-[clamp(2.6rem,10vw,9rem)] leading-[0.9] tracking-[-0.055em] text-[rgb(160,24,36)]"
            style={{
              filter: `url(#${filterId})`,
              textShadow: "0 8px 24px rgba(24,26,31,0.08)",
            }}
            aria-hidden="true"
          >
            <motion.span className="inline-block" variants={word}>
              mi p
              <span ref={oRef} className="inline-block">
                o
              </span>
              rtfolio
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
