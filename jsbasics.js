
//-------------------------------------shallow copy>
const person=
{
   
   name:"naseef",
   age:20,
   place:"tanur",
   address:
   {
   address:"tp house",
   pin:676302
   }
    
    
}




const person1=Object.assign({},person)
person1.name="sarah"
person1.address.pin=676678

console.log(person1)
console.log(person)

//------------------------------------deeepcopy>>>>>>>>
{
 const person=
{
   name:"naseef",
   age:20,
   place:"tanur",
   address:
   {
   address:"tp house",
   pin:676302
   }
    
    
}

const person1=JSON.parse(JSON.stringify(person))
person1.address.pin=678881
console.log(person1)
console.log(person)
}



//---------------------------------------------call >

{
    const person={
        name:"naseef",
        place:"tanur",
         getname(age,pin)
         {
             console.log("details of the person",this.name,`${age},${pin}`)
         }
        
        }
        
        const person2={
        name:"sarah"    
            
            
        }
        person.getname.call(person2,25,676302)
        
}
//-----------------------------apply>
{
    const person={
        name:"naseeef",
        getdetails(age,place)
        {
            console.log(this.name,`${age},${place}`)
        }
    }
    
    const person2={
        name:"sarah"
    }
    
    person.getdetails.apply(person2,[25,"pmna"])
}
//-----------------------------------bind>
{
    const person={
        name:"naseef",
        place:"tanur",
        getdetails(age,pin)
        {
            console.log(this.name,`${age},${pin}`)
        }
        
        
    }
    
    
    const person2={
        name:"sarah"
    }
    
    const a=person.getdetails.bind(person2,25,676302)
    a()
}



//------------------------------------------------only printing the firstname>
const people = [
    { firstName: 'Alok', lastName: 'Raj', age: 23 },
    { firstName: 'Ashish', lastName: 'Kumar', age: 29 },
    { firstName: 'Ankit', lastName: 'Roy', age: 29 },
    { firstName: 'Pranav', lastName: 'Mukherjee', age: 50 }
  ];
  
  
  const firstname=people.map((x)=>x.firstName);
  console.log(firstname)


  
//--------------------------for in>
{

    const address = {
        street: "123 Main St",
        city: "New York",
        zip: "10001"
      };
      
      for(let value in address)
      {
          console.log(`${value}:${address[value]}`)
          
      }

}

//---------------------- ----------------------------------------
   

let obj = { a:10, b:20, c:30, d:40 };

   // -------------------------------------------finding the largest and second largest value;
   {
    let obj = { a: 10, b: 20, c: 30, d: 40 };

    let first=-Infinity;
    let second=-Infinity;
    
    for(let  key in obj)
    {
       let value=obj[key] ;
       if(value>first)
       {
           second=first;
           first=value
       }
       else if(value>second&&value!=first)
       {
           second=value;
       }
        
        
    }
    console.log(first)
    console.log(second)

   }

//-----------------------------------sum of values>
{
    let sum=0;
    for(let key in obj)
    {
        sum+=obj[key]
    }
    
    console.log(sum)


}

//----------------Find the largest value and the key>

{

    let largest=-Infinity;
    let largekey=""
    for(let value in obj)
    {
       if(obj[value]>largest) 
       {
           largest=obj[value];
           largekey=value;
           
       }
        
    }
    
    console.log("largest value",largest);
    console.log("largest value key",largekey)
}


//---------------------------------------------------Print keys and values in the object>
{
    for(let key in obj)
        {
            console.log(`${key} :${obj[key]}`)
        }

}


//------------------------------Find sum of even values>

{
    let sum=0;
    for(let key in obj)
    {
      if(obj[key]%2==0)
      {
          sum+=obj[key]
      }
    }
    console.log(sum)

}

//------------------------------------Find sum of  odd values>

{

    let sum=0;
    for(let value in obj ){
        if(obj[value]%2!=0)
        {
            sum+=obj[value]
        }
        
    }
    
    console.log("sum of odd",sum)  
}

//----------------------------------.Find all keys whose values>10>

{
    for( let key in obj)
        {
            if(obj[key]>10)
            {
                console.log(key)
            }
            
        }
}

//-----------------------------------swap the key and value>
{
    let swap={};
    for(let key in obj)
    {
        let value=obj[key];
        swap[value]=key
    }
    
    console.log(swap)

}
//-------------------------------------Count the number of keys in an object>
{

    let count=0;
    for(let key in obj)
    {
        count++;
    }
    console.log(count) 
}


//-------------------------------------Reverse the object >

{

let keys=[];
for(let key in obj)
{
    
 keys.push(key)
    
}

let reversed={}
for(i=keys.length-1;i>=0;i--)
{
   
   let key=keys[i];
   reversed[key]=obj[key]
    
}

console.log(reversed)
}

//------------------------------Check if a value exists in the object>

{

    let obj={a:10,b:20,c:90,d:45};


    let isfound=false
    let searchvalue=45
    
    for(let key in obj)
    {
        if(obj[key]==searchvalue)
        {
          isfound=true;
          break;
        }
    }
    
    if(isfound==true)
    {
        console.log("value founded")
    }
    else
    {
        console.log("value not founded")
    }

}

//------------------------------------Find the average of all values in an object>

{
    let sum=0;
    let count=0;
    
    for(let key in obj)
    {
        sum+=obj[key];
        count++;
    }
    
    console.log("sum: ",sum)
    console.log("count of values: ",count);
    console.log("average of values",sum/count)



}

//-------------------------------.Change all values to their double >
{
    for(let key in obj)
        {
          obj[key]=obj[key]*2  
            
        }
        
        console.log(obj)
}

//---------------------------.Delete all keys where value < 15>
{

    for (let key in obj)
        {
           if(obj[key]<15) 
           {
               
               delete obj[key]
           }
            
            
        }
        
        console.log(obj)

}

//----------------------------merge two object>
{

    let obj={a:4,b:3};
    let obj2={c:34,d:6};
    
    let merge={};
    for(let key in obj)
    {
        merge[key]=obj[key]
    }
    
    for(let key in obj2)
    {
        
       merge[key] =obj2[key]
    }
    
    console.log(merge)

}



//--------------------------------------Check if a key exists in an object.>
{

    let obj={a:45,b:90,c:23}

    if(  "a"  in  obj ){
          console.log("yes")
    }else{
         console.log("no")
     }
}


//-------------------------------.Check if a value exists in an object>
{
    
    let obj={a:45,b:90,c:23}
    let valuetocheck=23
    let exist=false;
    
    for(let key in obj)
    {
     if(obj[key]===valuetocheck) 
     {
         exist=true;
         break;
     }
        
        
    }
    
    if(exist==true)
    {
        console.log("value to check exixt in object")
    }
    else
    {
        console.log("value to check not exixt in object") 
    }
}


//------------------------Convert array of objects to a single object using a property as key>

{
        let users=[{ id: 1, name: "Alice" },
            { id: 2, name: "Bob" },
            { id: 3, name: "Charlie" }]


    let result={}

    for(i=0;i<users.length;i++)
    {
    let key=users[i].id;
    result[key]=users[i]
    }

    console.log(result)
}