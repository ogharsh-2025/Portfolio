import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ArrowUpRight, GraduationCap, Trophy } from "lucide-react";
import { OrganizationLogo } from "../organization-logo";

function ProfileSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <SectionWrapper id={id} className="max-w-4xl mx-auto px-4 py-24 md:py-32">
      <SectionHeader
        id={id}
        title={title}
        className="static mb-12 [&_h2]:text-[min(7vw,4rem)]"
      />
      {children}
    </SectionWrapper>
  );
}
export function About() {
  return (
    <ProfileSection id="about" title="About me">
      <div className="space-y-6 text-lg md:text-xl leading-relaxed text-muted-foreground">
        <p className="text-foreground text-2xl md:text-3xl leading-snug">
          I’m Harsh, an AI/ML engineer and final-year computer science student
          in Lucknow, India.
        </p>
        <p>
          I build tools with Python, large language models and
          retrieval-augmented generation. My projects range from reading text in
          unfamiliar scripts to helping students compare their skills with job
          descriptions.
        </p>
        <p>
          For my final-year project, I’m working with four teammates on Krishi
          Drishti. Our goal is to help farmers turn a photo of a crop problem
          into a practical next step. I’m also exploring how AI agents choose
          and use tools.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Button asChild>
            <a href="#contact">Contact Me</a>
          </Button>
          <p className="text-base">
            Open to internships now and full-time roles after graduation in
            2027.
          </p>
        </div>
      </div>
    </ProfileSection>
  );
}

const activities = [
  {
    title: "University Hackathon",
    detail: "First place for a FinTech solution",
    year: 2026,
    logo: "utkarsh",
  },
  {
    title: "Smart India Hackathon",
    detail: "National participant",
    year: 2025,
    logo: "sih",
  },
  {
    title: "E-Summit · IIT Kanpur",
    detail: "Attendee",
    year: 2025,
    logo: "esummit",
  },
  {
    title: "T-Summit 10.0",
    detail: "Delegate · SRMIST Chennai",
    year: 2026,
    logo: "tsummit",
  },
];

export function Education() {
  return (
    <ProfileSection id="education" title="Education">
      <Card>
        <CardHeader className="flex-row items-start gap-4 space-y-0 p-5 sm:gap-5 sm:p-6">
          <OrganizationLogo logo="bbdniit" className="size-14 sm:size-20" />
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <GraduationCap size={18} className="shrink-0" aria-hidden />
              <span>2023 – 2027 (expected) · <span className="whitespace-nowrap">Grade 8.0</span></span>
            </p>
            <CardTitle className="text-lg leading-snug sm:text-xl md:text-2xl">
              B.Tech in Computer Science &amp; Engineering
            </CardTitle>
            <p className="text-sm text-muted-foreground sm:text-base">
              Babu Banarasi Das Northern India Institute of Technology
            </p>
          </div>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2 px-5 pb-5 sm:px-6 sm:pb-6">
          {[
            "Data Structures & Algorithms",
            "Object-Oriented Programming",
            "Database Management Systems",
            "Computer Networks",
          ].map((x) => (
            <Badge variant="secondary" key={x}>{x}</Badge>
          ))}
        </CardContent>
      </Card>
      <div className="flex flex-wrap gap-3 justify-between px-2 py-6 border-b">
        <span>Army Public School · CBSE</span>
        <span className="text-muted-foreground">2021 – 2023</span>
      </div>
      <h3 id="awards" className="mt-10 mb-5 flex items-center gap-3 text-lg sm:text-xl">
        <Trophy size={20} aria-hidden />
        Awards &amp; Activities
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {activities.map(({ title, detail, year, logo }) => (
          <Card key={logo} className="flex flex-col gap-4 p-5 transition-colors hover:border-primary/30">
            <div className="flex items-center justify-between">
              <OrganizationLogo
                logo={logo}
                className={logo.endsWith("summit") ? "h-12 w-28" : "size-12"}
              />
              <span className="font-mono text-xs text-muted-foreground">{year}</span>
            </div>
            <div>
              <h4 className="text-base font-semibold tracking-tight md:text-lg">{title}</h4>
              <p className="mt-1 text-sm text-muted-foreground sm:text-base">{detail}</p>
            </div>
          </Card>
        ))}
      </div>
    </ProfileSection>
  );
}

const credentials = [
  {
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    date: "31 Dec 2026",
    logo: "oracle",
    fileId: "1tHLmHiT6VI6nYmF4dqTO5S2NgKr4KV79",
  },
  {
    title: "Claude Certification",
    issuer: "Anthropic",
    date: "4 Mar 2026",
    logo: "anthropic",
    fileId: "1QbIyfuEV5d7L2CZFhglbwQrpIvY2Ickn",
  },
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "22 May 2025",
    logo: "ibm",
    fileId: "1goKMBdUJ8DvS97RoFcrGlYaTSvNnkioK",
  },
  {
    title: "Data Science & Analytics",
    issuer: "HP LIFE",
    date: "22 May 2025",
    logo: "hp",
    fileId: "1YgA2f7oBqympYwf-UU2iwj6oZWgM2Mn4",
  },
  {
    title: "Python Certification Course",
    issuer: "Cisco",
    date: "30 Dec 2026",
    logo: "cisco",
    fileId: "1B5fEx2ijtaR_BfF64bPU37ypjvldBDgH",
  },
  {
    title: "Google Certification",
    issuer: "Google for Education",
    date: "21 Dec 2026",
    logo: "google",
    fileId: "1Jx_fA9N2VCFdkCuH23na0GS2B4CnFRDD",
  },
  {
    title: "Fabric Data Engineer (DP-700) Ignite & Fabric Data Days Skills Challenge",
    issuer: "Microsoft Learn",
    date: "24 Nov 2025",
    logo: "microsoft",
    fileId: "1Sydf27m16mvQZYV8uPj8fy-M67soCHFv",
  },
];

export function Certifications() {
  return (
    <ProfileSection id="certifications" title="Certifications">
      <div className="grid gap-4 md:grid-cols-2">
        {credentials.map(({ title, issuer, date, logo, fileId }) => (
          <Card
            key={fileId}
            className={`group relative flex flex-col gap-4 p-5 transition-colors hover:border-primary/40 focus-within:border-primary ${logo === "microsoft" ? "md:col-span-2" : ""}`}
          >
            <div className="flex items-center gap-3">
              <OrganizationLogo
                logo={logo}
                className={["anthropic", "ibm", "cisco", "oracle"].includes(logo) ? "h-12 w-20" : "size-12"}
              />
              <div>
                <p className="font-semibold">{issuer}</p>
                <p className="text-sm text-muted-foreground">{date}</p>
              </div>
            </div>
            <CardTitle className="text-balance text-base leading-snug tracking-tight md:text-lg">
              {title}
            </CardTitle>
            <a
              className="mt-auto inline-flex w-fit items-center gap-1.5 text-sm font-semibold underline decoration-muted-foreground/50 underline-offset-4 after:absolute after:inset-0 after:rounded-lg hover:decoration-foreground focus-visible:outline-offset-4"
              href={`https://drive.google.com/file/d/${fileId}/view?usp=sharing`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View credential for ${title} from ${issuer} (opens in a new tab)`}
            >
              View credential
              <ArrowUpRight size={16} aria-hidden className="motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Card>
        ))}
      </div>
    </ProfileSection>
  );
}
