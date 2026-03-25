
const ba = [{p:[1,23,3,232]},{p:[1,23,-983,232]},{p:[1,23,3,232,212]}] 

{
    let sum=0;
    for(i=0;i<ba.length;i++)
    {
        for(j=0;j<ba[i].p.length;j++)
        {
            sum+=ba[i].p[j]
        }
        
    }
    
    
    
    console.log(sum)

}
{
    const ba = [{p:[1,23,3,232]},{p:[1,23,-983,232]},{p:[1,23,3,232,212]}] 
    const sum=ba.flatMap((value)=>value.p).reduce((acc,value)=>acc+value,0)
    console.log(sum)
}





{

const ab = {a:{aa:4},pl:342}
const values=Object.values(ab).flatMap((value)=>typeof value=='object'?Object.values(value):[value]).reduce((acc,value)=>
acc+value,0)
console.log(values)

}

{

    const ab = {a:{aa:4},pl:342}
    let {a:{aa},pl}=ab
    console.log(aa+pl)
}

//---------finding average>
{
   
    const ba = [
        {p:[1,23,3,232]},
        {p:[1,23,-983,232]}, 
        {p:[1,23,3,232,212]}
        ];
        
        const ab=ba.flatMap((obj)=>obj.p)
        let length=ab.length;
        const sum=ab.reduce((acc,value)=>acc+value,0)
        console.log(sum/length)

}

//incresing the price by 10
{

    const ab = [{price:34,pl:34},{price:34,pl:34},{price:3434,pl:34}]
    ab.forEach((value)=>value.price+=10)
    console.log(ab)
}

{
    const ab = [{price:34,pl:34},{price:34,pl:34},{price:3434,pl:34}]
    const ba=ab.map((value)=>({
        ...value,
        price:value.price+=10
    }))
    console.log(ba)
    
}
//----------average>
{

    const ab = [{price:34,pl:34},{price:34,pl:34},{price:3434,pl:34}]
const ba=ab.map((value)=>({
    ...value,
    price:value.price+=10
}))
const sum=ba.reduce((acc,value)=>acc+value.price,0)
const  average=sum/ba.length
console.log(average)

}

{
    const ab = [{price:34,pl:34},{price:34,pl:34},{price:3434,pl:34}]
    const sum=ab.reduce((acc,value)=>acc+value.price,0)
    const length=ab.length
    console.log(sum/length)
}