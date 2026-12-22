// One visual line weight for every line icon on the site: 2 px at 56 px, and the same ratio at other sizes.
// Matches the thin, even lines of the home PNG icons. Rule is written in docs/claude/ui-patterns.md → Icon style.
export const LINE_ICON_SIZE = 56;

const STROKE_DIVISOR = 28;

/** Visual stroke in px for an icon of this size (2 px at 56 px). */
export function lineStrokePx(size: number): number {
    return size / STROKE_DIVISOR;
}

/**
 * Tabler icons draw on a 24-unit grid and scale with the icon, so one fixed prop gives the same ratio at any size:
 * 24 / 28 units = 2 px at 56 px.
 */
export const TABLER_STROKE = 24 / STROKE_DIVISOR;
