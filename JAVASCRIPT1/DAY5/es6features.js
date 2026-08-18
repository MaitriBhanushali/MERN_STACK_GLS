

let arr = [2,3,5,6,7,8]
// let a = arr[0]
// let b = arr[1]
// let [a,b,c] = arr //a=2, b=3, c=5
// let [x,y,,z] = arr //x=2, y=3, z=6

// let[p,...r] = arr//p=2, r=[3,5,6,7,8]// here we used "REST PARAMETER"
//                                     // WE DO STORE 2 IN P AND IN R WE GROUP REMAINING ELEMENTS 
//                                         //AND STORE ALL THAT IN R

// 



////////////////////////////////////////////////////////

//destructuring assignment 
//if i want to access the fname than i have to write the this.fname 
//but if i want to access without pointing that then the solution is this .....

let student = {
    fname: "maitri",
    lname: "bhanushali",
    mobile: 9874654788,
    isMarried: false
}

// let {fname, mobile}= student
// console.log(fname)//this we can access bcoz we destructure the fname and mobile both the keys 
// console.log(lname)//but here we can not access this lname coz of we have not destrucutre that 

let {fname:fn , mobile}=student//now if i want to use name fn instead of fname 

let {fname,...remaining}=student // remaining will be also ....