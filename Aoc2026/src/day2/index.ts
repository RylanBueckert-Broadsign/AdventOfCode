import { readFileAsString } from '@/utils/file';

const stations = 'roygbvroygbv';
export async function day2() {
  const program = await readFileAsString(
    new URL('./input.txt', import.meta.url),
  );

  part1();
  part2();

  function part1() {
    console.log('Part 1:');
    const sequence = 'r' + program;
    let distance = 0;

    for (let i = 0; i < sequence.length - 1; i++) {
      distance += distanceBetween(sequence[i], sequence[i + 1]);
    }

    console.log(distance);
  }

  function part2() {
    console.log('Part 2:');

    const instructionCounts = Array.from(program).reduce<
      Record<string, number>
    >((counts, instruction) => {
      counts[instruction] = (counts[instruction] || 0) + 1;
      return counts;
    }, {});

    let distance = 0;
    let currentPosition = 'r';
    while (Object.values(instructionCounts).some((count) => count > 0)) {
      const nextPosition = longestAvailableDistance(
        instructionCounts,
        currentPosition,
      );
      distance += distanceBetween(currentPosition, nextPosition);
      instructionCounts[nextPosition]--;
      currentPosition = nextPosition;
    }

    console.log(distance);
  }
}

function distanceBetween(start: string, end: string) {
  const startIndex = stations.indexOf(start);
  const endIndex = stations.indexOf(end, startIndex + 1);

  return endIndex - startIndex;
}

function longestAvailableDistance(
  instructionCounts: Partial<Record<string, number>>,
  start: string,
) {
  let pos = stations.lastIndexOf(start);
  while ((instructionCounts[stations[pos]] ?? 0) < 1) {
    pos--;
  }

  return stations[pos];
}
