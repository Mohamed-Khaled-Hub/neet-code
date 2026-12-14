class Solution {
    twoSum(nums: number[], target: number): number[] {
        const n = nums.length

        if (n === 0) {
            return []
        }

        const numsIndexes = new Map<number, number>()

        for (let i = 0; i < n; i++) {
            const compliment = numsIndexes.get(target - nums[i])

            if (compliment !== undefined) {
                return [compliment, i]
            }
            numsIndexes.set(nums[i], i)
        }
        
        return []
    }
}

export default Solution