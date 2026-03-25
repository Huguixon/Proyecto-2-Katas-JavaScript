const numbers = [1, 2, 3, 5, 45, 37, 58];

function sumNumbers(numberList) {
  let totalSum = 0;

  for (let i = 0; i < numberList.length; i++) {
    totalSum += numberList[i];
  }

  return totalSum;
}

console.log(sumNumbers(numbers));