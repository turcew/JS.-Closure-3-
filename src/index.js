const arrNumb = [2, 5, 8, 12, 15, 18, 21, 25, 30];

function createFilter(callback) {
  return function filter(arr) {
    if (!Array.isArray(arr)) {
      return null;
    }
    return arr.filter(callback);
  };
}

const getGreateTenNumbers = createFilter((el) => el > 10);

console.log(getGreateTenNumbers(arrNumb));

// Вторая версия

const createFilter1 = (callback) => (array) =>
  Array.isArray(array) ? array.filter(callback) : null;

const getEvenNumbers = createFilter1((el) => el % 2 === 0);

console.log(getEvenNumbers(arrNumb));
