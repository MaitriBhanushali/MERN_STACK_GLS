// let arr = [2,3,5]
// let arr1 = arr
// arr1.push(6)
// console.log(`arr = ${arr} and arr1= ${arr1}`);

//here both will get the same memory 
//so the changes will be reflect on the arr and arr1 both 

let student = {
    fname: "maitri",
    lname: "bhanushali",
    mobile: 9874654788,
    isMarried: false
}
// let faculty = {...student}//basically w take each values of student and take them and store at faculty

// faculty.fname="Ram" // if i want to change the name 

// i can do this in this way also 
let faculty = {...student, fname:"Ram", subjects:[]} // i can also add the new things like this 
