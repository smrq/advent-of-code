import * as L from '../lib.mjs';

await L.runTests(args => solve(args), [
	parseInput(
`###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################`
	), 21,
	parseInput(
`#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################`
	), 16,
	parseInput(
`#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`
	), 34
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

	const start = robots;
	function isSheltered(robot) {
		return shelters.some(shelter => L.arrayEqual(robot, shelter))
	}
	function goal(state) {
		return state.every(isSheltered);
	}
	function key(state) {
		return state.map(robot => robot.join(',')).join('|');
	}
	function* neighbors(state) {
		const robotIndex = state.findIndex(robot => !isSheltered(robot));
		const [y, x] = state[robotIndex];
		for (let [dy, dx] of L.orthogonalOffsets(2)) {
			const next = state.map(robot => {
				const [y, x] = robot;
				if (grid[y + dy][x + dx] !== '#') {
					return [y + dy, x + dx];
				} else {
					return [y, x];
				}
			});
			yield [next, 1];
		}
	}
	function heuristic(state) {
		return Math.max(...state.map(([y, x]) => distanceMap[y][x]));
	}
	const path = L.astar2({ start, goal, key, neighbors, heuristic });
	L.D(`Found path of length ${path.cost}`);
	return path.cost;
}

function parseInput(str) {
	return L.autoparse(str);
}
