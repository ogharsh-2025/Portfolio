"use client";
import {
  SiGithub,
  SiInstagram,
  SiLinkedin,
  SiX,
  SiLeetcode,
} from "react-icons/si";
import { config } from "@/data/config";
import { Button } from "../ui/button";
const links = [
  ["GitHub", config.social.github, SiGithub],
  ["LinkedIn", config.social.linkedin, SiLinkedin],
  ["X", config.social.twitter, SiX],
  ["Instagram", config.social.instagram, SiInstagram],
  ["LeetCode", config.social.leetcode, SiLeetcode],
] as const;
export default function SocialMediaButtons({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div className="flex gap-1.5 items-center z-10">
      {links.slice(0, compact ? 3 : 5).map(([name, url, Icon]) => (
        <Button
          key={name}
          size="icon"
          variant={compact ? "outline" : "ghost"}
          asChild
        >
          <a
            href={url}
            aria-label={name}
            title={name}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon size={20} />
          </a>
        </Button>
      ))}
    </div>
  );
}
