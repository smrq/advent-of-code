import * as L from '../lib.mjs';

await L.runTests(args => run(args), [
	parseInput(
		`[9] [*9] [/2] [1->9] [oct] [bksp]`
	), 4268
]);

const input = parseInput(L.getRawInput());
console.log(run(input));

function run(input) {
	let set = new Set([0]);
	for (let i = 0; i < 3; ++i) {
		set = applyButtons(set, input);
	}
	return L.sum([...set]);
}

function applyButtons(set, buttons) {
	const next = new Set(set);
	for (let value of set) {
		for (let button of buttons) {
			next.add(applyButton(button, value));
		}
	}
	return next;
}

function applyButton(button, value) {
	switch (button.type) {
		case 'digit': return value*10 + button.value;
		case 'mul': return value*button.value;
		case 'div': return Math.floor(value/button.value);
		case 'replace': return parseInt(String(value).replaceAll(button.value[0], button.value[1]), 10);
		case 'oct': return parseInt(value.toString(8), 10);
		case 'bksp': return Math.floor(value/10);
	}
}

function parseInput(str) {
	return str.trim().split(' ')
		.map(text => {
			let match;
			if (match = /^\[(\d+)\]$/.exec(text)) {
				return { type: 'digit', value: parseInt(match[1], 10) };
			}
			if (match = /^\[\*(\d+)\]$/.exec(text)) {
				return { type: 'mul', value: parseInt(match[1], 10) };
			}
			if (match = /^\[\/(\d+)\]$/.exec(text)) {
				return { type: 'div', value: parseInt(match[1], 10) };
			}
			if (match = /^\[(\d+)->(\d+)\]$/.exec(text)) {
				return { type: 'replace', value: [match[1], match[2]] };
			}
			if (text === '[oct]') {
				return { type: 'oct' };
			}
			if (text === '[bksp]') {
				return { type: 'bksp' };
			}
			throw new Error('unhandled button type ' + text);
		});
}
