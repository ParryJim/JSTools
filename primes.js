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

function newline() {process.stdout.write("\n");}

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

// Functions & classes to express a number in prime factor notation, PFD.

// A number is expressed as a sequence of "factors".
// Each factor has an index into a list of primes and a multiplicity.
class Factor {
	constructor(index, multiplicity) {
		this.index = index;
		this.multiplicity = multiplicity;
	}
} // class Factor

function get_prime(list, index) {
	let length = list.length;
	while(length <= index) {
		let candidate = list[list.length - 1];
		let divisor_index = 0;	// start testing with 3
		do {
			divisor_index++;
			candidate += 2;
			divisor = list[divisor_index];
			if(divisor * divisor > candidate) {
				list[length] = candidate;	// augment list of primes
				break;
			}
		} while(candidate.mod(list[divisor_index])){};
	}
	return(list[index]);
} // get_prime()

// Find index of the next factor in value, or -1 if none.
// Arguements:	list,	value,	index
//	list is a list of primes which MAY BE EXTENDED
//	value is the number being factored (number, unaltered)
//	index is starting index (number, unaltered)
//
//  example: next_factor(primes, 14, 2) returns 3 (the index of 7)
// Note that next factor may have the same index.
//  example: next_factor(primes, 14, 3) returns 3
function next_factor(list, value, index) {
	while(index < list.length) {
		if(!(value % list[index])) return(index);
		index++;
	}
	return(-1);	// no factors found (prime or list too short)
}

// Create a prime factor decomposition as a list of "factors"
function decompose(primes, value) {
	let pfd = [];		// prime factor decomposition to return
	let index = 0;
	while(value != 1) {
		if(index == primes.length) {
			add_a_prime(primes);
		}
		let prime = primes[index];
		//if((prime * prime) > value) {	Handle this case if you DO
		//	 							NOT want the list of primes
		//}								extended up to value.
		if(!(value % prime)) {
			if(pfd.length == 0) {	// first factor found
				pfd[0] = new Factor(index, 0);
			}
			if(pfd[pfd.length - 1].index != index) {	// add factor
				pfd[pfd.length] = new Factor(index, 0);
			}
			pfd[pfd.length - 1].multiplicity++;
			value /= prime;
		} else {
			index++;
		}
	} // while
	return(pfd);
} // decompose()

function add_a_prime(list) {
	let index = 0;
	let candidate = list[list.length - 1];
	while(true) {
		candidate += 2;	// consider odd numbers
		let divisor;
		for(index = 1; ; index++) {
			divisor = list[index];
			if(divisor * divisor > candidate) { // candidate is prime
				list[list.length] = candidate;
				return;
			}
			if(!(candidate % divisor)) break;
		}
	}
} // add_a_prime()

// Show a prime factor decomposition (little endian)
//  The arg is assumed to be a list of "factors" where a
//  "factor" is an index and a multiplicity.
function show_pfd(pfd) {
	let nf = pfd.length;	// number of factors
	let max_index = pfd[nf - 1].index;
	let hex_chars = ['0', '1', '2', '3', '4', '5', '6', '7',
					'8', '9', 'A', 'B', 'C', 'D', 'E', 'F'];
	let index = 0;
	let f = 0;		// index of factor in pfd
	while(index <= max_index) {
		if(index == pfd[f].index) {
			process.stdout.write(hex_chars[pfd[f].multiplicity]);
			f++;
		} else {
			process.stdout.write('.');
		}
		index++;
	}
	process.stdout.write('>');
}


// MAIN program

console.log('    =================================================');

let primes = [2, 3];

let x = (30 * 7 * 11 * 7 * 103);
let pfdx = decompose(primes, x);
process.stdout.write("The pfd of " + x + " is (little endian):\n");
show_pfd(pfdx);
newline();
throw '';

let n = 0;
while(n < 10) {
	let p;
	p = get_prime(primes, n);
	console.log("n " + n + ", p " + p);
}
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
