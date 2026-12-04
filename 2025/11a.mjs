import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`aaa: you hhh
you: bbb ccc
bbb: ddd eee
ccc: ddd eee fff
ddd: ggg
eee: out
fff: out
ggg: out
hhh: ccc fff iii
iii: out`
	), 5
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	const inverted = invertGraph(input);
	const solve = L.memo(goal => {
		if (goal === 'you') return 1;
		const sources = inverted.get(goal) ?? [];
		return L.sum(sources.map(source => solve(source)));
	});
	return solve('out');

}

function parseInput(str) {
	return new Map(str.trim().split('\n').map(line => {
		let [input, outputs] = line.split(': ');
		outputs = outputs.split(' ');
		return [input, outputs];
	}));	
}

function invertGraph(graph) {
	const result = new Map();
	for (let [k, v] of graph.entries()) {
		for (let x of v) {
			result.getOrInsert(x, []).push(k);
		}
	}
	return result;
}
