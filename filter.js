
//----------------------------------evennumber>
const arr =[2,4,5,6,7,8,9,10];
const array=arr.filter((x)=>x%2==0)
console.log(array)

//---------------------------word length>5>
const words = ["apple", "banana", "grape", "pear", "mango"];
const words1=words.filter((x)=>x.length>5)
console.log(words1)

//----------------------------positive numbers only>>
{
const numbers = [-10, 15, -20, 30, -5, 40];
let array=numbers.filter((x)=>x>=0)
console.log(array)
}

//--------------------------------------names starts with A>
{
  const names = ["Alice", "Bob", "andrew", "Charlie", "Amanda"];
  const array=names.filter((x)=>x.startsWith("a")||x.startsWith("A"))
  console.log(array)
}

//-----------------------------age grtrthn 18>
{
    const people = [
        { name: "John", age: 17 },
        { name: "Jane", age: 20 },
        { name: "Mark", age: 15 },
        { name: "Emily", age: 22 }
    ];
    
    
    const people1=people.filter((x)=>x.age>=18)
    console.log(people1)
}

//--------------------------------filtering palindrome>

{
  const words = ["madam", "apple", "racecar", "banana", "level"];
  const words1=words.filter((x)=>x===x.split("").reverse().join(""))
  console.log(words1) 
   
}

// --------------------word include specific letter>

{
const words = ["apple", "banana", "grape", "mango", "cherry"];
let words1=words.filter((x)=>x.includes("e"))
console.log(words1)
}

//-----------------filtering based on datatype>
{
const mixedArray = [true, "apple", 42, false, null, true, "banana"];
const mixedArray1= mixedArray.filter((x)=>typeof x=="boolean")
console.log(mixedArray1)
 
}
//------------------filtering based on multiple datatypes>
const mixedArray = [true, "apple", 42, false, null, true, "banana"];
const mixedArray1=mixedArray.filter((x)=>typeof(x)=="boolean"||typeof x=="number")
console.log(mixedArray1)

//--------------------------woeds length>=3>>>>>>>>>>>
{
const words = ['hi', 'code', 'js', 'filter', 'a'];
const words1=words.filter((x)=>x.length>=3)
console.log(words1)

}

//-------------------------Return only truthy values from the array>

{
const mixed = [0, "hello", false, 42, null, "world", undefined];
const value=mixed.filter(Boolean)
console.log(value)
}
//----------------------------------------------Return only the users who are active.>

{
  const users = [
    { name: 'Alice', active: true },
    { name: 'Bob', active: false },
    { name: 'Eve', active: true }
  ];
  
  
  const value=users.filter((x)=>x.active==true)
  console.log(value)
}

//--------------------------------------------------unique values>
{
const values = [1, 2, 2, 3, 4, 4, 5];
const uniquevalues=[...new Set(values)]
console.log(uniquevalues)
}

//--------------------------------Return all events that happened after January 1, 2023.>
{
  const events = [
    { name: 'Event 1', date: '2022-12-15' },
    { name: 'Event 2', date: '2023-02-20' },
  ];
  
  
  const event1=events.filter((x)=>new Date(x.date)>new Date('2023-01-01'))
  
  console.log(event1)
}


//------------------------------Return students who scored above 90.>
{

  const students = [
    { name: 'Ravi', score: 85 },
    { name: 'Sara', score: 92 },
    { name: 'John', score: 88 },
  ];
  
  
  const mark=students.filter((x)=>x.score>=90)
  console.log(mark)
}

//--------------------------------------Return only the products that have stock > 0.
{
  const products = [
    { name: 'T-shirt', stock: 10 },
    { name: 'Jeans', stock: 0 },
    { name: 'Jacket', stock: 3 }
  ];
  
  
  
  const products1=products.filter((x)=>x.stock>0)
  console.log(products1)
}
//----------------------------Filter Emails Ending with ‘@gmail.com’
{
const emails = ['john@gmail.com', 'amy@yahoo.com', 'bob@gmail.com'];
const valid=emails.filter((x)=>x.endsWith("gmail.com"))
console.log(valid)
}

//-------------------------Return users who are between 18 and 30 years old>>>>>>>>>>
{
  const users = [
    { name: 'Alan', age: 17 },
    { name: 'Betty', age: 22 },
    { name: 'Charles', age: 35 },
  ];
  
  
  const  valid=users.filter((x)=>x.age>=18&&x.age<=30)
  console.log(valid)
  
}

//-----------------Return students who are in grade A and are active.>

{
  const students = [
    { name: 'Lily', grade: 'A', active: true },
    { name: 'Ron', grade: 'A', active: false },
    { name: 'Harry', grade: 'B', active: true }
  ];
  
  
  const valid=students.filter((x)=>x.grade=='A'&&x.active==true)
  console.log(valid)
}
//-----------------------------------Return sentences with more than 5 words.>
{
  const sentences = [
    "Hello world",
    "This is a long sentence with many words",
    "Short one"
  ];
  
  
  const  valid=sentences.filter((x)=>x.split(' ').length>5)
  console.log(valid)
}
//------------------Return only arrays that contain at least one element>
{
const array = [[], [1, 2], [], [3]];
const valid=array.filter((x)=>x.length>=1)
console.log(valid)
}
//-------------From the given array, return numbers that are divisible by 3 or 5.
{
const nums = [1, 3, 5, 10, 14, 15, 20, 22];
const nums1=nums.filter((x)=>x%3==0||x%5==0)
console.log(nums1)

}
