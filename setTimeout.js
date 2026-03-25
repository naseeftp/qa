
//--------------------->setTimeout

console.log("hiiiiiiiiiiiiiiiiiiiiiii")
setTimeout(()=>{
console.log("naseeef rahman")
},5000)


//------------------------->setinterval

setInterval(()=>{

    console.log("hiiii")    
        
    },1000)


//----------------printing 1 to 10 in 1 second time interval>


let i=1
const a=setInterval(()=>{
    
    console.log(i);
    i++;
    if(i==11)
    {
        clearInterval(a)
    }
    
},1000)

//--------------------------------promise using delay>
const promise=new Promise((resolve,reject)=>{
    setTimeout(()=>{
         if(age>=18)
      {
          resolve("you are eligible to enter")
      }
      else{
          reject("you are not eligible")
      } 
        
        
    },5000)
       
       
   })
   
   promise.then((result)=>{
       
       console.log(result)
   })
   .catch((error)=>{
       console.log(error)
   })

