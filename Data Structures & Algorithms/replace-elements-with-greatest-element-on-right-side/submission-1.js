class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr) {
//set placeholder for new array 
let n = arr.length

let ans = new Array(n)
let rightMax=-1 

    
        //Ok lets set up the array and cycle through it
    for(let i=n-1; i>=0; i--) {
        // find the max in the array
        ans[i] = rightMax; 
        rightMax = Math.max(rightMax, arr[i])
    }
        return ans
    }
}
