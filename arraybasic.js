
//10
const array=[3,2,5,8,9,7,15,11,1,22,34,19]
 let small=array[0];
 for(i=0;i<array.length;i++){
     if(array[i]<small){
         small=array[i];
     }
     
 }
console.log("smallest among the numbers",small)

//11 reversing an array without additional array


let left=0;
let right=array.length-1;
while(left<right){
    [array[left],array[right]]= [array[right],array[left]];
    left++;
    right--;
    
}


console.log(array)
// 12 Insert New value in an unsorted array at a specific position.
function addingtoUnsort(array,position,value){
   
    array.splice(position,0,value) 
      return array;
}
 console.log(addingtoUnsort(array,5,115))


 // 13 Sort elements of array in ascending order
 function ascendingsort(array){
    let temp=0;
    let n=array.length;
    for(i=0;i<n-1;i++){
       for(j=0;j<n-i-1;j++){
           
           if(array[j]>array[j+1]){
               temp=array[j];
               array[j]=array[j+1];
               array[j+1]=temp;
           }
        } 
        
    }
    
    return array
}


console.log(ascendingsort(array))
//014 Sort elements of array in descending order
function ascendingsort(array){
    let temp=0;
    let n=array.length;
    for(i=0;i<n-1;i++){
       for(j=0;j<n-i-1;j++){
           
           if(array[j]<array[j+1]){
               temp=array[j];
               array[j]=array[j+1];
               array[j+1]=temp;
           }
       
           
       } 
        
        
    }
    
    return array
    
}
console.log(ascendingsort(array))
//015 Insert New value in a sorted array.
let value=15;
let n=array.length;
array[n]=value;
n++;
let temp;

for(i=0;i<n-1;i++){
  for(j=i+1;j<n;j++){
      
      if(array[i]>array[j]){
          temp=array[i];
          array[i]=array[j];
          array[j]=temp
      }
  }
}

console.log(array)
//016 Move all zeros to the beginning of an array without sorting.
let tem,count=0;
for(i=0;i<array.length;i++){
    if(array[i]==0){
     temp= array[count];
     array[count]=array[i];
     array[i]=temp;
     count++
    }
    
    
}
console.log(array)

//17 Move all zeros to the end of an array

let count1=0;
let temp1;
for(i=0;i<array.length;i++){
    if(array[i]!==0){
        temp=array[count];
        array[count]=array[i];
        array[i]=temp;
        count++;
    }
}

console.log(array)
//018 Move all negative numbers to the beginning of an array without sorting
for(i=0;i<array.length;i++){
    if(array[i]<0){
        temp=array[count];
        array[count]=array[i];
        array[i]=temp;
        count++;
    }
    
}
console.log(array)

//19 Merge two unsorted arrays in sorted order
let n1=array1.length;
let n2=array2.length;
let array3=[];
let p=0;
let n=n1+n2;
for(i=0;i<n;i++){
    array3[i]=array1[i];
     if(i>n1-1){
         array3[i]=array2[p]
         p++;
     }
}

for(i=0;i<n;i++){
    for(j=i+1;j<n;j++){
        if(array3[i]>array3[j]){
            let temp;
            temp=array3[i];
            array3[i]=array3[j];
            array3[j]=temp;
        }
    }
}

console.log(array3)
//020 Find second largest element in an array without sorting.
let large=array[0];
let second=array[0];
for(i=0;i<array.length;i++){
    if(array[i]>large){
        second=large;
        large=array[i]
        
    }
    
    if(array[i]>second&&array[i]!=large){
        second=array[i]
    }
}

console.log("second largest number in the array",second)

 //021 Find second smallest element in an array without sorting.
 let small1=array[0];
let second1=array[0];
for(i=0;i<array.length;i++){
    if(array[i]<small1){
        second1=small;
        small1=array[i]
    }
    
    if(array[i]<second1&&array[i]!=small1){
        second1=array[i];
    }
}

console.log("second smallest of the array",second)

//022 Count the frequency of each element of an array.c

let freequency={};
for(i=0;i<array.length;i++){
    let item=array[i];
    freequency[item]=(freequency[item]||0)+1;
}

console.log(freequency)
//023 Print all unique elements in an array
let array2=[]
for(i=0;i<array.length;i++){
let count=0;
for(j=0;j<array.length;j++){
    if(array[i]==array[j]&&i!=j){
        count++;
    }
    
}
 if(count==0){
     array2.push(array[i]);
 }
   
}
console.log(array2)


{
let array = [1, 2, 3, 2, 4, 1, 5];
let result=[]
for(i=0;i<array.length;i++)
{
    let count=0;
    for(j=0;j<array.length;j++)
    {
        if(array[i]==result[j])
        {
            count++
            break;
        }
    }
    if(count==0)
    {
       result.push(array[i])
    }
    
    
    
}


console.log( result)

}




