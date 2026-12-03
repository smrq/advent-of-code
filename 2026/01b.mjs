import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`
	), 193050
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	const frequencies = new Map();

	for (let value of input) {
		const n = frequencies.getOrInsert(value, 0);
		frequencies.set(value, n + 1);
	}

	const sorted = [...frequencies.entries()]
		.sort((a, b) => a[1] - b[1]);

	return L.product(sorted.slice(0, 3).map(entry => entry[0]));
}

function parseInput(str) {
	return L.autoparse(str);
}
