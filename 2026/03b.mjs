import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
    parseInput(`#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`), 6,
    parseInput(`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`), 6,
	parseInput(`#.###
.##.#
##.##
.#.#.
.##.#`), 5,
    parseInput(`#######
#######
#######
#######
#######
#######
#######`), 196,
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
    const trees = L.findAllIndices2d(input, cell => cell === '#');
    let result = 0;
    for (let i = 0; i < trees.length; ++i) {
        for (let j = i+1; j < trees.length; ++j) {
            const tree1 = trees[i];
            const tree2 = trees[j];
            const dx = tree2[0] - tree1[0];
            const dy = tree2[1] - tree1[1];

            const tree3 = [tree1[0] - dy, tree1[1] + dx];
            const tree4 = [tree2[0] - dy, tree2[1] + dx];
            if (
                L.inBounds(input, ...tree3) &&
                L.inBounds(input, ...tree4) &&
                input[tree3[0]][tree3[1]] === '#' &&
                input[tree4[0]][tree4[1]] === '#'
            ) {
                ++result;
            }
        }
    }
    return result / 2;
}

function parseInput(str) {
	return L.autoparse(str);
}
