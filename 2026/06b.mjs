import * as L from '../lib.mjs';

await L.runTests(args => run(...args), [
	[parseInput(
		`7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`
	), [[11,20], [10,22], [12,20]], '7'], '12,22'
]);

const input = parseInput(L.getRawInput());
console.log(run(input, [[47,30], [29,59], [56,35]], '2026'));

function run(input, keypoints, target) {
	bidirectionalize(input);
	const coordinates = generateCoordinates(input);
	return transform(
		[
			coordinates.get('1'),
			coordinates.get('2'),
			coordinates.get('3'),
		],
		keypoints,
		coordinates.get(target),
	).join(',');
}

function bidirectionalize(map) {
	for (let [k, vs] of map.entries()) {
		for (let v of vs) {
			map.getOrInsert(v, new Set()).add(k);
		}
	}
}

function generateCoordinates(input) {
	const corner = [...input.entries()].find(entry => entry[1].size === 2)[0];
	const coordinates = new Map([[corner, [0, 0]]]);
	
	let x = 0;
	let xNeighbor = corner;
	do {
		++x;
		xNeighbor = [...input.get(xNeighbor)].find(v => !coordinates.has(v) && input.get(v).size < 4);
		coordinates.set(xNeighbor, [x, 0]);
	} while (input.get(xNeighbor).size > 2);
	let y = 0;
	let row = [...coordinates.keys()];
	do {
		const nextRow = [];
		++y;
		for (let node of row) {
			const x = coordinates.get(node)[0];
			const yNeighbor = [...input.get(node)].find(v => !coordinates.has(v));
			if (!yNeighbor) break;
			coordinates.set(yNeighbor, [x, y]);
			nextRow.push(yNeighbor);
		}
		row = nextRow;
	} while (row.length);

	return coordinates;
}

function transform(as, bs, c) {
	// vectors in basis A
	const a1 = L.arraySubtract(as[1], as[0]);
	const a2 = L.arraySubtract(as[2], as[0]);

	// vectors in basis B
	const b1 = L.arraySubtract(bs[1], bs[0]);
	const b2 = L.arraySubtract(bs[2], bs[0]);

	// target vector in basis A
	const va = L.arraySubtract(c, as[0]);

	// target vector in basis B
	const vb = L.arrayAdd(
		L.arrayScale(
			L.arrayAdd(
				L.arrayScale(b1, L.determinant2d([va, a2])),
				L.arrayScale(b2, L.determinant2d([a1, va]))
			),
			1 / L.determinant2d([a1, a2])
		),
		bs[0],
	);

	return vb;
}

function parseInput(str) {
	return new Map(str.trim().split('\n').map(line => {
		let [source, dests] = line.split('-');
		dests = new Set(dests.split(','));
		return [source, dests];
	}));
}
