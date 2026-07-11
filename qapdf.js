
//----------------------------------given array  of numbers double each other using map>
{

        const numbers = [1, 2, 3, 4, 5];
        const doubled=numbers.map((number)=>number*2);
        console.log(doubled)
}


//-----------------------given array of strings capitatalize first letter of each string>

{

const words = ["apple", "banana", "cherry"];
const modified=words.map((value)=>value.charAt(0).toUpperCase()+value.slice(1))
console.log(modified)

}


//-------------------------------------  create a new array containing only names of these people using map>


{

    const people = [
        { name: "Alice", age: 25 },
        { name: "Bob", age: 30 },
        { name: "Charlie", age: 22 }
      ];
      
      const names=people.map((value)=>value.name)
      console.log(names)
}


//----------------------------------multiplying numbers in array using it index>

{

    const numbers = [2, 4, 6, 8];
    const newarray=numbers.map((value,index)=>value*index)
    console.log(newarray)
}
//------------array of even numbers double>

{

    const numbers = [1, 2, 3, 4, 5, 6,10];
    const even=numbers.filter((x)=>x%2==0).map((x)=>x*2)
    console.log(even)

}
//----------------------2d array of numbers  transform it into a new 2d array where each number is squared using map>
{
    const numbers = [
        [1, 2],
        [3, 4],
        [5, 6]
      ];
      
      const modified=numbers.map(x=>
      x.map(value=>value*value)
      )
      
      
      console.log(modified)
}


//-------- filterout  the strings  that contain fewer than  5 charcters  and capitalize the first letter of each remaining string using map>
{
    const words = ["apple", "cat", "banana", "dog", "elephant"];
    const modified=words.filter((x)=>x.length>=5)
    .map((value)=>value.charAt(0).toUpperCase()+value.slice(1))
     console.log(modified)

}

//--------------------- number  is replaced by "even" if its even   and "odd"   if it is odd using map>

{

        const numbers = [1, 2, 3, 4, 5, 6];

        const modified=numbers.map((x)=>x%2==0?"even":"odd")

        console.log(modified)
}

//--------------------------an array of strings transform eacch string to uppercase   and then append "-LENGTH:{length}"  to each  string   indicating its length  using map>

{
    const words = ["apple", "banana", "kiwi"];

    const filtered=words.map((word)=>{
      const upper=word.toUpperCase();
      const length=word.length;
      return `${upper}-LENGTH ${length}`
        
        
    });
    
    console.log(filtered)



}

//------------------------array of strings   of  reprsenting products with name and price  properties filterout the product with  price   greather than 50>
{

    const products = [
        { name: "Shirt", price: 40 },
        { name: "Shoes", price: 60 },
        { name: "Hat", price: 25 },
        { name: "Jacket", price: 80 }
      ];
      
      
      const flteredproduct=products.filter((product)=>product.price<=50)
      
      console.log(flteredproduct)

}


// -----------------------filtering  world largeerthan 5>
{

    const words = ["apple", "cat", "banana", "dog", "elephant"];
    
    const filtered=words.filter((value)=>value.length>=5)
    console.log(filtered)
       
}

//----------------numbers >100 and number<1000>
{

    const numbers = [50, 150, 999, 1000, 2000, 75, 500];
    const filtered=numbers.filter((num)=>num>100&&num<1000);
    console.log(filtered)

}

//------------------- students who are younger than 18 and have a grade lower than 80>
{

    const students = [
        { name: "Alice", age: 17, grade: 75 },
        { name: "Bob", age: 18, grade: 82 },
        { name: "Charlie", age: 16, grade: 85 },
        { name: "David", age: 17, grade: 70 },
        { name: "Eve", age: 19, grade: 78 }
      ];
      
      
      const filterd=students.filter((student)=>student.age<18&&student.grade<80)
      console.log(filterd)

}

//-------------------employees who are older than 30 and work in the "Sales" department.>
{

    const employees = [
        { name: "John", age: 28, department: "Marketing" },
        { name: "Jane", age: 35, department: "Sales" },
        { name: "Mike", age: 40, department: "Sales" },
        { name: "Sara", age: 32, department: "HR" },
        { name: "Tom", age: 25, department: "Sales" }
      ];
      
      
      const filtered=employees.filter((x)=>x.age>30&&x.department.toLowerCase()=='sales')
      
      
      console.log(filtered)

}


