const numbers = [12, 21, 38, 5, 45, 37, 6];

function average(numberList) {
  if (numberList.length === 0) {
    return 0;
  }

  let totalSum = 0;

  for (let i = 0; i < numberList.length; i++) {
    totalSum += numberList[i];
  }
  return totalSum / numberList.length;
}

console.log(average(numbers));