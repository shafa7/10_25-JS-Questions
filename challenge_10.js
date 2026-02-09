class SmallestNumberFinder {
  findSmallestnumber(arrOfNumbers) {
    let smallestNumber = arrOfNumbers[0]; // initialize once

    for (let i = 1; i < arrOfNumbers.length; i++) {
      if (arrOfNumbers[i] < smallestNumber) {
        smallestNumber = arrOfNumbers[i];
      }
    }

    return smallestNumber;
  }
}

let arrOfNumbers = [2, 1, 5, 3, 80, 42];

const finder = new SmallestNumberFinder();
console.log(finder.findSmallestnumber(arrOfNumbers));

console.log(finder.findSmallestnumber(arrOfNumbers))