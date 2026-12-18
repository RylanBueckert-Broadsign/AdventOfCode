import { PathLike } from 'node:fs';
import { readFile } from 'node:fs/promises';

export async function readFileAsString(path: PathLike) {
  return (await readFile(path, 'utf8')).trim();
}

export async function readFileAsLines(path: PathLike) {
  const input = await readFileAsString(path);
  return input.split(/\r?\n/);
}
