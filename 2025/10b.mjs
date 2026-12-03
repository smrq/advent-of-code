import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`[] (0,1) (0,2) (1,2) {2,2,2}`
	), 3,

	parseInput(
		`[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
[...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}`
	), 33
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

// https://www.reddit.com/r/adventofcode/comments/1pk87hl/2025_day_10_part_2_bifurcate_your_way_to_victory/

function run(input) {
	return L.sum(input.map(({joltages, buttons}, i) => {
		const parityDict = makeParityDictionary(buttons);
		return solve(joltages, buttons, parityDict);
	}));
}

function makeParityDictionary(buttons) {
	const buttonFields = buttons.map(b => toBitField(b));
	const joltageCount = Math.max(...buttons.map(b => Math.max(...b)))+1;

	const dict = new Map();
	for (let field = 0n; field < 2n**BigInt(buttons.length); ++field) {
		let parity = 0n;
		let increments = [...Array(joltageCount)].fill(0);
		let pressCount = 0;
		for (let b of fromBitField(field)) {
			parity ^= buttonFields[b];
			for (let i of buttons[b]) {
				++increments[i];
			}
			++pressCount;
		}
		dict.getOrInsert(parity, []).push({ increments, pressCount });
	}

	return dict;
}

function solve(joltages, buttons, parityDict) {
	if (joltages.every(j => j === 0)) return 0;
	const parity = toBitField(L.findIndexAll(joltages, j => j % 2 === 1));
	const partialSolutions = parityDict.getOrInsert(parity, []);
	return Math.min(...partialSolutions.map(({ increments, pressCount }) => {
		const next = joltages.map((j, i) => (j - increments[i]) / 2);
		if (next.some(j => j < 0)) return Infinity;
		return pressCount + 2*solve(next, buttons, parityDict);
	}));
}

function toBitField(ns) {
	let result = 0n;
	for (let n of ns) {
		result |= 1n << BigInt(n);
	}
	return result;
}

function* fromBitField(field) {
	let i = 0;
	while (field > 0n) {
		if (field & 1n) yield i;
		field = field >> 1n;
		++i;
	}
}

function parseInput(str) {
	return str.trim().split('\n').map(line => {
		const match = /\[(.*)\] (\(.*\)) \{(.*)\}/.exec(line);
		let [_, lights, buttons, joltages] = match;
		lights = lights.split('').map((c, i) => c === '#' ? i : null).filter(n => n != null);
		buttons = buttons.split(' ').map(button => button.slice(1, -1).split(',').map(n => parseInt(n, 10)));
		joltages = joltages.split(',').map(n => parseInt(n, 10));
		return { lights, buttons, joltages };
	});
}
