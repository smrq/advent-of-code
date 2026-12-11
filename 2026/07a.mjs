import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`
	), '10185,13797'
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	const result = evaluate(input, 'SHOVEL');
	return result.join(',');
}

function evaluate(map, key) {
	const instruction = map.get(key);
	switch (instruction.type) {
		case 'coord':
			return instruction.value;
		case 'offset': {
			const [dx, dy, a] = instruction.value;
			const aCoord = evaluate(map, a);
			const result = [aCoord[0]+dx, aCoord[1]+dy];
			map.set(key, { type: 'coord', value: result });
			return result;
		}
		case 'midpoint': {
			const [a, b] = instruction.value;
			const aCoord = evaluate(map, a);
			const bCoord = evaluate(map, b);
			const result = [
				(aCoord[0] + bCoord[0]) / 2,
				(aCoord[1] + bCoord[1]) / 2
			];
			map.set(key, { type: 'coord', value: result });
			return result;
		}
		default:
			throw new Error('invalid instruction ' + instruction);
	}
}

function parseInput(str) {
	return new Map(str.trim().split('\n').map(line => {
		let [name, text] = line.split(' is ');

		let instruction;
		let match;
		if (match = /^at (\d+),(\d+)$/.exec(text)) {
			instruction = {
				type: 'coord',
				value: [
					parseInt(match[1], 10),
					parseInt(match[2], 10),
				],
			};
		} else if (match = /^between (\w+) and (\w+)$/.exec(text)) {
			instruction = {
				type: 'midpoint',
				value: [match[1], match[2]],
			};
		} else if (match = /^([-+]\d+),([-+]\d+) from (\w+)$/.exec(text)) {
			instruction = {
				type: 'offset',
				value: [
					parseInt(match[1], 10),
					parseInt(match[2], 10),
					match[3],
				],
			};
		} else {
			throw new Error('invalid instruction ' + line);
		}
		return [name, instruction];
	}));
}
