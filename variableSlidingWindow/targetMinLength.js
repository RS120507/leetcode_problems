
let nums=[2,3,1,2,4,3];
let target=7;
let window=[];
let i=0;
let sum=0;

while(sum<target){
    window.push(nums[i]);
    sum=sum+nums[i]
    i++;
}

let length=window.length;
for(let j=i;j<nums.length;j++){

    if(sum>=target&&window.length>length){
      
    }
}

// console.log(window.length);
// console.log(window, sum);





