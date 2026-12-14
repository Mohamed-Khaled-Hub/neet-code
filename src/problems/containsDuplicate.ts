class Solution {
    hasDuplicate(nums: number[]): boolean {
        const n = nums.length

        if (n === 0) {
            return false
        }

        const checker = new Set<number>()

        for (let i = 0; i < n; i++) {
            if (checker.has(nums[i])) {
                return true
            }
            checker.add(nums[i])
        }

        return false
    }
}

export default Solution