var findMaxAverage = function(nums, k) {
let sum =0;
    let max =0;
    for(let i=0;i<k;i++){
        sum=sum+nums[i];
    }
    max=sum;

     for(let i=k;i<nums.length;i++){
        sum=sum-nums[i-k];
        sum=sum+nums[i];
        if(max<sum){
            max=sum;
        }
    }
    return max/k;
    
};
console.log(findMaxAverage([1,12,-5,-6,50,3],(4)));
