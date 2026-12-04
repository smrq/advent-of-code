import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`svr: aaa bbb
aaa: fft
fft: ccc
bbb: tty
tty: ccc
ccc: ddd eee
ddd: hub
hub: fff
eee: dac
dac: fff
fff: ggg hhh
ggg: out
hhh: out`
	), 2
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	const inverted = invertGraph(input);
	const solve = L.memo((goal, fft, dac) => {
		if (goal === 'svr') return fft && dac ? 1 : 0;
		if (goal === 'fft') fft = true;
		if (goal === 'dac') dac = true;
		const sources = inverted.get(goal) ?? [];
		return L.sum(sources.map(source => solve(source, fft, dac)));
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
