function bubbleSort(arr) {
  let len = arr.length;
  for (let i = 0; i < len; i++) {
    for (let j = 0; j < len; j++) {
      if (arr[j] > arr[j + 1]) {
        let tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
      }
    }
  }
  return arr;
}       
console.log(bubbleSort([3, 1, 2]));

function uniteTest() {
    if (bubbleSort([3, 1, 2]).toString() === [1, 2, 3].toString()) {
        return 'Unit test passed';
    } else {

        return 'Unit test failed'; }
}

console.log(uniteTest());

hilman : "jadi unit test itu fungsi nya apa?"

copilot : "Unit test adalah metode pengujian perangkat lunak di mana unit-unit individu dari kode sumber diuji untuk menentukan apakah mereka siap untuk digunakan. Unit test biasanya ditulis dan dijalankan oleh pengembang perangkat lunak untuk memastikan bahwa kode yang mereka tulis berfungsi seperti yang diharapkan."