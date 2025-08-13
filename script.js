//count characters in a string question
{
  var myStr = "bradley"; //declared the string to be my name
  console.log(myStr.length); //counts the number of char in a string
}

//reverse characters in a string qn:
{
  var myStr = "bradley";
  let reversed = myStr.split("").reverse().join(); //here ive split into individual chars,then reversed the order then joined them again
  console.log(reversed);
}

//capitalise first character in a word qn
{
  var myStr = "bradley";
  let caps = myStr.charAt(0).toUpperCase() + myStr.slice(1); //so here i first got the character at 0,made it uppercase and added the rest of the string i sliced out
  console.log(caps);
}

//finding min and max in an array

//min
var myarray = [0, 1, 2, 3, 4, 5];
let min = Math.min(...myarray); //here i spread the numbers using ...myarray to separate
console.log(min);

//max
let max = Math.max(...myarray); //split into individuals again and picked the max
console.log(max);

//sum of array
let sum = myarray.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  0
);
console.log(sum);

//filter
var car = [1, 2, 3, 4, 5];
var carfilter = car.filter((Number) => Number >= 3); //here i used the filter function to filter out numbers less than 3
console.log(carfilter);

//factorial
function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(5));

//prime number check
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

console.log(isPrime(7));
console.log(isPrime(10));

//fibonacci sequence
function fibonacci(n) {
  let sequence = [0, 1];

  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }

  return sequence;
}

console.log(fibonacci(8));
