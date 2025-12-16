//require("./xyz");

const { x, sum } = require("./calculate");
const { multiply } = require("./calculate");

const util = require("util");
console.log("util", util);
//ES module system

//import { multiply } from "./calculate";
//import { x } from "./sum.js";
console.log("multiply", multiply(9, 8));
var name = "Namaste Node js";
var a = 10;

var b = 20;
console.log("x", x);

console.log("Sum of a and b is:", sum(a, b));
// console.log("global object in node js", global);
// console.log("this refers to:", globalThis == global);
