import Solution from "./problems/sortColors"

const arrOne = [1,0,1,2]
const arrTwo = [2,1,0]
const arrThree = [1,0,1,2,0,1,2,2]

const solution = new Solution()

solution.sortColors(arrOne)
solution.sortColors(arrTwo)
solution.sortColors(arrThree)
console.log(arrOne)
console.log(arrTwo)
console.log(arrThree)
