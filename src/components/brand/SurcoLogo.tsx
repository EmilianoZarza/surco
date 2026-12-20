import Link from "next/link";

interface SurcoLogoProps {
  size?: "sm" | "md" | "lg";
  tone?: "dark" | "light";
  showSubtitle?: boolean;
  href?: string;
}

const SIZE_MAP = {
  sm: { icon: 28, text: "text-lg" },
  md: { icon: 32, text: "text-xl" },
  lg: { icon: 40, text: "text-2xl" },
} as const;

export function SurcoLogo({
  size = "md",
  tone = "dark",
  showSubtitle = false,
  href = "/",
}: SurcoLogoProps) {
  const { icon, text } = SIZE_MAP[size];
  const textColor = tone === "light" ? "text-white" : "text-[#111814]";
  const subColor = tone === "light" ? "text-emerald-100/80" : "text-[#4B5563]";

  const content = (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/surco-mark.svg"
        width={icon}
        height={icon}
        alt="Surco"
        className="shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-plus-jakarta-sans)] font-bold tracking-[0.04em] lowercase ${text} ${textColor}`}
        >
          surco
        </span>
        {showSubtitle && (
          <span className={`mt-0.5 text-[11px] font-medium ${subColor}`}>
            Sistema operativo del campo
          </span>
        )}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
}