//024 Print duplicate elements in an array
 for(i=0;i<array.length;i++){
    let count=0;
    for(j=0;j<array.length;j++){
        if(array[i]==array[j]&&i!=j){
            count++;
        }
    }
    if(count!=0&&!array2.includes(array[i])){
        array2.push(array[i])
    }
}

{

    let array=[1,2,3,4,5,6,7,1,2]
    let result=[]
    for(i=0;i<array.length;i++)
    {
        let count=0;
        for(j=0;j<array.length;j++)
        {
            if(array[i]==array[j])
            {
                count++;
                
            }
        }
        
        let exist=0
        for(k=0;k<result.length;k++)
        {
            if(result[k]==array[i])
            {
                exist++;
                break
            }
        }
        
        if(count>1&&exist==0)
        {
            result.push(array[i])
        }
    }
    
    console.log(result)
}




{

    let result=[]
let array=[1,2,3,6,1,2];
for(i=0;i<array.length;i++)
{
    let exist=0;
    for(j=0;j<result.length;j++)
    {
        if(result[j]==array[i])
        {
            exist++
        }
    }
    if(exist==0)
    {
        result.push(array[i])
    }
}
console.log(result)
}

//---------------------------- just printing>
for(i=0;i<array.length;i++){
    let count=0;
    for(j=0;j<array.length;j++){
        if(array[i]==array[j]&&i!=j){
            if(i>j){
                break
            }
            count++;
        }
    }
    if(count!=0){
 console.log(array[i])
    }
}


//025 Find most repeated number in an array
let max=0;
  let maximum;
for(i=0;i<array.length;i++){
    let count=0;
    for(j=0;j<array.length;j++){
        if(array[i]==array[j]){
            count+=1;
        }
    }
    if(count>max){
        max=count;
         maximum=array[i];
    }
}

console.log(max)
console.log("maimum repeated array",maximum)

//026 Find array elements that occur 2 times in the array
for(i=0;i<array.length;i++){
    let count=0;
    for(j=0;j<array.length;j++){
        if(array[i]==array[j]){
            if(i>j){
                break;
            }
            count++
        }
    }
    if(count==2){
        console.log(array[i])
    }
}
//----------------------------------------->
{
    let freequency={};
    for(i=0;i<array.length;i++)
    {
        let item=array[i];
        freequency[item]=(freequency[item]||0)+1
      
       
    }
    
    for(let key in freequency)
    {
        
       if(freequency[key]==2) 
       {
           console.log(key)
       }
    } 

}




//027 Find prime numbers in an array
for(i=0;i<array.length;i++){
    let count=0;
    for(j=2;j<=array[i]/2;j++){
        if(array[i]%j==0){
            count++;
            break;
        }
    }
  if(count==0){
      console.log(array[i])
  }
}
//028 Find non-prime numbers in an array

for(i=0;i<array.length;i++){
    let count=0;
    for(j=2;j<=array[i]/2;j++){
        if(array[i]%j==0){
            count++;
            break;
        }
    }
    if(count!=0){
        console.log(array[i])
    }
}
//029 Remove all the odd numbers in an array
let n=array.length
for(i=0;i<n;i++){
    if(array[i]%2!=0){
        for(j=i;j<n-1;j++){
            array[j]=array[j+1];
        }
      
        n=n-1;
          i--;
    
    }
}


for(i=0;i<n;i++){
    console.log(array[i])
}
//----------------------another method>
for(i=0;i<array.length;i++){
    if(array[i]%2!=0)
    {
      array.splice(i,1)  
      i--
    }
}

console.log(array)

//30 Remove all the even numbers in an array
let n=array.length
for(i=0;i<n;i++){
    if(array[i]%2==0){
        for(j=i;j<n-1;j++){
            array[j]=array[j+1];
        }
      
        n=n-1;
          i--;
    
    }
}

for(i=0;i<n;i++){
    console.log(array[i])
}
//---------------->
for(i=0;i<n;i++){
    if(array[i]%2==0){
        array.splice(i,1)
    }
}
console.log(array)

//31Remove all the prime numbers in an array.
for(i=0;i<n;i++){
    count=0;
    for(j=2;j<=array[i]/2;j++)
    {
      if(array[i]%j==0){
           count++;
       break;
      }
    }
    if(count==0){
        for(j=i;j<n-1;j++){
            array[j]=array[j+1];
        }
         n--;
        i--;
        
    }
}
console.log(array.splice(0,n))
//032 Find non-prime numbers in an array and insert their double after the same.
for(i=0;i<array.length;i++){
    count=0;
    for(j=2;j<=array[i]/2;j++)
    {
     if(array[i]%2==0){
         count++;
         break;
     } 
    }
    
    if(count!=0){
        for(k=n;k>i;k--)
        {
            array[k]=array[k-1];
        }
        array[i+1]=array[i]*2;
        n++;
        i++;
    }
}

