import MyHashSet from "./problems/designHashSet"

const myHashSet = new MyHashSet()

myHashSet.add(1)
myHashSet.add(2)
console.log(myHashSet.contains(1))
console.log(myHashSet.contains(3))
myHashSet.add(2)
console.log(myHashSet.contains(2))
myHashSet.remove(2)
console.log(myHashSet.contains(2))
