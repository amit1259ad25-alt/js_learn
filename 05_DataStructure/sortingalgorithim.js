// Sorting is an important operation in computer science that arranges elements of an array or list in a certain order (either ascending or descending).

// core Sorting algorithm in javaScript: 
// 1. bubble-sort   2. selection sort   3. insertion sort   4. Merge sort  5. Quick sort.


// Bubble sort: 
let arr = [25, 12, 22, 11];

for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
            // Swap elements
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
        }
    }
}

console.log("Sorted Array:", arr);
/* Time Complexity: O(n2) worst case and average case 
   Auxiliary Space: O(1) */


// Selection sort: Selection sort is a simple comparison-based algorithm, It divides the array into two parts; sorted and unsorted. In each itereation, it selects the smallest(or largest) element from the unsorted part and moves it to the sorted part. It is in place algorithm.
//! Notes: Selection sort it  does less memory  write compared to other Algorithm but Cycle sort is Optimal in terms of memory Writes.

// JavaScript Program for selectionSort

function selectionSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }
        // Swap arr[i] and arr[minIndex]
        let temp = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = temp;
    }
    return arr;
}

let arr1 = [64, 25, 12, 22, 11];
console.log(selectionSort(arr1));
/* Time Complexity: O(n2)
Auxiliary Space: O(1)     */

// while both the bubble sort and selection sort have the  same TC and SC , bubble sort is more useful as it is adaptive for sorted array its time complexity reduces to O(n), while selection sort always run on O(n²).

// JavaScript Program for Merge Sort
function mergeSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    return merge(left, right);
}

function merge(left, right) {
    let result = [];
    let i = 0;
    let j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }
    return result.concat(left.slice(i), right.slice(j));
}
// Example usage
let arr3 = [38, 27, 43, 3, 9, 82, 10];
console.log(mergeSort(arr3)); 
/* 
Time Complexity: O(n log n)
Auxiliary Space: O(n)
*/

// Quick Sort is another divide-and-conquer algorithm. It works by selecting a 'pivot' element from the array and partitioning the other elements into two sub-arrays, according to whether they are less than or greater than the pivot.

/* Lomuto Partition :

In Lomuto Partition, the last element is chosen as the pivot.
It maintains two pointers: one for smaller elements and another for iterating through the array.
Lomuto Partition is less efficient than Hoare's Partition because it performs more swaps and handles repeated elements poorly.
Hoare's Partition :

In Hoare's Partition, the first element is chosen as the pivot.
It uses two pointers starting from both ends of the array and moves them toward each other.
Hoare's Partition generally provides better performance, especially with repeated elements, but it is slightly harder to implement. */


// using lomuto partition:
function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        let pivot = arr[high];
        let i = low - 1;
        for (let j = low; j < high; j++) {
            if (arr[j] < pivot) {
                i++;
                [arr[i], arr[j]] = [arr[j], arr[i]];
            }
        }
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        let pi = i + 1;
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
    return arr;
}
// Example usage:
let arr = [10, 7, 8, 9, 1, 5];
console.log(quickSort(arr));
/* Time complexity: O(n log n), but in worst case it takes O(n2) time.
    Auxiliary Space: O(log n) */


/* 1. Algorithm Overview
Insertion Sort works similarly to the way you sort playing cards in your hands.
1. The array is virtually split into a sorted portion (initially just the first element) and an unsorted portion.
2. The algorithm picks the first element from the unsorted portion (called the key).
3. It compares this key with elements in the sorted portion from right to left.
4. Elements greater than the key are shifted one position to the right to make a opening.
5. The key is inserted into its correct sorted position.
 */
function insertionSort(arr) {
    let n = arr.length;
    
    // Start from the second element (index 1) as index 0 is already "sorted"
    for (let i = 1; i < n; i++) {
        let key = arr[i]; // The element to be positioned
        let j = i - 1;

        // Shift elements of arr[0..i-1] that are greater than key
        // to one position ahead of their current position
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        // Place the key in its correct location
        arr[j + 1] = key;
    }
    return arr;
}

// Example usage:
let arr =;
console.log("Sorted Array:", insertionSort(arr)); 
// Output: [5, 6, 11, 12, 13]
// Time Complexity:Worst Case: \(O(n^2)\) — Occurs when the array is sorted in reverse order (maximum shifts required).Average Case: \(O(n^2)\) — Occurs on randomly ordered arrays.Best Case: \(O(n)\) — Occurs when the array is already sorted. The inner while condition arr[j] > key immediately fails, resulting in zero shifting operations.
// Auxiliary Space Complexity: \(O(1)\) — It sorts the array in-place, modifying the original input without using extra memory collections. 