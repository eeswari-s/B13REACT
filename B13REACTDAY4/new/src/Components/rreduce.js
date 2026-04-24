const numbers = [10,20,30,40,50];

const total=numbers.reduce((acc,curr)=>{
    return acc+curr;
},0);

console.log(total);