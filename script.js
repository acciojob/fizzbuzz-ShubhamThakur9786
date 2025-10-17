//your JS code here. If required.
function fizzBuzzAlert(limit) {
  let result = "";
  for (let i = 1; i <= limit; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result += "FizzBuzz";
    } else if (i % 3 === 0) {
      result += "Fizz";
    } else if (i % 5 === 0) {
      result += "Buzz";
    } else {
      result += i;
    }
    if (i !== limit) {
      result += "\n";
    }
  }
  alert(result);
}

