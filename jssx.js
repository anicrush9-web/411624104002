console.log("external js")
const a= 10;
const g= 20;
console.log(a+g)
const str  = "string"
console.log(str)

const arr =[1,2.1,"str",true]
console.log(arr)

arr[1]=3.1
console.log(arr[1])

arr.push(4)
console.log(arr)

arr.pop()
console.log(arr)


for(let i=0;i<arr.length;i++){
    console.log(arr[i])
}


function ex(){
    console.log("good mrg")
}