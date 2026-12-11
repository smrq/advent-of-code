import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`Seed: abcde
Password start: 60
Password length: 8`
	), 'dceacbed'
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run({ start, len, seed }) {
	let str = seed;
	for (let n = 0; str.length < start + len; ++n) {
		str = extend(str, n);
	}
	return str.slice(start-1, start-1 + len);
}

function extend(str, n) {
	return str + str.slice(n, 2*n+1).split('').reverse().join('');
}

function parseInput(str) {
	let [seed, start, len] = str.trim().split('\n').map(line => line.split(': ')[1]);
	start = parseInt(start, 10);
	len = parseInt(len, 10);
	return { seed, start, len };
}
