/***************************************************\
* Support color text in process.stdout.write()		*
* Use:												*
* const {prev_color, no_color, red, green, yellow,
*   blue, purple, cyan} = require("./color.js");	*
* For usage example see ./test_color.js.			*
\***************************************************/

let color_stack = [];	// initialize empty stack
						// no provision for clearing it
						// except repeated no_color()'s

export function no_color()	{ push_color(0);}
export function red()		{ push_color(31);}
export function green()		{ push_color(32);}
export function yellow()	{ push_color(33);}
export function blue()		{ push_color(34);}
export function purple()	{ push_color(35);}
export function cyan()		{ push_color(36);}
export function white()		{ push_color(37);}

export function prev_color() {
	let code;
	let length = color_stack.length;
	if(length) {
		color_stack.pop();
	}
	if(color_stack.length) {
		set_color(color_stack[color_stack.length - 1]);
	}else{
		no_color();	// default
	}
}

function push_color(code) {
	color_stack.push(code);
	set_color(code);
}

function set_color(code) {
	process.stdout.write("\x1b[" + code + "m");
}