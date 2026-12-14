import { readFile } from "node:fs/promises";

export async function day1() {
  console.log("Day 1:");
  const input = await readFile(new URL("./input.txt", import.meta.url), "utf8");

  const lines = input.trim().split(/\r?\n/);
  const ids = lines.map((line) => Number.parseInt(line));

  const counts = new Map<number, number>();
  for (const id of ids) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }

  // Part 1
  console.log("Part 1:");
  console.log(getResult(counts, ([, countA], [, countB]) => countB - countA));

  // Part 1
  console.log("Part 2:");
  console.log(getResult(counts, ([, countA], [, countB]) => countA - countB));
}

function getResult(
  counts: Map<number, number>,
  sortFn: (a: [number, number], b: [number, number]) => number,
) {
  const sortedIds = [...counts].sort(sortFn);
  return sortedIds[0][0] * sortedIds[1][0] * sortedIds[2][0];
}
