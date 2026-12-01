import * as fs from "node:fs";

const input = fs.readFileSync("input.txt", "utf-8");

const ids: number[] = input
  .trim()
  .split(/\s+/)
  .map(Number);

// Count these bitches
const frequency = new Map<number, number>();

for (const id of ids) {
  frequency.set(id, (frequency.get(id) ?? 0) + 1);
}

// highest first
const sortedIds = [...frequency.entries()]
.sort(
  (a, b) => b[1] - a[1]
);
// for part 2 reversing the sorting order does the trick
// .sort((a, b) => a[1] - b[1]);

const top = sortedIds.slice(0, 3);

// Multiplying the top three
const answer = top.reduce(
  (product, [id]) => product * id,
  1
);

//still as key value pairs
console.log("The usual suspects:", top);
console.log("Answer:", answer);
