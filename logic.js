//------------------------------------2 array merging without using inbuilt method>

{
const array=[1,2,3,4]
const array2=[5,6,7]
for(i=0;i<array2.length;i++)
{
    array[array.length]=array2[i]
}

console.log(array)
}


//-----------------i have two arrays i have to  add even and odd in seperate arrays without using an extra array>
{

const array=[1,2,3,4]
const array2=[5,6,7]
for(i=0;i<array2.length;i++)
{
 array[array.length]=array2[i];
}

let evenindex=0;
for(i=0;i<array.length;i++)
{
    if(array[i]%2==0)
    {
        let temp=array[i];
        array[i]=array[evenindex];
        array[evenindex]=temp;
        evenindex++;
    }
}


console.log("evennumbers",array.slice(0,evenindex))
console.log("odd numbers",array.slice(evenindex))
}


//--------------------Insert in same array without inbuilt method>
{

    let array = [10, 20, 40, 50];
    let insertAt = 2;   
    let newValue = 30;
    for(i=array.length;i>insertAt;i--)
    {
        array[i]=array[i-1];
    }
    
    array[insertAt]=newValue
    console.log(array)

}

//----------------------multiply all numbers with 2 and add into another array>
{
let array=[1,2,3,4,5];
let result=[]
for(i=0;i<array.length;i++)
{
    result[i]=array[i]*2
}
console.log(result)


}


//-----------------print 20 to 2 even number only using while loop (with if and without if)>
{
    let num=20;
    while(num>=2)
    {
        if(num%2==0)
        {
            console.log(num)
        }
        num-=2
    }

}


{
    let num=20;
    while(num>=2)
    {
        console.log(num)
        num-=2
    }

}

//--------------------------Generator function - multiplication table>
{
        function* multitable(number,limit)
        {  
            for(i=1;i<=limit;i++)
            {
                yield `${number} x ${i} = ${number*i}`
            }
        }

        const table=multitable(5,10);
        for(let value of table)
        {
            console.log(value)
        }
}
//--------------------------SUM OF NUMBER USING CALOLBACK>
{

        function sum(a,b,callback)
        {
            const result=a+b
            callback(result)
            
        }

        sum(5,6,function(result){
            console.log("the sum i=of the number is",result)
        })
}


//----------------------sort array using while loop withot another array>

{

        let array = [5, 3, 8, 4, 2];
        let i=0;
        while(i<array.length-1)
        {   
            if(array[i]>array[i+1])
            {
                [array[i],array[i+1]]=[array[i+1],array[i]] 
                i=0;
            }
            else{
                i++;
            }

        }
        console.log(array)
}



{
    let array = [5, 3, 8, 4, 2];
    for(i=0;i<array.length;)
    {
        if(array[i]>array[i+1])
        {
            [array[i],array[i+1]]=[array[i+1],array[i]]
            i=0;
        }
        else
        {
            i++;
        }
    }
    console.log(array)
        
}

//------------------------------deleting odd and replacing even with 0>


{
let array = [5, -4, 3, 2, -1, 0, 8, -7, 6];

let i=0;
while(i<array.length)
{
    if(array[i]%2!==0)
    {
        array.splice(i,1)
    }
    else{
        array[i]=0
        i++
    }
}

console.log(array)
}


{
    
    let array = [5, -4, 3, 2, -1, 0, 8, -7, 6];
    let n=array.length;
    let i=0;
    while(i<n)
    
    {
        
        if(array[i]%2==0)
        {
            for(j=i;j<n-1;j++)
            {
                array[j]=array[j+1]
            }
            n--;
            j--;
        }
        else{
            array[i]=0;
            i++;
        }
    }
    
    array.length=n;
    
    console.log(array)

}


// ----------------------------------palindrome>

{

    function palindrome(array)
    {
        let left=0;
        let right=array.length-1;
        while(left<right)
        {
            if(array[left]!=array[right])
            {
                return isPalindrome=false
            }
            left++;
            right--;
        }
        
        return isPalindrome=true
    }


  
    
    

}
