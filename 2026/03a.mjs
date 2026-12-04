import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`#.#.#
.....
#.#.#
.....
#.#.#`
	), 5,
    parseInput(`#####
#####
#####
#####
#####`), 30,
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
    let result = 0;
	for (let r1 = 0; r1 < input.length; ++r1) {
        for (let c1 = 0; c1 < input[r1].length; ++c1) {
            if (input[r1][c1] !== '#') continue;
            for (let r2 = r1+1, c2 = c1+1; r2 < input.length && c2 < input[r1].length; ++r2, ++c2) {
                if (input[r2][c1] === '#' && input[r1][c2] === '#' && input[r2][c2] === '#') {
                    ++result;
                }
            }
        }
    }
    return result;
}

function parseInput(str) {
	return L.autoparse(str);
}
