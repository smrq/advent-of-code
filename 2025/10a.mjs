import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
[...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}`
	), 7
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	return L.sum(input.map(machine => score(machine)));
}

function score(machine) {
	let { lights, buttons } = machine;
	
	lights = toBitField(lights);
	buttons = buttons.map(button => toBitField(button));

	const path = L.astar2({
		start: 0n,
		goal: state => state === lights,
		neighbors: state => buttons.map(b => [state ^ b, 1]),
	});

	return path.cost;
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

