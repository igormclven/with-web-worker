// https://stackoverflow.com/a/39575124
export default function pi(n: number): number {
  let value = 0;

  for (let i = 1; i <= n; i += 4) {
    value += 1 / i - 1 / (i + 2);
  }

  return 4 * value;
}
