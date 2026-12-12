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
	), '40'
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	let ranges = [
		{ start: 2026n, end: 2026n },
	];

	for (let inst of input.reverse()) {
		if (inst.comparator) {
			const postRanges = ranges;
			const preRanges = ranges.map(range => reverseApply(inst.op, range, inst.value));
			ranges = mergeRanges([
				...partitionByComparator(preRanges, inst.comparator, inst.comparison).successes,
				...partitionByComparator(postRanges, inst.comparator, inst.comparison).failures,
			]);
		} else {
			ranges = ranges.map(range => reverseApply(inst.op, range, inst.value));
		}
	}
	
	return L.sum(ranges.map(rangeSize)).toString();
}

function compares(comparator, a, b) {
	switch (comparator) {
		case '<': return a < b;
		case '>': return a > b;
		default: throw new Error('invalid comparator');
	}
}

function reverseApply(op, range, value) {
	switch (op) {
		case 'increment':
			return { start: range.start - value, end: range.end - value };
		case 'subtract':
			return { start: value - range.end, end: value - range.start };
		default:
			throw new Error('invalid operation');
	}
}

function rangeSize(range) {
	return range.end - range.start + 1n;
}

function partitionByComparator(ranges, comparator, comparison) {
	const successes = [];
	const failures = [];

	for (let range of ranges) {
		const startCompares = compares(comparator, range.start, comparison);
		const endCompares = compares(comparator, range.end, comparison);
		if (startCompares && endCompares) {
			successes.push(range);
		}
		else if (!startCompares && !endCompares) {
			failures.push(range);
		}
		else if (startCompares) {
			successes.push({ start: range.start, end: comparison - 1n });
			failures.push({ start: comparison, end: range.end });
		}
		else if (endCompares) {
			failures.push({ start: range.start, end: comparison });
			successes.push({ start: comparison + 1n, end: range.end });
		}
	}
	
	return { successes, failures };
}

function mergeRanges(ranges) {
	ranges.sort((a, b) => {
		const cmp = a.start - b.start;
		return cmp < 0n ? -1 :
			cmp > 0n ? 1 :
			0;
	});

	let i = 0;
	while (i < ranges.length - 1) {
		const a = ranges[i];
		const b = ranges[i+1];

		if (b.start <= a.end + 1n) {
			a.end = b.end > a.end ? b.end : a.end;
			ranges.splice(i+1, 1);
		} else {
			++i;
		}
	}

	return ranges;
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

		return { line, op, value, comparator, comparison };
	});

	return L.autoparse(str);
}
