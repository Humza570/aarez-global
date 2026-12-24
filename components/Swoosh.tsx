/* The sweeping stroke through the "A" of the logo, used as the edge between sections.
   "from" names the background of the section above, which the curve carries down. */
export default function Swoosh({ from }: { from: "photo" | "royal" | "white" | "night" }) {
  return (
    <svg className={`swoosh swoosh-${from}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="swoosh-fill" d="M0 0H1440V14C1080 20 620 92 0 62Z" />
      <path className="swoosh-stroke" d="M0 62C620 92 1080 20 1440 14C1090 34 640 108 0 66Z" />
    </svg>
  );
}
