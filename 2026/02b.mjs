import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(`rybryb`), 32,
	parseInput(`vrvbvg`), 33,
	parseInput(`groovyyoyo`), 55,
	parseInput(`roygbvroygbvroygbv`), 103,
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	input.sort((a, b) => (b === 0 ? 7 : b) - (a === 0 ? 7 : a));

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
