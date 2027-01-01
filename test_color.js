/***********************************************\
* To run this program on a Windows system:		*
* use the command interpreter "cmd"				*
* use cd to go to the file's directory			*
* enter node test_color.js (or its current name)*
\***********************************************/


//const {prev_color, no_color, red, green, yellow, blue, purple, cyan} = require("./color.js");
import {prev_color, no_color, red, green, yellow, blue, purple, cyan} from"./color.mjs";
red();
process.stdout.write("red" + "\n");
prev_color();
process.stdout.write("default " + "\n");
prev_color();
process.stdout.write("default" + "\n");
red();
process.stdout.write("red" + "\n");
green();
process.stdout.write("green" + "\n");
prev_color();
process.stdout.write("red " + "\n");
prev_color();
process.stdout.write("default" + "\n");
red();
process.stdout.write("red" + "\n");
no_color();
process.stdout.write("no_color" + "\n");