console.log(array)

//033 Replace prime numbers by their index position.
for(i=0;i<array.length;i++){
    count=0;
    for(j=2;j<=array[i]/2;j++)
    {
        if(array[i]%j==0){
            count++;
            break;
        }
        
    }
    if(count==0){
        array[i]=i;
    }
}
console.log(array)
//034 Remove all the duplicate elements in an array
let n=array.length;
for(i=0;i<n;i++){
    for(j=i+1;j<n;){
        if(array[i]==array[j])
        {
            for(k=j;k<n-1;k++)
            {
                array[k]=array[k+1]
            }
            n--;
          
        }
        else{
            j++
        }
        
    }
    
}

{
    let array=[2,3,4,5,6,1,7,8,9,10,1,2,5]
    let array2=[]
    for(i=0;i<array.length;i++)
    {
        count=0
        for(j=0;j<array2.length;j++)
        {
            if(array[i]==array2[j])
            {
                count++
                break
            }
        }
        if(count==0)
        {
            array2[array2.length]=array[i]
        }
    }
   
   console.log(array2)
}

console.log(array.slice(0,n))

//036 Find unique non-prime numbers in an array
for(i=0;i<array.length;i++)
    {
        let count=1;
        for(j=2;j<=array[i]/2;j++)
        {
            if(array[i]%j==0)
            {
                count=0;
                break;
            }
        }
        
        if(count==0)
        {
          flag=1;
          for(k=0;k<array.length;k++)
          {
              if(i!=k&&array[i]==array[k])
              {
                  flag=0;
              }
          }
            if(flag==1)
            {
                console.log(array[i])
            }
        }
       
    }

   // 037 Delete two elements after the occurrence of an even number
let n=array.length;
for(i=0;i<array.length;i++){
  if(array[i]%2==0)
  {
     if(i==n-1){
         
         n=n;
     }
     else if(i==n-2)
     {
         n=n-1;
     }
     else
     {
       for(j=i;j<n;j++)
       {
           array[j+1]=array[j+3];
           array[j+3]=array[j+4]
       } 
         n=n-2
     }
  }  
    
}

console.log(array.slice(0,n))
//038 Delete two elements after the occurrence of a prime number


for(i=0;i<n;i++)
{
   count=0;
   for(j=2;j<=array[i]/2;j++)
   {
      if(array[i]%j==0)
      {
          count++;
          break;
      }
       
   }
   if(count==0)
   {
       if(i==n-1)
       {
           n=n;
       }
       else if(i==n-2)
       {
           n=n-1;
       }
       else
       {
          for(k=i;k<n;k++)
          {
              array[k+1]=array[k+3];
              array[k+2]=array[k+4]
          }
           n=n-2
       }
       
   }
   
   
   
}

console.log(array.slice(0,n))

//39 Delete two elements after the occurrence of an odd number
for(i=0;i<n;i++)
{
    if(array[i]%2!=0)
    {
       if(i==n-1)
       {
          n=n; 
       }
       else if(i==n-2)
       {
           n=n-1;
       }
       else
       {
           for(k=i;k<n;k++)
           {
               array[k+1]=array[k+3];
               array[k+2]=array[k+4]
           }
           n=n-2;
       }
        
    }
    
}

console.log(array.slice(0,n))

//40 Delete three elements after the occurrence of an odd number
for(i=0;i<n;i++)
    {
        if(array[i]%2!=0)
        {
           if(i==n-1)
           {
              n=n; 
           }
           else if(i==n-2)
           {
               n=n-1;
           }
           else if(i==n-3)
           {
               n=n-2;
           }
           else
           {
               for(k=i;k<n;k++)
               {
                   array[k+1]=array[k+4];
                   array[k+2]=array[k+5]
                   array[k+3]=array[k+6]
               }
               n=n-3;
           }
            
        }
        
    }
    
    console.log(array.slice(0,n))
    //041 Find third largest number in an array
 let first=-Infinity;
let second=-Infinity
let third=-Infinity

for(i=0;i<array.length;i++)
{
  let num=array[i];
  if(num>first)
  {
      third=second;
      second=first;
      first=num;
  }
  
  else if(num>second&&num<first)
  {
      third=second;
      second=num;
  }
    
  else if(num>third&&num<second)
  {
      third=num
  }
}

console.log("third largest",third)

//42 Find third smallest number in an array.

let first=Infinity;
let second=Infinity
let third=Infinity

