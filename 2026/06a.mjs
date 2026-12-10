import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`
	), 6
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	bidirectionalize(input);
	
	const corners = [...input.entries()].filter(entry => entry[1].size === 2).map(entry => entry[0]);
	
	let working = new Set(corners);
	let visited = new Set(corners);
	do {
		let next = new Set();
		for (let v of working) {
			for (let neighbor of input.get(v)) {
				if (!visited.has(neighbor)) {
					next.add(neighbor);
					visited.add(neighbor);
				}
			}
		}
		working = next;
	} while (working.size > 1);
	return parseInt([...working][0], 10);
}

function bidirectionalize(map) {
	for (let [k, vs] of map.entries()) {
		for (let v of vs) {
			map.getOrInsert(v, new Set()).add(k);
		}
	}
}

function parseInput(str) {
	return new Map(str.trim().split('\n').map(line => {
		let [source, dests] = line.split('-');
		dests = new Set(dests.split(','));
		return [source, dests];
	}));
}
