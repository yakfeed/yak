// The ladder's rungs: one way to write them, so the SDK's notification words, the CLI and the MCP
// server say the same thing.

/** A rung as two hex digits ("0x02"), from a number or the string a notification's data carries. */
export function rungHex(rung: number | string): string {
  return `0x${Number(rung).toString(16).padStart(2, "0")}`;
}

/** "0x02 Merge Conflict Survivor", or "0x02" while yakfeed hides rung names (`rungName` null). */
export function rungLabel(a: { rung: number; rungName: string | null }): string {
  return `${rungHex(a.rung)}${a.rungName ? ` ${a.rungName}` : ""}`;
}
