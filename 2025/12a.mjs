import * as L from '../lib.mjs';

// await L.runTests(args => run(args), [
// 	parseInput(
// 		`0:
// ###
// ##.
// ##.

// 1:
// ###
// ##.
// .##

// 2:
// .##
// ###
// ##.

// 3:
// ##.
// ###
// ##.

// 4:
// ###
// #..
// ###

// 5:
// ###
// .#.
// ###

// 4x4: 0 0 0 0 2 0
// 12x5: 1 0 1 0 2 2
// 12x5: 1 0 1 0 3 2`
// 	), 2
// ]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run({ shapes, regions }) {
	return regions.filter(region => solve(region, shapes)).length;
}

function solve(region, shapes) {
	const totalShapes = L.sum(region.requirements);
	const triviallyPlaceable = Math.floor(region.size[0]/3) * Math.floor(region.size[1]/3);
	return totalShapes <= triviallyPlaceable;
}

function parseInput(str) {
	let shapes = str.trim().split('\n\n');
	let regions = shapes.pop();
	shapes = shapes.map(lines => lines.split('\n').slice(1).map(line => line.split('')));
	regions = regions.split('\n').map(line => {
		let [size, requirements] = line.split(': ');
		size = size.split('x').map(x => parseInt(x, 10));
		requirements = requirements.split(' ').map(x => parseInt(x, 10));
		return { size, requirements };
	});
	return { shapes, regions };
}

