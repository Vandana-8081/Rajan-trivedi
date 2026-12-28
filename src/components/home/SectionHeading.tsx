import { Reveal } from "@/components/home/motion";

export default function SectionHeading({
  title,
  description,
  dark = false,
  center = false,
}: {
  title: string;
  description?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "max-w-2xl mx-auto text-center" : "max-w-2xl"}>
      <h2 className={`font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.4] sm:leading-[1.4] lg:leading-[1.4] ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${dark ? "text-white/75" : "text-ink-soft"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
