let str="international"
let vow=['a','e','i','o','u'];
let count=0;
for(let i=0;i<str.length;i++){
     if(vow.includes(str[i])){
          count++ }
     }
console.log(count);

let totalCount=0;
for(let s=0;s<str.length;s++){
     for(let j=0;j<str.length;j++){
          if(str[s]==vow[j]){
               totalCount++
          }
     }
}
console.log(totalCount);

