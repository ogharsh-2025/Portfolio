import { usePerfProfile } from "@/hooks/use-perf-profile";
import { useSceneStatus } from "@/lib/scene-health";
import { SKILLS } from "@/data/constants";
import { File } from "lucide-react";
import { Button } from "../ui/button";
import { Tooltip, TooltipTrigger, TooltipContent } from "../ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";

export default function HeroSection() {
  const { disable3D } = usePerfProfile();
  const scene = useSceneStatus();
  const { isLoading } = usePreloader();
  const reveal = (delay: number, child: React.JSX.Element) =>
    isLoading ? <div>{child}</div> : <BlurIn delay={delay}>{child}</BlurIn>;
  const resume = (
    <Button className="w-full gap-2" asChild>
      <a href="/resume" target="_blank" rel="noopener">
        <File size={20} />
        Resume
      </a>
    </Button>
  );
  return (
    <SectionWrapper
      id="hero"
      className="relative w-full h-[100svh] min-h-[540px]"
    >
      <div className="grid md:grid-cols-2 h-full">
        <div className="relative z-[2] flex flex-col justify-start md:justify-center items-center md:items-start pt-[max(80px,12svh)] md:pt-0 md:pl-[7vw]">
          <div className="flex flex-col">
            {reveal(
              0.7,
              <p className="font-medium text-slate-500 dark:text-zinc-400 sm:text-xl">
                Hi, I am
              </p>,
            )}
            {reveal(
              1,
              <Tooltip delayDuration={300}>
                <TooltipTrigger asChild>
                  <h1 className="-ml-[.05em] font-display text-[clamp(2.5rem,14.7vw,5rem)] md:text-[min(7.1vw,14vh)] font-bold leading-[1.06] tracking-tight cursor-default">
                    {config.author.split(" ").map((part) => (
                      <span key={part} className="block">
                        {part}{" "}
                      </span>
                    ))}
                  </h1>
                </TooltipTrigger>
                <TooltipContent>There’s a surprise in DevTools.</TooltipContent>
              </Tooltip>,
            )}
            {reveal(
              1.2,
              <p className="mt-3 text-lg md:text-xl font-medium text-slate-600 dark:text-zinc-400">
                {config.tagline}
              </p>,
            )}
            <div className="mt-6 flex flex-col gap-3 w-fit">
              {isLoading ? (
                resume
              ) : (
                <BoxReveal delay={2} width="100%">
                  {resume}
                </BoxReveal>
              )}
              <div className="flex gap-3 items-center">
                <Button variant="outline" asChild>
                  <a href="#contact">Hire Me</a>
                </Button>
                <SocialMediaButtons compact />
              </div>
            </div>
          </div>
        </div>
        {(disable3D || scene === "failed") && (
          <div
            aria-hidden
            className="absolute inset-x-0 top-[58%] md:static md:flex md:items-center md:justify-center"
          >
            <div className="mx-auto w-[60vw] max-w-[440px] md:w-[34vw] grid grid-cols-6 p-[2%] gap-[1.5%] bg-zinc-900 rounded-xl shadow-2xl [transform:perspective(800px)_rotateX(36deg)_rotateZ(-18deg)]">
              {Object.values(SKILLS).map((skill) => (
                <i
                  className="aspect-square rounded-[18%] bg-center bg-no-repeat shadow-md"
                  key={skill.name}
                  style={{
                    backgroundColor: skill.color,
                    backgroundImage: "url(" + skill.icon + ")",
                    backgroundSize: "56%",
                    boxShadow: "inset 0 -5px 0 #0003",
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
}
