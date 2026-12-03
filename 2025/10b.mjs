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

function run(input) {
	return L.sum(input.map((machine, i) => {
		const x = score(machine);
		L.D(`Finished machine ${i+1}/${input.length} with score ${x}`);
		return x;
	}));
}

// https://www.reddit.com/r/adventofcode/comments/1pk87hl/2025_day_10_part_2_bifurcate_your_way_to_victory/
function score({ joltages, buttons }) {
	if (joltages.every(j => j === 0)) { return 0; }

	const lights = joltages.map((j, i) => j % 2 === 1 ? i : null).filter(i => i !== null);
	const remaining = joltages.map(j => j - (j % 2));

	const oddSolutions = [...solve1({ lights, buttons })];

	return Math.min(...oddSolutions.map(([field, presses]) => {
		if (presses === Infinity) return Infinity;

		let remaining = [...joltages];
		for (let i = 0n; i < BigInt(buttons.length); ++i) {
			if (field & (1n<<i)) {
				for (let x of buttons[i]) {
					--remaining[x];
					if (remaining[x] < 0) return Infinity;
				}
			}
		}
		remaining = remaining.map(n => n / 2);
		return 2 * score({ joltages: remaining, buttons }) + presses;
	}));
}

function* solve1({ lights, buttons }) {
	lights = toBitField(lights);
	buttons = buttons.map(button => toBitField(button));

	for (let field = 0n; field < (2n**BigInt(buttons.length)); ++field) {
		let result = 0n;
		let bitcount = 0;
		for (let i = 0n; i < BigInt(buttons.length); ++i) {
			if (field & (1n<<i)) {
				result ^= buttons[i];
				++bitcount;
			}
		}
		if (result === lights) {
			yield [field, bitcount];
		}
	}
}

function score1({ lights, buttons }) {
	lights = toBitField(lights);
	buttons = buttons.map(button => toBitField(button));

	const path = L.astar2({
		start: 0n,
		goal: state => state === lights,
		neighbors: state => buttons.map(b => [state ^ b, 1]),
	});

	return path?.cost ?? Infinity;
}

function toBitField(ns) {
	let result = 0n;
	for (let n of ns) {
		result |= 1n << BigInt(n);
	}
	return result;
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
