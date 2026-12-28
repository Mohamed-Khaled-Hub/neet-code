class Solution {
    sortColors(nums: number[]): void {
        const n = nums.length

        if (n <= 1) return

        let low = 0
        let mid = 0
        let high = n - 1

        while (mid <= high) {
            const val = nums[mid]

            if (val === 0) {
                nums[mid++] = nums[low]
                nums[low++] = val
            } else if (val === 1) {
                mid++
            } else {
                nums[mid] = nums[high]
                nums[high--] = val
            }
        }
    }
}

export default Solution