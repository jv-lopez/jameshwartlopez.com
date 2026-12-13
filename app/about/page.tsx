import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import profile from "@/public/images/profile.png";
import { buttonVariants } from "@/components/ui/button";
import { BulletList, Hero, Section, TextLink } from "@/components/Section";
import { siteConfig } from "@/config/site";
import { personJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "About | Jameshwart Lopez, founder of ChessNam",
  description:
    "I'm a full-stack engineer from Danao City, Cebu. I build ChessNam, where Philippine chess players find tournaments, train, and track their game.",
  alternates: { canonical: "/about" },
};

const { chessnam } = siteConfig;

const PLAY_ITEMS = [
  "Tournament listings across the Philippines, searchable by region",
  "Online registration with categories and a public list of confirmed players",
  "Entry-fee payment, including GCash, verified automatically with a receipt",
  "Permanent player profiles with rating history, standings and pairings",
];

const TRAIN_ITEMS = [
  "Tactics courses built on repetition: solve the same set again, faster, cycle after cycle",
  "Pattern Bank, which counts only the positions you recognise at a glance",
  "Pattern Sprint for speed, and CCA Trainer for the habit of looking at checks, captures and attacks first",
  "Simulation Trainer: play a master game as the winner, move by move, on the clock",
];

function WhySection() {
  return (
    <Section title="Why ChessNam exists">
      <p>
        I was born in Pulpogan, Consolacion, Cebu, and learned chess in Grade
        3. In grade school I lived in Toledo, Cebu. I had no one to play and no
        club to go to, so I didn&apos;t improve.
      </p>
      <p>
        That changed in high school, when I met my best friend, who loved chess
        too. Suddenly I had someone to play, someone to talk games with, and a
        reason to get better.
      </p>
      <p>
        A kid in a town without a club shouldn&apos;t have to wait for luck like
        that. They should be able to find a tournament near them, train in a
        way that sticks, and see their progress. That&apos;s what I&apos;m
        building.
      </p>
      <p>
        I&apos;m also a chess dad. I built the training tools for my own son,
        and he&apos;s training on them now.
      </p>
    </Section>
  );
}

function BuiltSection() {
  return (
    <Section title="What I've built">
      <p>
        <TextLink href={chessnam.home}>ChessNam</TextLink> is one place for
        Philippine chess. I build all of it, from the database to the design.
      </p>
      <h3 className="pt-2 text-xl font-semibold">Play</h3>
      <BulletList items={PLAY_ITEMS} />
      <p>
        <TextLink href={chessnam.tournaments}>Find a tournament →</TextLink>
      </p>
      <h3 className="pt-2 text-xl font-semibold">Train</h3>
      <BulletList items={TRAIN_ITEMS} />
      <p>
        <TextLink href={chessnam.learn}>Start training →</TextLink>
      </p>
    </Section>
  );
}

function ContactSection() {
  return (
    <Section title="Get in touch">
      <BulletList
        items={[
          <>
            <strong className="font-semibold">Organizers and clubs:</strong>{" "}
            I&apos;ll set up your first tournament with you, free.{" "}
            <TextLink href="/organizers">Here&apos;s how →</TextLink>
          </>,
          <>
            <strong className="font-semibold">Partnerships, schools, media:</strong>{" "}
            <TextLink href={`mailto:${siteConfig.email}`}>{siteConfig.email}</TextLink>
          </>,
          <>
            <strong className="font-semibold">Developers:</strong>{" "}
            <TextLink href={siteConfig.links.github}>GitHub</TextLink>
          </>,
        ]}
      />
    </Section>
  );
}

export default function AboutPage() {
  return (
    <main className="flex flex-col items-center pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />
      <Hero
        title="I build software. Right now, I build it for Philippine chess."
        lead={
          <>
            I&apos;m Jameshwart Lopez, a full-stack engineer from Danao City,
            Cebu. I build ChessNam, where Philippine chess players find
            tournaments, train, and track their game.
          </>
        }
      >
        <Image
          src={profile}
          height={160}
          width={160}
          priority
          alt="Jameshwart Lopez"
          className="order-first rounded-full"
        />
        <div className="flex flex-wrap justify-center gap-3">
          <Link href={chessnam.home} className={buttonVariants({ size: "xl" })}>
            See ChessNam
          </Link>
          <Link
            href="/organizers"
            className={buttonVariants({ size: "xl", variant: "outline" })}
          >
            Run a tournament?
          </Link>
        </div>
      </Hero>
      <WhySection />
      <BuiltSection />
      <ContactSection />
    </main>
  );
}