//------------------ remove duplicate numbers from an array>


{

    const numbers = [1, 2, 2, 3, 4, 4, 5];
    const filterd=numbers.filter((value,index)=>numbers.indexOf(value)==index)
    console.log(filterd)

}


{

    const numbers = [1, 2, 2, 3, 4, 4, 5];
    const filterd=[...new Set(numbers)];
    console.log(filterd) 
}



//---------------filterout  the false values>

{

    const mixedArray = [0, 1, "hello", "", null, undefined, true, false, NaN, "world"];
    const filterd= mixedArray.filter(Boolean)
    console.log(filterd)   
}

//-----------------numbers and strings only>
{

    const mixedArray = [0, 1, "hello", "", null, undefined, true, false, NaN, "world"];

    const filtered = mixedArray.filter(item => 
      typeof item === "number" || typeof item === "string"
    );
    
    console.log(filtered);

}

//---------------- numbers that are common to both arrays>
{

    const array1 = [1, 2, 3, 4, 5];
    const array2 = [3, 4, 5, 6, 7];
    
    
    const filtered=array1.filter((x)=>array2.includes(x))
    console.log(filtered)

}

//-----------filter out numbers that are present in the first array but not in the second array,>
{
    const array1 = [1, 2, 3, 4, 5,9];
    const array2 = [3, 4, 5, 6, 7];

    const filtered=array1.filter((value)=>!array2.includes(value))
    console.log(filtered)


}



//--------write a function that takes an array  of numbers and returns a promise that resolves with  the sum of all array >
{
    
    
    const mypromise=new Promise((resolve,reject)=>{
        
        const isallnumbers=numbers.every(num=>typeof num=='number');
        if(!isallnumbers)
        {
            reject("array must contain only number");
        }
        
        
        const sum=numbers.reduce((acc,value)=>acc+value,0)
        
        resolve(sum)
        
    })

    mypromise
    .then((result)=>{
        console.log(result)
    })
    .catch((error)=>console.log(error))


}


{


        function sumArray(numbers)
        {
            return new Promise((resolve,reject)=>{
                const Allnumbers=numbers.every((num)=>typeof num==="number");
                if(!Allnumbers)
                {
                    
                return reject("array must be only numbers")  
                }
                
                const sum=numbers.reduce((acc,value)=>acc+value,0)
                resolve(sum)
                
                
                
                
            })  
            
            
            
        }

        sumArray([1,2,3,4,5])
        .then((result)=>{
            console.log(result)
        })
        .catch((error)=>{
            console.log(error)
        })
}

//filter an array of numbers asynchronusly using promises, returning a promise that   resolved with filtered array
{

    console.log("hiiiiiiiii")
    function evenarray(numbers)
    {
        return new Promise((resolve,reject)=>{
            const every=numbers.every((num)=>typeof num=='number')
            if(!every)
            {
                return reject("every element in array should be numbers")
            }
          setTimeout(()=>{
                
            const filtered=numbers.filter((value)=>value%2==0)
             resolve(filtered)
          },5000)
            
        })
    }
    
    
    evenarray([1,2,3,4,5,6,7,8,9,10])
    .then((result)=>{
        console.log(result)
    })
    .catch((error)=>{
        console.log(error)
    })
}


//   array=[2,5,7,9];  to [ 7, 9, 2, 5 ]

{
    
    let array=[2,5,7,9];
    let result=array.slice(2).concat(array.slice(0,2))
    console.log(result)
}

// squares the even numbers in the array;
{
    let array=[1,2,3,4,5,6,7,8,9,10];
    let result=[]
    for(i=0;i<array.length;i++)
    {
        if(array[i]%2==0)
        {
            result.push(array[i]*array[i])
        }
        else
        {
            result.push(array[i])
        }
    }

    console.log(result) 
    
}


//  target sum=15
{

let array = [2, 4, 6, 8, 9, 7, 15];
let target=15;
let result=[]

for(i=0;i<array.length;i++)
{
    if(array[i]==target)
    {
        result.push([array[i]])
    }
    
    for(j=i+1;j<array.length;j++)
    {
        if(array[i]+array[j]==target)
        {
            result.push([array[i],array[j]])
        }
         for(k=j+1;k<array.length;k++)
    {
        if(array[i]+array[j]+array[k]==target)
        {
            result.push([array[i],array[j],array[k]])
        }
    }
    }
    
   
}

console.log(result)
}



