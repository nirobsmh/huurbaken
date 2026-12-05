type Props = {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  /** "dark" for navy sections: switches the eyebrow to Ember and the text to Sand. */
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

/** Eyebrow + h2 + optional lead. The h2 gets `id` so the section can use aria-labelledby. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  tone = "light",
  align = "left",
  className = "",
}: Props) {
  const dark = tone === "dark";
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      <p
        className={`text-sm font-semibold tracking-wide uppercase ${dark ? "text-ember" : "text-brick"}`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${dark ? "text-white" : ""}`}
      >
        {title}
      </h2>
      {lead ? (
        <p className={`mt-4 text-lg text-pretty ${dark ? "text-sand/75" : "text-slate"}`}>{lead}</p>
      ) : null}
    </div>
  );
}
