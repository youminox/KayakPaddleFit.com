interface SplitHeadingProps {
  text: string;
  accent?: { text: string; className?: string };
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export default function SplitHeading({
  text,
  accent,
  className = "",
  as: Tag = "h2",
}: SplitHeadingProps) {
  return (
    <Tag className={className} data-reveal>
      {text}{" "}
      {accent && <span className={accent.className || "text-[#0284c7]"}>{accent.text}</span>}
    </Tag>
  );
}
