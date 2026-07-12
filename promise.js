const promise= new Promise((resolve, reject)=>{
    let success= true;
    if(success){
        resolve("Data fatch Successfully");
    }else{
        reject("Data fatch failed");
    }
});

promise
       .then((result)=>{
        conosle.log(result);
       }).catch((error)=>{
        console.log(error);
       })