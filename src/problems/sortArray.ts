class Solution {
    sortArray(nums: number[]): number[] {
        const n = nums.length

        if (n <= 1) return nums

        function siftDown(start: number, end: number): void {
            let root = start

            while (root * 2 + 1 <= end) {
                const left = root * 2 + 1
                const right = left + 1
                let swapIdx = root

                const swapVal = nums[swapIdx]
                const leftVal = nums[left]

                if (leftVal > swapVal) {
                    swapIdx = left
                }

                if (right <= end) {
                    const rightVal = nums[right]
                    const currentBest = nums[swapIdx]

                    if (rightVal > currentBest) {
                        swapIdx = right
                    }
                }

                if (swapIdx === root) return

                const temp = nums[root]
                nums[root] = nums[swapIdx]
                nums[swapIdx] = temp
                root = swapIdx
            }
        }

        for (let i = Math.floor((n - 2) / 2); i >= 0; i--) {
            siftDown(i, n - 1)
        }

        for (let end = n - 1; end > 0; end--) {
            const temp = nums[0]
            nums[0] = nums[end]
            nums[end] = temp
            siftDown(0, end - 1)
        }

        return nums
    }
}

export default Solution