function outer(){
    let name ="Farooque";
    function inner(){
console.log(name);
    } 
    return inner;
}
const myFunction = outer();
myFunction();