for(i=0;i<array.length;i++)
{
  let num=array[i];
  if(num<first)
  {
      third=second;
      second=first;
      first=num;
  }
  
  else if(num<second&&num>first)
  {
      third=second;
      second=num;
  }
    
  else if(num<third&&num>second)
  {
      third=num
  }
}

console.log("third smallest",third)

//43 Find Average of Prime and non prime numbers in an array
let p=0;
let sum=0;
let n=array.length;
for(i=0;i<n;i++)
{
    let count=0;
    for(j=2;j<=array[i]/2;j++)
    {
        if(array[i]%j==0)
        {
            count++;
            break;
        }
    }
    if(count==0)
    {
        sum+=array[i];
        p++;
    }
}


console.log("count of prime",p);
console.log("sum of prime",sum);
console.log("average of prime ",sum/p)
//044 Find the maximum and minimum element in an array
let max=array[0];
let min=array[0];
for(i=0;i<array.length;i++)
{
    if(array[i]>max)
    {
        max=array[i]
    }
    if(array[i]<min)
    {
        min=array[i]
    }
}

console.log("maximum value",max)
console.log("minimum value",min)
//045 C program to replace all prime numbers by 0 & even numbers by 1 in an array
for(i=0;i<n;i++)
    {
        count=0;
        for(j=2;j<=array[i]/2;j++)
        {
            if(array[i]%j==0)
            {
                count++;
                break;
            }
        }
        if(count==0)
        {
            array[i]=0
        }
        else if(array[i]%2==0)
        {
            array[i]=1;
        }
    }
    
    console.log(array)

    ///046 Remove odd numbers and find sum of the existing values in the array
    let count;
let sum=0;
let n=array.length
for(i=0;i<n;i++)
{
    if(array[i]%2!=0)
    {
        for(j=i;j<n;j++)
        {
            array[j]=array[j+1];
        }
         n--;
    i--;
    }
    else{
        sum=sum+array[i]
    }
   
}

console.log("rest of the array",array.slice(0,n))
console.log("sum of the rest of the array",sum)
//47 Find the average of all unique array elements

let count;
let n=array.length;
let sum=0;
let p=0
let array2=[]
for(i=0;i<n;i++)
{
    count=0;
    for(j=0;j<n;j++)
    {
        if(array[i]==array[j]&&i!=j)
        {
            count++
            break;
        }
    }
    
    if(count==0)
    {
        array2.push(array[i])
        sum+=array[i]
        p++;
    }
}


console.log(array2)
console.log("sum of unique",sum)
console.log("count of unique",p)
console.log("average of unique",sum/p)

//048 Delete an element from an array at specified position
let pos=4;

for(i=pos-1;i<n-1;i++)
{
    array[i]=array[i+1]
}
n--;
console.log(array.slice(0,n))

//49 Find factorial of largest number in an array.
let max=array[0];
let fact=1;
for(i=0;i<array.length;i++)
{
    if(array[i]>max)
    {
        max=array[i];
    }
}

for(i=1;i<=max;i++)
{
    fact*=i;
}

console.log("maximum value",max);
console.log("factorial of  the number",fact)
//50 If array sum is greater than 100 delete odd, if sum is less than 100 delete even numbers

for(i=0;i<n;i++)
    {
        sum+=array[i]
    }
    
    if(sum>=100)
    {
        for(i=0;i<n;i++)
        {
            if(array[i]%2!=0)
            {
                for(j=i;j<n;j++)
                {
                    array[j]=array[j+1]
                }
                n--;
                i--;
            }
        }
    }
    
    
    if(sum<100)
    {
        for(i=0;i<n;i++)
        {
            if(array[i]%2==0)
            {
                for(j=i;j<n;j++)
                {
                    array[j]=array[j+1]
                }
                n--;
                i--;
            }
        }
    }
    
    console.log("sum of the array",sum)
    console.log("after  array",array.slice(0,n))

//51 Delete smallest element in an array---------------------->
let min=array[0];
let minIndex;

for(i=0;i<n;i++)
{
    if(array[i]<min)
    {
        min=array[i];
        minIndex=i;
    }
}

for(i=minIndex;i<n-1;i++)
{
    array[i]=array[i+1];
}
n--;
i--;
console.log("array after",array.slice(0,n))

//52 find the majority element in the array
let count,majoritycount=0,majorityelement=-1;
for(i=0;i<n;i++)
{
    count=0;
    for(j=0;j<n;j++)
    {
        if(array[i]==array[j])
        {
            count++;
        }
    }
    if(count>majoritycount)
    {
        majoritycount=count;
        majorityelement=array[i]
    }
}

if(majoritycount>n/2)
{
    console.log("majoroty elemnt ",majorityelement)
}
else

{
    console.log("no majority element")
}





