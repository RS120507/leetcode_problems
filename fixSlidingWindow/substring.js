let str = "ababbc";
let k = 2;
let arr = [];
for(let i=0;i<str.length;i++){
    let themp="";
    for(let j=i;j<str.length;j++){
        themp=themp+str[j];
        arr.push(themp)
    }
}
console.log(arr);
// substring









