class Solution {
    getConcatenation(nums: number[]): number[] {
        const n = nums.length

        if (n === 0) {
            return []
        }

        const ans = new Array<number>(n * 2)

        for (let i = 0; i < n; i++) {
            ans[i] = nums[i]
            ans[i + n] = nums[i]
        }

        return ans
    }
}

export default Solution