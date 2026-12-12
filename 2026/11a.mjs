import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`
	), '3545'
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	let acc = 2026n;

	for (let inst of input) {
		if (inst.comparator && !compares(inst.comparator, acc, inst.comparison)) continue;
		acc = apply(inst.op, acc, inst.value);
	}

	return acc.toString();
}

function apply(op, acc, value) {
	switch (op) {
		case 'increment':
			return acc + value;
		case 'subtract':
			return value - acc;
		default:
			throw new Error('invalid operation');
	}
}

function compares(comparator, a, b) {
	switch (comparator) {
		case '<': return a < b;
		case '>': return a > b;
		default: throw new Error('invalid comparator');
	}
}

function parseInput(str) {
	return str.trim().split('\n').map(line => {
		let op, value, comparator, comparison;

		let match;
		if (match = /^acc = acc \+ ([-0-9]+)/.exec(line)) {
			op = 'increment';
			value = BigInt(match[1]);
		}
		else if (match = /^acc = ([-0-9]+) - acc/.exec(line)) {
			op = 'subtract';
			value = BigInt(match[1]);
		}

		if (match = /if acc ([<>]) ([-0-9]+)$/.exec(line)) {
			comparator = match[1];
			comparison = BigInt(match[2]);
		}

		return { op, value, comparator, comparison };
	});

	return L.autoparse(str);
}
