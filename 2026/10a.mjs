import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
`###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`
	), 48384
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	return L.product(input.map(solve));
}

function generateDistanceMap(grid, shelters) {
	const map = [...Array(grid.length)].map(_ => Array(grid[0].length).fill(null));

	let distance = 0;
	let working = shelters;

	while (working.length) {
		let next = [];
		for (let [y, x] of working) {
			map[y][x] = distance;
			for (let [dy, dx] of L.orthogonalOffsets(2)) {
				if (
					L.inBounds(grid, y+dy, x+dx) &&
					grid[y+dy][x+dx] !== '#' &&
					map[y+dy][x+dx] == null
				) {
					next.push([y+dy, x+dx]);
				}
			}
		}
		working = next;
		++distance;
	}

	return map;
}

function solve(grid) {
	const robots = L.findAllIndices2d(grid, cell => cell === '@');
	const shelters = L.findAllIndices2d(grid, cell => cell === 'S');
	const distanceMap = generateDistanceMap(grid, shelters);

	return L.sum(robots.map(([y, x]) => distanceMap[y][x]));
}

function parseInput(str) {
	return L.autoparse(str);
}
