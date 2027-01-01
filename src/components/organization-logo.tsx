import Image from "next/image";
import { cn } from "@/lib/utils";

// Some supplied wordmarks have generous margins. Fit them optically while
// keeping the original artwork and its aspect ratio.
const framing: Record<string, string> = {
  abhikalp: "p-1",
  bbdniit: "p-1.5",
  deloitte: "p-1 bg-[#f8f8f3]",
  geeksforgeeks: "scale-[1.15]",
  grastech: "p-0.5",
  utkarsh: "p-1",
  google: "p-2",
  microsoft: "p-2",
  anthropic: "scale-[1.55]",
  cisco: "scale-[1.85]",
  ibm: "scale-[1.85]",
  oracle: "p-1",
  esummit: "scale-[1.7]",
  tsummit: "scale-[1.2]",
};

export function OrganizationLogo({ logo, className }: { logo: string; className?: string }) {
  return (
    <span
      className={cn(
        "relative block size-14 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-inset ring-black/5",
        logo === "abhikalp" && "bg-slate-900 ring-white/10",
        className,
      )}
    >
      <Image
        src={`/assets/organizations/${logo}.${logo === "microsoft" ? "svg" : "webp"}`}
        alt=""
        fill
        unoptimized
        className={cn("object-contain", framing[logo])}
      />
    </span>
  );
}
