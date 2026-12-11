import * as L from '../lib.mjs';

const traceTypes = {
	'|': { n: true, s: true, w: false, e: false },
	'-': { n: false, s: false, w: true, e: true },
	'F': { n: false, s: true, w: false, e: true },
	'7': { n: false, s: true, w: true, e: false },
	'L': { n: true, s: false, w: false, e: true },
	'J': { n: true, s: false, w: true, e: false },
};
const connectionTypes = {
	'#': { n: false, s: false, w: false, e: false },
	'.': { n: null, s: null, w: null, e: null },
	...traceTypes,
};

await L.runTests(args => run(args), [
	parseInput(
`F-7
|#|
L-J`
	), 50104,
	parseInput(
`...#..
......
F...F.
L..7..
......
...#..`
	), 662985,
	parseInput(
`..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`
	), 2663193,
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(grid) {
	reconstruct(grid);
	return score(grid);
}

function reconstruct(grid) {
	let updated;
	do {
		updated = false;
		for (let row = 0; row < grid.length; ++row) {
			for (let col = 0; col < grid[row].length; ++col) {
				if (grid[row][col] !== '.') continue;
				const cell = reconstructCell(grid, row, col);
				if (cell) {
					updated = true;
					grid[row][col] = cell;
				}
			}
		}
	} while (updated);
}

function reconstructCell(grid, row, col) {
	const neighbors = {
		n: grid[row - 1]?.[col],
		s: grid[row + 1]?.[col],
		w: grid[row][col - 1],
		e: grid[row][col + 1],
	};

	const connections = {
		n: neighbors.n == null ? false : connectionTypes[neighbors.n].s,
		s: neighbors.s == null ? false : connectionTypes[neighbors.s].n,
		w: neighbors.w == null ? false : connectionTypes[neighbors.w].e,
		e: neighbors.e == null ? false : connectionTypes[neighbors.e].w,
	};

	let connectedCount = Object.values(connections).filter(x => x === true).length;
	let blockedCount = Object.values(connections).filter(x => x === false).length;

	if (connectedCount === 1 && blockedCount === 1) {
		const [dy, dx] =
			connections.n ? [-1, 0] :
			connections.s ? [1, 0] : 
			connections.w ? [0, -1] :
			connections.e ? [0, 1] :
			null; // invalid case
		const [endRow, endCol] = followTrace(grid, row, col, row+dy, col+dx);
		if (endRow === row-1 && endCol === col) { connections.n = false; ++blockedCount; }
		if (endRow === row+1 && endCol === col) { connections.s = false; ++blockedCount; }
		if (endRow === row && endCol === col-1) { connections.w = false; ++blockedCount; }
		if (endRow === row && endCol === col+1) { connections.e = false; ++blockedCount; }
	}

	if (connectedCount === 2 || blockedCount === 2) {
		const traceType = Object.entries(traceTypes).find(([_, c]) =>
			(connections.n == null || c.n === connections.n) &&
			(connections.s == null || c.s === connections.s) &&
			(connections.w == null || c.w === connections.w) &&
			(connections.e == null || c.e === connections.e)
		);
		return traceType[0];
	}

	return null;
}

function followTrace(grid, fromRow, fromCol, toRow, toCol) {
	while (true) {
		const trace = grid[toRow][toCol];
		if (trace === '.') {
			return [toRow, toCol];
		}
		const connections = traceTypes[trace];
		const neighbors = [
			connections.n ? [toRow-1, toCol] : null,
			connections.s ? [toRow+1, toCol] : null,
			connections.w ? [toRow, toCol-1] : null,
			connections.e ? [toRow, toCol+1] : null,
		].filter(x => x != null);
		const [nextRow, nextCol] = neighbors.find(([nextRow, nextCol]) =>
			!(nextRow === fromRow && nextCol === fromCol)
		);
		[fromRow, fromCol, toRow, toCol] = [toRow, toCol, nextRow, nextCol];
	}
}

function score(grid) {
	const costs = {
		'|': 2,
		'-': 3,
		'F': 5,
		'7': 7,
		'L': 11,
		'J': 13,
	};

	let result = 0;
	for (let row = 0; row < grid.length; ++row) {
		for (let col = 0; col < grid[row].length; ++col) {
			const cost = costs[grid[row][col]];
			if (cost) {
				const positionFactor = 1 + row + 1000 * col;
				result += cost * positionFactor;
			}
		}
	}

	return result;
}

function parseInput(str) {
	return str.trim().split('\n').map(line => line.split(''));
}
