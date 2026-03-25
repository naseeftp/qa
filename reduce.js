//-----------------------------------Sum of all numbers in an array>
{
    const nums = [1, 2, 3, 4, 5];
    const sum=nums.reduce((acc,value)=>acc+value,0);
    console.log(sum)

}

//---------------------------------largest value>
{

    const nums = [10, 25, 7, 30, 18];
    const large=nums.reduce((acc,value)=>acc>value?acc:value,0);
    console.log(large)


}

//------------------------minimum value>
{
    const nums = [10, 25, 7, 30, 18];
    const small=nums.reduce((acc,value)=>acc<value?acc:value)
    console.log(small)
}

//-------------------------------total length of the character>
{
    const words = ["hello", "world", "js"];
    const totallength=words.reduce((acc,value)=>acc+value.length,0);
    console.log(totallength)
}
//--------------------------------flattening array using reduce>
{

    const nested = [[1, 2], [3, 4], [5]];
    const array=nested.reduce((acc,value)=>acc.concat(value),[])
    console.log(array)

}

//------------------------------------Count how many times each element appears>
{


    const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];


    const freequency=fruits.reduce((acc,value)=>{
        acc[value]=(acc[value]||0)+1
        return acc
        
        
    },{})
    console.log(freequency)

}


//---------------------------groupedbyage>

{

    const people = [
        { name: "Alice", age: 25 },
        { name: "Bob", age: 30 },
        { name: "Charlie", age: 25 }
      ];
      
      const groupedbyage=people.reduce((acc,value)=>{
      const age=value.age;
      if(!acc[age])
      {
          acc[age]=[]
      }
          
          acc[age].push(value)
          
          
          return acc
          
      },{})
      
      console.log(groupedbyage)

}


//-------------------------------------cart total price>

{

    const cart = [
        { item: "shirt", price: 20 },
        { item: "pants", price: 40 },
        { item: "shoes", price: 60 }
      ];
      
      
      const totalprice=cart.reduce((acc,value)=>acc+value.price,0);
      console.log(totalprice)

}



//---------------------Convert array of key-value pairs into object>
{
    const entries = [["name", "John"], ["age", 30], ["city", "New York"]];

    const reduce=entries.reduce((acc,[key,value])=>{
    acc[key]=value;
    
    return acc
        
        
    },{})

    console.log(reduce)

}