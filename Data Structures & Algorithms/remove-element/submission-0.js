class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
        // number of elements not equal to val 
        let unequal = 0 

        //cycle through the array 
        for (let i = 0; i < nums.length; i++)    {        //check if val is equal to the num of nums 
            if(nums[i]!==val) {
                //remove that value in place 
                nums[unequal++] = nums[i]
            }
        }
        return unequal
}   
}
