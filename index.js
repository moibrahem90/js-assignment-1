// q1.
// function sum() {
//     let str="123"
// let num=Number(str)
// let sum=num+7
// console.log(sum);
// }
// sum()

// ***********************************
// q2.
// function invalid() {
//     let x=0
// if( x==0){
//     console.log("Invalid");
// }
// }
// invalid()

// ***********************************
// q3.
// function odd() {
//     for (let i = 1; i < 11; i++) {
//     if (i%2==0) { continue; }
//     console.log(i);
// }
// }
// odd()
// ***********************************
// q4.
// function even() {
//     const arr =[1,2,3,4,5]
// const result=arr.filter((ele)=>{
//     return ele%2==0
// })
// console.log(result);
// }
// even()
// ***********************************
// q5.
// function merge() {
//     const arr1=[1,2,3]
// const arr2=[4,5,6]
// const result=[...arr1,...arr2]
// console.log(result);
// }
// merge()
// ***********************************
// q6.
// function choose() {
//     const day=2
// switch (day) {
//     case 1:
//         console.log("sunday");
//         break;
//     case 2:
//         console.log("monday");
//         break;
//     case 3:
//         console.log("tuseday");
//         break;
//     case 4:
//         console.log("wednsday");
//         break;
//     case 5:
//         console.log("thursday");
//         break;
//     case 6:
//         console.log("friday");
//         break;
//     case 7:
//         console.log("satrday");
//         break;

//     default:
//         break;
// }
// console.log(day);
// }
// choose()
// ***********************************
// q7.
// function arrLenth(params) {
//     const arr=["a","ab","abc"]
// const result=arr.map((ele)=>{
// return ele.length
// })
// console.log(result);
// }
// arrLenth()
// ***********************************
// q8.
//     
// function check() {
// const number=15
//     if (number%3==0&&number%5==0) {
//         console.log("Divisible by both");
//     }
// }
// check()
// ***********************************
// q9.

// let square=()=> {
//     let number=5
//      let result=number*number
//     console.log(result);
// }
// square()
// ***********************************
// q10.
// function dest() {
// const person = {name: "john", age: 25}

//     console.log([person.name]+" is "+[person.age]+" years old");
// }
// dest()
// ***********************************
// q11.
// function sumall() {
// let array=[1,2,3,4,5]
// let sum =0
// for (let i = 0; i < array.length; i++) {
//    sum+=array[i]
// }
// console.log(sum);
// }
// sumall()
// ***********************************
// q12.
// setTimeout(function() {
//      testFunction(); 
//     console.log("success");}, 3000);
// function testFunction() {
// }
// testFunction()
// ***********************************
// q13.
// function largest() {
// let arr=[1, 3, 7, 2, 4]
//     let max=arr[0]
//    for (let i = 0; i < arr.length; i++) {
//     if (arr[i]>max) {
//       max=arr[i]
//     }
//    }
//  console.log(max);
// }
// largest()
// ***********************************
// q14.
// function change () {
// let person={
//     name:"john",
//     age:30
// }
// return Object.keys(person)
// }
// console.log(change());
// ***********************************
// q15.
// function split(params) {
//     const text="The quick brown fox"
// const arr=text.split(" ")
// console.log(arr);
// }
// split()
// *******************************************************************************
// part 2
// q1.
// forEach=>A method available on arrays ,You cannot use break or continue or return to stop the loop/when you don’t need to break
// for...of=> can use break and continue and return/when you need control flow (break, continue)

// *******************************************************************************
// q2.
// hosting is to move declarations to the top of scope during run the code

// console.log(a);
// const a =10 .....undefined
// TDZ ...You cannot access the variable during this time
// *******************************************************************************
// q3.
// == compare value without type
// ===compare value and type
// *******************************************************************************
// q4.
// try runs code that with error and if an error happen it go to catch
// important in async because async/await can throw errors from API calls or other asynchronous operations 
// and without try-catch you get unhandled promise rejections
 // *******************************************************************************
// q5.
// (saalt chat gpt feha)
// Type Conversion: Explicit change you do manually 

// Type Coercion: Automatic type change done by JavaScript during operations 














  



