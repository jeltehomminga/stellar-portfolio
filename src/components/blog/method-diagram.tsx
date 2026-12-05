const steps = [
  ["1 · Find", "a small bug I hit"],
  ["2 · Repro", "reruns in a minute"],
  ["3 · Control", "proves the cause"],
  ["4 · Short PR", "plain words, CLA first"],
  ["5 · Review", "answer every comment"],
  ["Merged", "then the next one"],
] as const

const isLast = (i: number) => i === steps.length - 1

const ariaLabel =
  "How I contribute upstream, as a loop: find a small bug I hit, build a repro that reruns in a minute, add a control that proves the cause, open a short pull request in plain words with the CLA signed first, answer every review comment, merged, then the next one."

/** Wide boxes snake: steps 1–3 left to right on top, 4–6 right to left below, so Merged sits under Find. */
const COLUMNS = [40, 330, 620]
const ROWS = [40, 224]
const wideBox = (i: number) => ({ x: COLUMNS[i < 3 ? i : 5 - i], y: ROWS[i < 3 ? 0 : 1] })

const wideArrows = ["M284 88 H326", "M574 88 H616", "M740 140 V220", "M616 272 H574", "M326 272 H284"]

/** Tablets and up: the loop in two rows of three. */
const WideDiagram = () => (
  <svg
    viewBox="0 0 900 360"
    role="img"
    aria-label={ariaLabel}
    className="hidden h-auto w-full rounded-[var(--radius)] border border-rule bg-paper font-sans md:block"
  >
    <defs>
      <marker id="method-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0 L10 5 L0 10 z" className="fill-ink-faint" />
      </marker>
    </defs>
    {steps.map(([title, sub], i) => {
      const { x, y } = wideBox(i)
      return (
        <g key={title}>
          <rect
            x={x}
            y={y}
            width="240"
            height="96"
            rx="8"
            className={isLast(i) ? "fill-accent" : "fill-paper-raised stroke-rule"}
            strokeWidth="1.5"
          />
          <text x={x + 20} y={y + 40} fontSize="22" fontWeight="600" className={isLast(i) ? "fill-accent-ink" : "fill-ink"}>
            {title}
          </text>
          <text x={x + 20} y={y + 70} fontSize="16" className={isLast(i) ? "fill-accent-ink opacity-80" : "fill-ink-muted"}>
            {sub}
          </text>
        </g>
      )
    })}
    <g className="fill-none stroke-ink-faint" strokeWidth="1.75" markerEnd="url(#method-arrow)">
      {wideArrows.map((d) => (
        <path key={d} d={d} />
      ))}
      <path d="M160 220 V140" strokeDasharray="5 5" />
    </g>
  </svg>
)

/** Top of row i in the tall diagram: 52 px boxes with a 20 px gap for the arrow. */
const rowY = (i: number) => 16 + i * 72

/** Phones: the same loop in one column, drawn about 1:1 so the labels stay readable. */
const TallDiagram = () => (
  <svg
    viewBox="0 0 360 444"
    role="img"
    aria-label={ariaLabel}
    className="mx-auto block h-auto w-full max-w-sm rounded-[var(--radius)] border border-rule bg-paper font-sans md:hidden"
  >
    <defs>
      <marker id="method-arrow-tall" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0 L10 5 L0 10 z" className="fill-ink-faint" />
      </marker>
    </defs>
    {steps.map(([title, sub], i) => (
      <g key={title}>
        <rect
          x="20"
          y={rowY(i)}
          width="296"
          height="52"
          rx="8"
          className={isLast(i) ? "fill-accent" : "fill-paper-raised stroke-rule"}
          strokeWidth="1.5"
        />
        <text x="36" y={rowY(i) + 22} fontSize="15" fontWeight="600" className={isLast(i) ? "fill-accent-ink" : "fill-ink"}>
          {title}
        </text>
        <text x="36" y={rowY(i) + 41} fontSize="12" className={isLast(i) ? "fill-accent-ink opacity-80" : "fill-ink-muted"}>
          {sub}
        </text>
      </g>
    ))}
    <g className="fill-none stroke-ink-faint" strokeWidth="1.75" markerEnd="url(#method-arrow-tall)">
      {steps.slice(0, -1).map(([title], i) => (
        <path key={title} d={`M168 ${rowY(i) + 52} V${rowY(i + 1) - 4}`} />
      ))}
      <path d={`M320 ${rowY(5) + 26} H340 V${rowY(0) + 26} H320`} strokeDasharray="5 5" />
    </g>
  </svg>
)

/** How I contribute upstream: a six-step loop, drawn in the site's colour tokens so it follows the theme. */
export const MethodDiagram = () => (
  <>
    <WideDiagram />
    <TallDiagram />
  </>
)
