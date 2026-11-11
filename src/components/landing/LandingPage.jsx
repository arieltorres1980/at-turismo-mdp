import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";

import JsonLd from "@/components/seo/JsonLd";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Waves from "@/components/ui/Waves";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import content from "@/data/content.json";
import { contact, waLink } from "@/lib/contact";
import { buildLandingJsonLd } from "@/lib/jsonld";
import { findLanding, landingPath, relatedLandings } from "@/lib/landings";

/**
 * Plantilla de las landings de servicio (E6). Todo el texto sale de
 * `src/data/landings.json`; los datos de contacto, de `contact.json`.
 *
 * Server Component: el contenido entero esta en el HTML inicial. Un unico
 * `<h1>` (el de la landing); las secciones usan `<h2>`.
 */
export default function LandingPage({ landing }) {
  const related = relatedLandings(landing);
  const mensaje = waLink(landing.whatsappMessage);
  const { steps } = content;

  return (
    <>
      <JsonLd data={buildLandingJsonLd(landing)} />

      <section
        aria-labelledby="landing-titulo"
        className="relative isolate overflow-hidden bg-brand-navy-deep text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-brand-navy/60 via-brand-navy-deep to-brand-black"
        />
        <Container className="relative pt-10 pb-24 sm:pt-14 sm:pb-32 lg:pt-20 lg:pb-40">
          <nav aria-label="Migas de pan" className="text-sm text-brand-mist">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="rounded underline-offset-4 hover:text-white hover:underline">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="text-white">
                {landing.h1}
              </li>
            </ol>
          </nav>

          <div className="mt-8 max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-brand-gold uppercase sm:text-sm">
              {landing.eyebrow}
            </p>
            <h1
              id="landing-titulo"
              className="mt-6 font-display text-4xl leading-[1.08] font-bold text-balance sm:text-5xl lg:text-6xl"
            >
              {landing.h1}
            </h1>
            {landing.intro.map((parrafo) => (
              <p
                key={parrafo}
                className="mt-6 max-w-2xl text-base leading-relaxed text-pretty text-brand-mist sm:text-lg"
              >
                {parrafo}
              </p>
            ))}

            <div className="mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              <ButtonLink href={mensaje} variant="gold" size="lg" external>
                <WhatsAppIcon className="size-5" />
                Cotizar por WhatsApp
              </ButtonLink>
              <ButtonLink href="/#cotizar" variant="outlineLight" size="lg">
                Completar el formulario
              </ButtonLink>
            </div>
          </div>
        </Container>
        <Waves />
      </section>

      <Section className="bg-surface">
        <ul className="grid gap-5 md:grid-cols-3">
          {landing.highlights.map((item, index) => (
            <Reveal
              as="li"
              key={item.title}
              delay={index * 90}
              className="h-full rounded-2xl border border-slate-200 bg-surface p-6 shadow-sm"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-surface-soft text-brand-blue-deep">
                <Icon name={item.icon} className="size-6" />
              </span>
              <h2 className="mt-5 font-display text-xl font-bold text-brand-navy">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-ink-soft sm:text-base">
                {item.text}
              </p>
            </Reveal>
          ))}
        </ul>

        <div className="mx-auto mt-16 max-w-3xl space-y-12">
          {landing.sections.map((section) => (
            <article key={section.title}>
              <h2 className="font-display text-2xl font-bold text-balance text-brand-navy sm:text-3xl">
                {section.title}
              </h2>
              {section.paragraphs?.map((parrafo) => (
                <p
                  key={parrafo}
                  className="mt-4 text-base leading-relaxed text-pretty text-ink-soft sm:text-lg"
                >
                  {parrafo}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-ink-soft sm:text-lg">
                  {section.bullets.map((item) => (
                    <li key={item} className="text-pretty">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.link && findLanding(section.link.slug) ? (
                <p className="mt-4">
                  <Link
                    href={landingPath(section.link.slug)}
                    className="font-semibold text-brand-blue-deep underline underline-offset-4 hover:text-brand-navy"
                  >
                    {section.link.label}
                  </Link>
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </Section>

      <Section id="como-funciona" className="bg-surface-soft">
        <SectionHeading
          id="como-funciona"
          eyebrow={content.headings.howItWorks.eyebrow}
          title={content.headings.howItWorks.title}
          subtitle={content.headings.howItWorks.subtitle}
        />
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              delay={index * 90}
              className="h-full rounded-2xl border border-slate-200 bg-surface p-6"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-navy font-display text-lg font-bold text-brand-gold">
                {index + 1}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-brand-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-ink-soft sm:text-base">
                {step.text}
              </p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section id="faq" className="bg-surface">
        <SectionHeading
          id="faq"
          eyebrow={content.headings.faq.eyebrow}
          title={`Preguntas sobre ${landing.h1.charAt(0).toLowerCase()}${landing.h1.slice(1)}`}
        />
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {landing.faq.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-slate-200 bg-surface px-5 open:border-brand-blue/40 sm:px-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold text-brand-navy marker:content-none">
                <span className="text-pretty">{item.q}</span>
                <ChevronDown
                  className="size-5 shrink-0 text-brand-blue-deep transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-pretty text-ink-soft sm:text-base">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </Section>

      {related.length > 0 ? (
        <Section id="mas" className="bg-surface-soft">
          <SectionHeading id="mas" title="Otros traslados" align="center" />
          <ul className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={landingPath(item.slug)}
                  className="flex h-full flex-col rounded-2xl border border-slate-200 bg-surface p-5 transition-colors hover:border-brand-blue/40"
                >
                  <span className="font-display text-lg font-bold text-brand-navy">{item.navLabel}</span>
                  <span className="mt-2 text-sm leading-relaxed text-pretty text-ink-soft">
                    {item.metaDescription}
                  </span>
                </Link>
              </li>
            ))}
            <li className="sm:col-span-2">
              <Link
                href="/"
                className="flex rounded-2xl border border-slate-200 bg-surface p-5 font-display text-lg font-bold text-brand-navy transition-colors hover:border-brand-blue/40"
              >
                {contact.tagline}
              </Link>
            </li>
          </ul>
        </Section>
      ) : null}

      <section aria-label="Cotizar" className="bg-brand-black py-16 text-white sm:py-20">
        <Container className="text-center">
          <h2 className="font-display text-3xl font-bold text-balance sm:text-4xl">
            {content.headings.contact.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-pretty text-brand-mist sm:text-lg">
            Escribinos por WhatsApp y te respondemos con el valor del viaje.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 xs:flex-row">
            <ButtonLink href={mensaje} variant="gold" size="lg" external>
              <WhatsAppIcon className="size-5" />
              Cotizar por WhatsApp
            </ButtonLink>
            <ButtonLink href="/#cotizar" variant="outlineLight" size="lg">
              Completar el formulario
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
