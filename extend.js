/***********************************************\
* To run this program on a Windows system:		*
* use the command interpreter "cmd"				*
* use cd to go to the file's directory			*
* enter node test.js (or its current name)		*
\***********************************************/

/***************************************************************\
* Extend faster search for cycles above predetermined floor.	*
*	This lfaster search does not check for cycles while			*
*	looping but rather runs to a preset max number of steps		*
*	unless a new member is less than the given seed.  If the	*
*	max numbe of steps is reached then further investigation	*
*	is appropriate.												*
\***************************************************************/



function step(x) {
	let r = x % d;
	if(r) {
		x = 1n + (m * x / d);	// integer division
	} else {
		x = x / d;
	}
	return(x);
}

function minofcycle(x) {
	// find the smallest member of a cycle given any member
	let minx = x;
	let startx = x;
	while( (x = step(x)) !== startx) {
		if(x < minx) minx = x;
	}
	return(minx);
}

function row( width, info) {
	// format an array as string with equal width fields
	let s = "";
	for(let j = 0; j < info.length; j++) {
		let value = info[j];
		value = value.toString();
		for(let k = width - value.length; k > 0; k--) s += " ";
		s += value;
	}
	process.stdout.write(s + "\n");
}

// MAIN program

console.log('    =================================================');
let width = 10;			// 10 printing field width
let d, g, m, x1, x2;	// these will all be bigints thru use of n suffix
g = 1n;					// could loop over this too
let dmin = 2n;			// adjust this as you will  (bigger is slower)
let dmax = dmin + 100n;
let maxcycles = 0;
let cyc_counts = [];	// how many d's had how many cycles
for(d = dmin; d <= dmax; d++){
	m = d + g;
	let maxSteps = 2000000;
	let seed;
	let mins = [];
	let cycleseeds = [];
	let cyclepops = [];
	process.stdout.write("\nd = " + d + ", m " + m + ", " + new Date().toString() + "\n");

	for(seed = 100000n; seed <= 10000000n; seed++){
		x1 = seed;
		x2 = step(x1);
		let st;
		for (st = 1; st < maxSteps; st++) {
			function logcycle() {
				let xmin = minofcycle(x1);
				let index = mins.indexOf(xmin);
				if(index >= 0) {
					cyclepops[index]++;
				} else {
					mins.push(xmin);
					cycleseeds.push(seed);
					cyclepops.push(1);
				}
			}
			x1 = step(x1);
			if(x1 <= seed) break;
			//x2 = step(x2);
			//if(x1 === x2) {
			//	logcycle();
			//	break;
			//}
			//x2 = step(x2);
			//if(x1 === x2) {
			//	logcycle();
			//	break;
			//}
		}
		if(st >= maxSteps) {
			console.error("Max loop count reached.");
			console.error("\nd " + d + ", seed " + seed + ", st " + st /*+
				", x1 " + x1*/);
			process.exit();
		}
	}
	let cycles = mins.length;
	while(maxcycles < cycles) {
		cyc_counts[maxcycles] = 0;		// add an element
		maxcycles++;
	}
	// cyc_counts[cycles - 1]++;
	// if(cycles > 1) {	// dump the output for this d
		// process.stdout.write("cycle minima      ");
		// row(width, mins);
		// process.stdout.write("lowest seed       ");
		// row(width, cycleseeds);
		// process.stdout.write("cyc population    ");
		// row(width, cyclepops);
		// process.stdout.write("largest number of cycles so far ");
		// console.log(maxcycles);
	// } 
} // end of loop over values of d
process.stdout.write("d's with # cycles ");
row(width, cyc_counts);
