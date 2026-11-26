import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ButtonLink } from "./Button";
import { Container } from "./Container";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow?: string;
  titel: string;
  afterTitle?: ReactNode;
  claim?: string;
  lead?: ReactNode;
  ctas?: Array<{ href: string; label: string; variant?: "primary" | "secondary" | "ghost" | "subtle" }>;
  textLink?: { href: string; label: string };
  logo?: { src: string; alt: string };
  image?: { src: string; alt: string };
  centered?: boolean;
};

export function Hero({ eyebrow, titel, afterTitle, claim, lead, ctas, textLink, logo, image, centered = false }: Props) {
  return (
    <section
      aria-labelledby="hero-titel"
      className={cn(
        "relative",
        !image && "overflow-hidden border-b border-[color:var(--color-line)]/70 bg-[color:var(--color-bg)]"
      )}
    >
      {!centered && !logo ? (
        <>
          <div
            aria-hidden="true"
            className="brand-blob -right-32 -top-40 hidden h-[26rem] w-[26rem] bg-[color:var(--color-lavender-soft)] md:block"
          />
          <div
            aria-hidden="true"
            className="brand-blob -left-40 bottom-[-12rem] hidden h-[24rem] w-[24rem] bg-[color:var(--color-sage-soft)] md:block"
          />
          <div
            aria-hidden="true"
            className="brand-blob right-[10%] top-[35%] hidden h-32 w-32 bg-[color:var(--color-sunny-soft)] md:block"
          />
          <div
            aria-hidden="true"
            className="brand-blob left-[55%] top-[8%] hidden h-20 w-20 bg-[color:var(--color-accent-soft)] md:block"
          />
          <span
            aria-hidden="true"
            className="brand-squiggle absolute right-[15%] top-[18%] hidden md:block"
          />
        </>
      ) : null}

      <Container
        padding="lg"
        className={cn(
          "relative py-20 md:py-28 lg:py-32",
          logo && "py-12 md:py-16 lg:py-20",
          centered && "flex flex-col items-center",
          image && !centered && !logo && "grid items-center gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)]"
        )}
      >
        <div className={cn("w-full max-w-[780px]", centered && "max-w-[42.5rem] text-center")}>
          {eyebrow ? (
            <p className="eyebrow mb-6 inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-8 bg-[color:var(--color-accent-hover)]"
              />
              {eyebrow}
            </p>
          ) : null}
          {logo ? (
            <div
              data-home-hero-logo
              className="mb-8 w-full"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={520}
                height={112}
                priority
                unoptimized
                className="h-auto w-full"
              />
            </div>
          ) : null}
          <h1
            id="hero-titel"
            className={cn(
              "display-title text-[2.5rem] sm:text-5xl md:text-[4.2rem] lg:text-[5rem] text-[color:var(--color-ink)]",
              logo && "sr-only"
            )}
          >
            {titel}
          </h1>
          {afterTitle}
          {claim ? (
            <p className="script-claim mt-5 text-2xl text-[color:var(--color-primary)] md:text-[1.8rem]">
              {claim}
            </p>
          ) : null}
          {lead ? (
            <div className="hero-lead mt-0 w-full space-y-4 text-left text-lg leading-relaxed text-[color:var(--color-ink-soft)] md:text-xl">
              {lead}
            </div>
          ) : null}
          {ctas && ctas.length > 0 ? (
            <div
              className={cn(
                "mt-10 flex flex-wrap gap-3",
                centered && "flex-col items-center"
              )}
            >
              {ctas.map((cta, i) => (
                <ButtonLink
                  key={cta.href}
                  href={cta.href}
                  variant={cta.variant ?? (i === 0 ? "primary" : "ghost")}
                  size="lg"
                >
                  {cta.label}
                </ButtonLink>
              ))}
            </div>
          ) : null}
          {textLink ? (
            <Link
              href={textLink.href}
              className="mt-5 inline-flex text-sm font-semibold text-[color:var(--color-primary)] underline underline-offset-4"
            >
              {textLink.label}
            </Link>
          ) : null}
        </div>
        {image ? (
          <div
            className={cn(
              "relative w-full",
              logo
                ? "mt-10 max-w-none md:mt-12"
                : centered
                ? "mt-10 max-w-none md:mt-12"
                : "mx-auto max-w-xl md:mx-0"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.src}
              alt={image.alt}
              width={logo || centered ? 1568 : 680}
              height={logo || centered ? 493 : 700}
              fetchPriority="high"
              className="h-auto w-full object-contain"
            />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
