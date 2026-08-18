let student = {fname: "Maitri", lname:"Bhanushali", mobile: 2255447766, "is married": "no",
    getFUllname: function(){
        return `My name is${this.fname} ${this.lname}`
    }
}

console.log(student.fname)
console.log(student['fname']);
console.log(student['mobile no']);

console.log(student);