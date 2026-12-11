import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`Seed: abcde
Password start: 60
Password length: 8`
	), 'edebcaac'
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run({ start, len, seed }) {
	start += 100000000000000;
	let str = '';
	for (let n = start - 1; n < start + len - 1; ++n) {
		str += getNthCharacter(seed, n);
	}
	return str;
}

function getNthCharacter(seed, n) {
	if (n < seed.length) return seed[n];

	// distance past the seed
	const extension = n - seed.length;

	// index of first triangular number <= ext
	const ti = Math.floor((Math.sqrt(1 + 8*extension) - 1) / 2);

	// first triangular number <= ext
	const t = (ti * (ti+1)) / 2;

	// index within the sequence for this triangular number (reversed)
	let subindex = ti - (extension - t);

	return getNthCharacter(seed, subindex + ti);
}

function parseInput(str) {
	let [seed, start, len] = str.trim().split('\n').map(line => line.split(': ')[1]);
	start = parseInt(start, 10);
	len = parseInt(len, 10);
	return { seed, start, len };
}
