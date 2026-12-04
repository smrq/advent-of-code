import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`
	), 16
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	return solve(input);
}

function solve(barcode) {
	pattern: for (let patternLength = 1; patternLength <= barcode.length; ++patternLength) {
		for (let i = 0; i < patternLength; ++i) {
			let c = '?';
			for (let j = i; j < barcode.length; j += patternLength) {
				if (barcode[j] === '?') continue;
				else if (c === '?') c = barcode[j];
				else if (c !== barcode[j]) {
					continue pattern;
				}
			}
		}
		return patternLength;
	}
}

function parseInput(str) {
	return str.trim().replace(/\n/g, '');
}
