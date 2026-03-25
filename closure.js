function outerfunction()
{
    let count=0;
    
    function innerfunction()
    {
       count++;
       console.log(count)
        
        
    }
    
  return innerfunction  
}


const closure=outerfunction()
closure()
closure()
closure()
closure()