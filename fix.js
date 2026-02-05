function maxSumSubarray(nums, k) {
  let windowSum = 0;
  let maxSum = 0;

  for (let i = 0; i < nums.length; i++) {
    windowSum += nums[i];           // add element

    if (i >= k - 1) {               // window size reached
      maxSum = Math.max(maxSum, windowSum);
      windowSum -= nums[i - (k - 1)]; // remove left element
    }
  }

  return maxSum;
}

console.log(maxSumSubarray([2,1,5,1,3,2], 3)); // 9
