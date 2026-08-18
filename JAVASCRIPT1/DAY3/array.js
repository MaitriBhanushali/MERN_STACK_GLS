let arr = [2,3,4,5,6 , 'rhere', true , 2.3]

let arr1 = new Array(3,2,5,7,8)

console.log(arr1.length);
console.log(typeof arr1);
console.log(arr instanceof Array);
console.log(arr1[3])
console.log(arr1[-1])
console.log(arr1[8])


for(let val of arr1){
    console.log(val)
}

for(let i=0; i<arr1.length; i++){ console.log(arr1[i])}

console.log(arr1.push(102,45));
console.log(arr1)


//if i wan to nsert new data at begining 

arr1.unshift(88,89,90);

//if i want to delete 45 from the array

arr1.pop();

arr1.shift();

arr1.splice(4,1); //where 4 is the index number that 4 thi lai mne 1 eement delete krvu chhe 

// if i want to delete from index 5 from index 5 i want to delete the next 4 elements s i will simply write
//arr1.splice(5,4)

//so this splice function will delete 4 elements from there 

// if i want to insert the things as wel as i am just deleting this things and after then i want to insert the new things 
// at where i have just delete the elements 
// means jya delete kryu che tya eni jgya e biji value i want to replace that 
//EX

arr1.splice(2,2,22,50)


console.log(arr1.slice(2,7));