//printing prime numbers among a range
{

let start=1;
let end=10;

for(i=start;i<=end;i++)
{
  let  isPrime=true
    if(i<2)
    {
        isPrime=false;
    }
    else
    {
        for(j=2;j<=Math.sqrt(i);j++)
    {
      if(i%j==0)
      {
          isPrime=false;
          break
      }
    }
    }
    if(isPrime)
    {
        console.log(i)
    }
}

}


//---------------------duplicate>
{
let array = [2, 3, 5, 6, 3, 2, 7, 8, 5]
let result=[]
for(i=0;i<array.length;i++)
{    
    let count=0
    for(j=0;j<array.length;j++)
    {
        if(i!=j&&array[i]==array[j])
        {
            count++
        }
    }
    if(count!=0&&!result.includes(array[i]))
    {
       result.push(array[i])
    }
}

console.log(result)
}

//square the odd number cube the even number
 {
        let array=[1,2,3,4,5,6,7];
    for(i=0;i<array.length;i++)
    {
        if(array[i]%2==0)
        {
            array[i]=array[i]*array[i]*array[i]
        }
        else
        {
            array[i]=array[i]*array[i]
        }
    }

    console.log(array)
}


//write a program to  remove and print either the even or odd numbers from an array
{
    let array = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    let type='even'
    let removed=[]
    let remaining=[];

    for(i=0;i<array.length;i++)
    {
        if(type=='even'&&array[i]%2==0)
        {
            removed[removed.length]=array[i]
        }
        else if(type=='odd'&&array[i]%2!=0)
        {
            removed[removed.length]=array[i]
        }
        else{
            remaining[remaining.length]=array[i]
        }
    }

    console.log(removed)

}



let s='hi my name is naseef'
let a=s.split(' ').map((value,index)=>{
    if(index%2==0){
       return value.split('').reverse().join('')
    }
    else
    {
        return value
    }
}).join(' ')
console.log(a)


//flatten object

function flattenObject(obj,parent='',result={}){
    for(let key in obj)
    {
        let newKey=parent?`${parent}.${key}`:key;
        if(typeof obj[key]==='object'&&obj[key]!=null){
          flattenObject(obj[key],newKey,result)
        }
        else{
            result[newKey]=obj[key]
        }
    }
    return result
}
const obj = {
  newObj: {
    obj2: {
      obj5: {
        one: 1,
      },
    },
    obj3: {
      obj4: {
        two: 2,
      },
    },
  },
};

console.log(flattenObject(obj))


//calculate total price
const orders = [
  {
    orderId: 101,
    items: [
      { name: "Monitor", price: 500, quantity: 2 },
      { name: "Cable", price: 100, quantity: 3 }
    ]
  },
  {
    orderId: 102,
    items: null
  },
  {
    orderId: 103,
    items: [
      { name: "Laptop", price: 1000, quantity: 1 }
    ]
  }
];

function totalPrice(orders,id){
   let sum =0,Found=false;; 
   for(let order of orders){
       if(order.orderId==id){
           Found=true;
           if(!order.items||order.length==0){
               return 'no items'
           }
           for(let item of order.items){
               sum+=item.quantity*item.price
           }
       }
   }
   if(!Found){
       return 'order is not found' 
   }
   return sum
}
console.log(totalPrice(orders,104))

//todo using use reducer
import React from 'react';
import { useReducer,useState} from 'react'

function toDoReducer(state,action){
switch(action.type){
case 'add':
return [...state,action.payload];

case 'delete':
return state.filter((_,index)=>
  index!=action.payload
)

default:
return state;
}

}

function App(){
  const [input,setInPut]=useState('');
  const [todos,disptach]=useReducer(toDoReducer,[]);
  const addTask=()=>{
    if(input.trim()===''){
      alert('enter a valid task')
      return
    }
  disptach({
    type:'add',
    payload:input
  })
  setInPut('')

  }

  return(
    <>
    <input placeholder='enter your task' value={input} onChange={(e)=>setInPut(e.target.value)}></input>
    <button onClick={addTask}> add task</button>
    <ul>
    {todos.map((todo,index)=>(
      <li key={index}>{todo}
      <button onClick={()=>disptach({type:'delete',payload:index})}>delete</button>
      </li>
      
    ))}
    
    
    </ul>
    
    </>
  )
  

}

export default App
