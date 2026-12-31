import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Award, GraduationCap, Trophy } from "lucide-react";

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
export function Education() {
  return (
    <ProfileSection id="education" title="Education">
      <Card>
        <CardHeader>
          <p className="flex items-center gap-2 text-muted-foreground">
            <GraduationCap /> 2023 – 2027 (expected) · Grade 8.0
          </p>
          <CardTitle className="pt-3 text-xl md:text-2xl">
            B.Tech in Computer Science &amp; Engineering
          </CardTitle>
          <p className="text-muted-foreground">
            Babu Banarasi Das Northern India Institute of Technology
          </p>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {[
            "Data Structures & Algorithms",
            "Object-Oriented Programming",
            "Database Management Systems",
            "Computer Networks",
          ].map((x) => (
            <Badge variant="secondary" key={x}>
              {x}
            </Badge>
          ))}
        </CardContent>
      </Card>
      <div className="flex flex-wrap gap-3 justify-between px-2 py-6 border-b">
        <span>Army Public School · CBSE</span>
        <span className="text-muted-foreground">2021 – 2023</span>
      </div>
      <h3 className="mt-10 mb-5 flex items-center gap-3 text-xl">
        <Trophy size={20} />
        Awards &amp; activities
      </h3>
      {[
        "University Hackathon · First place for a FinTech solution",
        "Smart India Hackathon · National participant",
        "E-Summit, IIT Kanpur · Attendee",
      ].map((x, i) => (
        <div
          className="flex justify-between gap-4 py-3 text-muted-foreground"
          key={x}
        >
          <span>{x}</span>
          <span>{i ? 2025 : 2026}</span>
        </div>
      ))}
    </ProfileSection>
  );
}
const credentials = [
  ["Agentic AI Certified Foundations Associate", "Oracle", "31 Dec 2026"],
  ["Google Certification", "Google", "2026"],
  ["LinkedIn Certification", "LinkedIn", "2026"],
  ["Claude Certification", "Anthropic", "2025"],
  ["AI Certification (Skill Hackathon)", "IBM", "2025"],
  ["Data Science & Analytics", "HP LIFE", "2025"],
  ["Python Certification Course", "Cisco", "2025"],
];
export function Certifications() {
  return (
    <ProfileSection id="certifications" title="Certifications">
      <div className="grid sm:grid-cols-2 gap-4">
        {credentials.map(([title, org, date], idx) => (
          <Card key={title} className={idx === 0 ? "sm:col-span-2" : ""}>
            <CardHeader>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <Award size={18} />
                {org}
                <span className="ml-auto">{date}</span>
              </div>
              <CardTitle className="pt-3 leading-snug text-lg">
                {title}
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
    </ProfileSection>
  );
}
