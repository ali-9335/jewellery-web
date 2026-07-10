import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/section";
import { Divider } from "@/components/ui/divider";
import { Reveal } from "@/components/animations/reveal";

interface PageHeroProps {
  overline?: string;
  title: React.ReactNode;
  subtitle?: string;
  image: string;
  crumb: string;
}

/**
 * Inner-page banner — a centred, editorial banner with an emerald wash,
 * gold overline and diamond divider. Each page passes its own imagery
 * and copy so every banner feels distinct while staying on-brand.
 */
export function PageHero({ overline, title, subtitle, image, crumb }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[52vh] items-center justify-center overflow-hidden pt-28 pb-16 text-center sm:min-h-[56vh]">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" aria-hidden />
      <div className="absolute inset-0 bg-primary/85" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/80" aria-hidden />

      <Container>
        <Reveal className="relative mx-auto flex max-w-2xl flex-col items-center">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 font-sans text-[0.68rem] uppercase tracking-[0.2em] text-white/70">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-white/40">/</li>
              <li className="text-accent" aria-current="page">
                {crumb}
              </li>
            </ol>
          </nav>

          {overline ? (
            <span className="font-sans text-[0.7rem] font-medium uppercase tracking-luxe text-accent">
              {overline}
            </span>
          ) : null}

          <h1 className="mt-4 font-display text-5xl font-medium leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            {title}
          </h1>

          <Divider className="my-6 [&_span]:via-white/40 [&_svg]:text-accent" />

          {subtitle ? (
            <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {subtitle}
            </p>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
