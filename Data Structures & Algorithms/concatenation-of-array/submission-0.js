class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        //array nums length n 
        let n = nums.length 
        // create array ans of length 2n where 
        let ans = new Array(n*2)
        // ans[i] == nums[i]
        ans = nums
        ans.push(...nums)

        return ans
    }
}
