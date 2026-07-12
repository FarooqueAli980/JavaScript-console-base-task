function  hello(Callback){
    Callback();

}hello(function(){

    console.log("Hello World");
})

console.log("Hello Farooque");
setTimeout(function(){
    console.log("Hi Ghazi");
},5000)
console.log("Assalam o Alaikum Awais");

const arr=[1,2,3,4,5,6,7,8,9];
arr.forEach(function(value){
    console.log(value*2);
})