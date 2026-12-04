import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`
	), 16
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	return L.sum(input.map(barcode => solve(barcode)));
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
	return L.autoparse(str);
}
