import { EXPERIENCE, SKILLS } from "@/data/constants";
import { OrganizationLogo } from "../organization-logo";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ExperienceSection = () => {
  return (
    <SectionWrapper
      id="experience"
      className="flex flex-col items-center justify-center min-h-[120vh] py-20"
    >
      <div className="w-full max-w-4xl px-4 mx-auto">
        <SectionHeader
          id="experience"
          title="Experience"
          desc="AI and data analytics internships, technology leadership and campus events."
          className="static mb-12 mt-0 [&_h2]:text-[min(7vw,4rem)] [&_p]:mt-3"
        />

        <div className="flex flex-col gap-5 md:gap-7 relative">
          {/* Connector Line - simplified to a subtle border */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-px bg-border hidden md:block -translate-x-1/2" />

          {EXPERIENCE.map((exp, index) => (
            <div key={exp.id} className="relative">
              <ExperienceCard experience={exp} index={index} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const ExperienceCard = ({
  experience,
  index,
}: {
  experience: (typeof EXPERIENCE)[0];
  index: number;
}) => {
  const { isLoading } = usePreloader();
  return (
    // under preloader: no hidden start style so server html shows the text; remount -> reveal as before
    <motion.div
      key={isLoading ? "static" : "reveal"}
      initial={isLoading ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card
        className={cn(
          "group bg-card text-card-foreground border-border",
          "hover:border-primary/20 transition-colors duration-300",
          "shadow-sm hover:shadow-md",
        )}
      >
        <CardHeader className={cn("p-5 sm:p-6", experience.description.length > 0 && "pb-3 sm:pb-3")}>
          <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 md:grid-cols-[auto_1fr_auto]">
            <OrganizationLogo logo={experience.logo} className="row-span-2 size-14 sm:size-16" />
            <div className="space-y-1 self-center md:row-span-2">
              <CardTitle className="text-lg font-bold leading-snug tracking-tight sm:text-xl">
                {experience.title}
              </CardTitle>
              <p className="text-sm text-muted-foreground sm:text-base">
                {experience.company}
              </p>
            </div>
            <ol className="col-start-2 flex flex-col gap-2.5 md:col-start-3 md:items-end md:pt-1.5">
              {experience.periods.map((p, i) => {
                const active = p.end === "Present";
                return (
                  <li
                    key={i}
                    className={cn(
                      "relative flex items-center gap-2.5 md:flex-row-reverse font-mono text-xs",
                      active ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    <span className="relative flex size-2 shrink-0">
                      {active && (
                        <span className="absolute inset-0 rounded-full bg-emerald-500/60 motion-safe:animate-ping" />
                      )}
                      <span
                        className={cn(
                          "relative size-2 rounded-full",
                          active
                            ? "bg-emerald-500"
                            : "border border-muted-foreground/50 bg-card",
                        )}
                      />
                    </span>
                    {p.start && p.start + " – "}
                    {p.end}
                  </li>
                );
              })}
            </ol>
          </div>
        </CardHeader>
        {experience.description.length > 0 && (
          <CardContent className="space-y-4 px-5 pb-5 sm:px-6 sm:pb-6 md:pl-[6.5rem]">
            <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed sm:text-base">
              {experience.description.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {experience.skills.map((skillName) => {
                const skill = SKILLS[skillName];
                if (!skill)
                  return (
                    <Badge variant="outline" key={skillName}>
                      {skillName}
                    </Badge>
                  );
                return (
                  <Badge
                    key={skillName}
                    variant="outline"
                    className="gap-1.5 text-xs font-normal text-muted-foreground bg-secondary/30 border-transparent"
                  >
                    {/* mono until card hover -> less noise across 10+ logos */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={skill.icon}
                      style={{ backgroundColor: skill.color }}
                      alt=""
                      className="w-4 h-4 p-0.5 rounded-sm object-contain grayscale opacity-60 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                    />
                    {skill.label}
                  </Badge>
                );
              })}
            </div>
          </CardContent>
        )}
      </Card>
    </motion.div>
  );
};

export default ExperienceSection;
