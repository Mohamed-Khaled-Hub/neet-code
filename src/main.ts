import MyHashMap from "./problems/designHashMap"

const myHashMap = new MyHashMap()

myHashMap.put(1, 1)
myHashMap.put(2, 2)
console.log(myHashMap.get(1))
console.log(myHashMap.get(2))
console.log(myHashMap.get(3))
myHashMap.put(2, 1)
console.log(myHashMap.get(2))
myHashMap.remove(2)
console.log(myHashMap.get(2))
