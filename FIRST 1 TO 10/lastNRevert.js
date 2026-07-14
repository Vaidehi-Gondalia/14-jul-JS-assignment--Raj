// Write a function named lastNRevert that receives 2 parameters:

// a string named text
// a number - n
// and returns the last n characters of text but in reverse order.

function lastNRevert(text, n) {
  let temp = text.slice(-n);
  return temp.split("").reverse().join("");
}

console.log(lastNRevert("T-shirts", 4));
