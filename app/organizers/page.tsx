import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { BulletList, Hero, Section, TextLink } from "@/components/Section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Run your chess tournament on ChessNam | Jameshwart Lopez",
  description:
    "For Philippine chess organizers: keep your Facebook poster, add one link, and get registration, GCash payment and a confirmed player list before Round 1. I'll set up your first event with you, free.",
  alternates: { canonical: "/organizers" },
};

const CTA_LABEL = "Set up my first tournament free";

const PAINS = [
  "“Pa-reserve po ng slot.” Sign-ups come in through Messenger, the comments and text, and you keep the list.",
  "“Nag-GCash na po ako.” Then a screenshot, and another, and you match them to names at 11pm.",
  "“Sino pa ang sasali?” Players ask who's joining, and you don't know either.",
  "On the day: walk-ins, no-shows who said they'd come, and a Round 1 that starts late.",
];

const BENEFITS = [
  {
    title: "One registration page",
    body: "Categories, age divisions and eligibility on a single page. Every confirmed player appears on a public list, so “sino pa ang sasali?” answers itself.",
  },
  {
    title: "Get paid before Round 1",
    body: "Players pay online, including GCash. Payments are verified automatically and every player gets a receipt. Set early-bird, regular and late pricing, and discounts for specific groups.",
  },
  {
    title: "Your dashboard on the day",
    body: "Search and filter registrants and see who has paid. Export the player list in a Swiss Manager-compatible format for your arbiter.",
  },
  {
    title: "Results that stay",
    body: "Import the Swiss Manager file, and standings, pairings and tie-breaks go up on the tournament page. Every player's result goes onto their permanent profile.",
  },
];

const STEPS = [
  ["Send me your poster.", "I set up the tournament page with you: categories, fees, deadline."],
  ["Share the link.", "Put it in your Facebook post. The poster still does its job."],
  ["Players register and pay.", "You watch the confirmed list grow."],
  ["Run the event.", "Export the list to Swiss Manager. Walk-ins still work."],
];

const FAQS = [
  ["“Players here won't register online.”", "They already pay by GCash. This turns a screenshot thread into one step. Walk-ins still work."],
  ["“I already have a Facebook page.”", "Keep it. Announce there, and run registration here."],
  ["“What if something goes wrong on the day?”", "I set up your first event with you, and I'm a message away on the day."],
  ["“Is this official or NCFP-sanctioned?”", "ChessNam is tournament software, not a federation. Using it doesn't change your event's sanctioning."],
];

function CtaButton() {
  return (
    <Link href={siteConfig.chessnam.messenger} className={buttonVariants({ size: "xl" })}>
      {CTA_LABEL}
    </Link>
  );
}

function BenefitsSection() {
  return (
    <Section title="What changes with one link">
      {BENEFITS.map(({ title, body }) => (
        <div key={title}>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p>{body}</p>
        </div>
      ))}
    </Section>
  );
}

function StepsSection() {
  return (
    <Section title="How it works">
      <ol className="list-decimal space-y-2 pl-6">
        {STEPS.map(([step, detail]) => (
          <li key={step}>
            <strong className="font-semibold">{step}</strong> {detail}
          </li>
        ))}
      </ol>
    </Section>
  );
}

function FaqSection() {
  return (
    <Section title="Questions organizers ask">
      {FAQS.map(([question, answer]) => (
        <div key={question}>
          <h3 className="font-semibold">{question}</h3>
          <p>{answer}</p>
        </div>
      ))}
      <div>
        <h3 className="font-semibold">&ldquo;Who&apos;s behind this?&rdquo;</h3>
        <p>
          Me: a full-stack engineer from Cebu who builds and runs ChessNam.{" "}
          <TextLink href="/about">About me →</TextLink>
        </p>
      </div>
    </Section>
  );
}

export default function OrganizersPage() {
  return (
    <main className="flex flex-col items-center pb-12">
      <Hero
        title="Your poster announces the tournament. ChessNam runs it."
        lead="Keep posting on Facebook. Add one link, and players register, pay their entry fee and get a confirmed slot, all before Round 1."
      >
        <CtaButton />
        <p className="text-sm text-muted-foreground">
          Free to list. I&apos;ll set it up with you.
        </p>
      </Hero>
      <Section title="Sound familiar?">
        <BulletList items={PAINS} />
        <p>You wanted to run chess, not an accounts department.</p>
      </Section>
      <BenefitsSection />
      <StepsSection />
      <Section title="What it costs">
        <p>
          Free to list your tournament. Online payments carry a 3% fee (0.5%
          ChessNam + 2.5% payment processing). You choose whether players pay it
          on top of the entry fee or it comes out of the entry fee. ChessNam only
          earns when your players pay online, so if you don&apos;t get paid,
          neither do I.
        </p>
      </Section>
      <FaqSection />
      <Hero
        as="h2"
        title="Your next tournament could fill before Round 1."
        lead="Send me the poster and I'll set it up with you, free."
      >
        <CtaButton />
      </Hero>
    </main>
  );
}
