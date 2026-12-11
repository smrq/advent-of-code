import * as L from '../lib.mjs';

await L.runTests(args => run(...args), [
	[parseInput(
		`A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`
	), 'SHOVEL'], '10185,13797'
]);

const input = parseInput(L.getRawInput());
console.log(run(input, 'X'));

function run(input, target) {
	const [mX, mY, columns] = createEquationMatrix(input);
	L.gaussianElimination(mX);
	L.gaussianElimination(mY);
	const index = columns.get(target);
	const coords = [readMatrix(mX, index), readMatrix(mY, index)];
	return coords.join(',');
}

function assignColumns(instructions) {
	const result = new Map();
	let n = 0;
	for (let inst of instructions) {
		for (let node of inst.nodes) {
			if (!result.has(node)) {
				result.set(node, n++);
			}
		}
	}
	return [result, n];
}

function createEquationMatrix(instructions) {
	const [columns, columnCount] = assignColumns(instructions);
	const constantColumn = columnCount;

	const mX = new Array(instructions.length);
	const mY = new Array(instructions.length);

	for (let row = 0; row < instructions.length; ++row) {
		mX[row] = new Float32Array(columnCount+1);
		mY[row] = new Float32Array(columnCount+1);
		
		const inst = instructions[row];
		switch (inst.type) {
			case 'coord': {
				const [node] = inst.nodes;
				const [x, y] = inst.coords;
				mX[row][columns.get(node)] = 1;
				mY[row][columns.get(node)] = 1;
				mX[row][constantColumn] = x;
				mY[row][constantColumn] = y;
				break;
			}
			
			case 'midpoint': {
				const [a, mid, b] = inst.nodes;
				mX[row][columns.get(a)] = 1;
				mY[row][columns.get(a)] = 1;
				mX[row][columns.get(b)] = 1;
				mY[row][columns.get(b)] = 1;
				mX[row][columns.get(mid)] = -2;
				mY[row][columns.get(mid)] = -2;
				break;
			}

			case 'offset': {
				const [source, dest] = inst.nodes;
				const [dx, dy] = inst.offset;
				mX[row][columns.get(source)] = -1;
				mY[row][columns.get(source)] = -1;
				mX[row][columns.get(dest)] = 1;
				mY[row][columns.get(dest)] = 1;
				mX[row][constantColumn] = dx;
				mY[row][constantColumn] = dy;
				break;
			}
		}
	}

	return [mX, mY, columns];
}

function readMatrix(m, index) {
	const row = m.find(row => row[index] === 1);
	return row[row.length - 1];
}

function parseInput(str) {
	return str.trim().split('\n').map(line => {
		const [key, text] = line.split(' is ');
		let match;
		if (match = /^at (\d+),(\d+)$/.exec(text)) {
			let [x, y] = match.slice(1);
			x = parseInt(x, 10);
			y = parseInt(y, 10);
			return {
				type: 'coord',
				nodes: [key],
				coords: [x, y],
			};
		} else if (match = /^between (\w+) and (\w+)$/.exec(text)) {
			let [a, b] = match.slice(1);
			return {
				type: 'midpoint',
				nodes: [a, key, b],
			};
		} else if (match = /^([-+]\d+),([-+]\d+) from (\w+)$/.exec(text)) {
			let [dx, dy, a] = match.slice(1);
			dx = parseInt(dx, 10);
			dy = parseInt(dy, 10);
			return {
				type: 'offset',
				nodes: [a, key],
				offset: [dx, dy],
			};
		} else {
			throw new Error('invalid instruction ' + line);
		}
	});
}
