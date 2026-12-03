import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(`obbvb`), 16,
	parseInput(`roygbv`), 11,
	parseInput(`vbgyor`), 30,
	parseInput(`vvvvvv`), 35,
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	return input.reduce((acc, next, i, arr) => {
		const prev = arr[i-1] ?? 0;
		return acc + distance(prev, next);
	}, 0);
}

function distance(i, j) {	
	if (j <= i) j += 6;
	return j - i;
}

function parseInput(str) {
	const pattern = 'roygbv';
	return str.trim().split('').map(x => pattern.indexOf(x));
}
