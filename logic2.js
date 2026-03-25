
//---------------------------------Prime Number CheckWrite a program to check whether a number is prime or not>
{

function prime(num)
{
    if(num<=1) return false;
    if(num==2)  return true;
    for(i=2;i<=Math.sqrt(num);i++)
    {
        if(num%i==0)
        return false;
    }
    return true
}

const num=28;
if(prime(num)){
    consoe.log(`${num} is a prime number`)
}
else{
    console.log(`${num} is not a prime number`)
}
}

//-----------------2. Even Numbers from 100 to 0 Print even numbers from 100 to 0 using a while loop.>
{
    i=100;
    while(i>=0)
    {
        console.log(i)
        i-=2
    }
}

//-------------------------------3. Sum of Numbers Using While Loop Find the sum of numbers from 1 to N using a while loop.>
{
    let n=10;
    let sum=0;
    let i=1;
    while(i<=n)
    {
        sum+=i
        i++
    }
    console.log(sum)

}

//--------------------------4. Reverse an Array Reverse an array using a for loop.>
{
    let array = [1, 2, 3, 4, 5];

    for(let left=0,right=array.length-1;left<right;left++,right--)
    {
        [array[left],array[right]]=[array[right],array[left]]
    }

    console.log(array)
}

//-------------------------Check whether a given string or number is a palindrome>
{
    let input=121;
    palindrome=true;
    for(i=0;i<input.length/2;i++)
    {
        if(input[i]!==input[input.length-1-i])
        {
            palindrome=false;
            break;
        }
    }
    
    if(palindrome)
    {
        console.log(input+"is palindrome")
    }else
    {
         console.log(input+"is not palindrome")
    }

}

//intghe case of number
{
    
        let number=121
        let input=number.toString();
        palindrome=true;
        for(i=0;i<input.length/2;i++)
        {
            if(input[i]!==input[input.length-1-i])
            {
            palindrome=false;
            break;
            }
            
        }
        if(palindrome)
        {
            console.log("entred number is palindrome")
        }else
        {
            console.log("entred number is not palindrome")
        }

}


//-------------------Print the Fibonacci series up to the Nth number.>
{
    let n=10;
    let first=0;
    let second=1;
    for(i=0;i<n;i++)
    {
      console.log(first);
      let next=first+second;
      first=second;
      second=next
        
    }

}

{

    function fibonacci(n)
    {
        let fib=[0,1];
        for(i=2;i<=n;i++)
        {
            fib[i]=fib[i-1]+fib[i-2]
            console.log(fib[i])
        }
    
    }
    
    fibonacci(7)

}

//-----------------Count Digits in a Number>

{
    let number = 234051;
    let count = 0;

    while(number>0)
    {
        number=parseInt(number/10)
        count++;
    }
    console.log("count of the number",count)
}

//--------------------------------reversing a string using inbuilt>
{
    let word ="naseef"
    let reverse1=number.split("").reverse().join("")
    console.log(reverse1)

}



//--------------------------------reversing a string using  without inbuilt>

{

        let word ="naseef"
        let reversed="";

        for(i=word.length-1;i>=0;i--)
        {
            reversed+=word[i]
        }

        console.log(reversed)
}

//---------------------------------count of vowels  in a string>
{

    let str = "Hello World";
    let vowels="aeiouAEIOU";
    let count=0;


    for(let ch of str)
    {
        if(vowels.includes(ch))
        count++;
    }

    console.log("count of vowels in string is",count)

}

//---------------------------------Find the sum of digits of a given number>
{
    let number=123456;
    let sum=0;
    while(number>0)
    {
        let digit=number%10
        sum+=digit;
        number=parseInt(number/10)
    }

    console.log(sum)
}

//---------------------------------------Find the GCD of two numbers.>
{
    let a = 36;
    let b = 60;
    let gcd = 1;
    
    for(i=0;i<=a&&i<=b;i++)
    {
        if(a%i==0&&b%i==0)
        {
            gcd=i;
        }
    }
    
    console.log(gcd)
}

//-----------------------------------lcm of two numbers>
{
    let a = 12;
    let b = 18;
    let max=a>b?a:b
    let lcm=max;
    while(true)
    {
        if(lcm%a==0&&lcm%b==0)
        {
            break;
        }
        lcm++;
    }
    console.log(lcm)
}
//------------------------------Check if a number is an Armstrong number.>
{
        let number = 153;
        let string=number.toString();
        let count= string.length;
        let sum=0;

        for(let value of string)
        {
            let digit=Number(value)
            sum+=digit**count;
        }


        if(sum===number)
        {
            console.log("entered number is amstrong")
        }
        else{
            console.log("entered number is not amstrong")
        }
}

//--------------------------------leap year>
{
        let year = 2001;
        if((year%4==0&&year%100!=0)||year%400==0)
        {
            console.log("its a leap year")
        }else{
            console.log("its not a leap year")
        }
}

//----------------------------Find the missing number from an array containing numbers 1 to N.>
{
        let array = [1, 2, 4, 5];
        let n=5;
        let actualsum=n*(n+1)/2;
        let sum=0;
        for(i=0;i<array.length;i++)
        {
            sum+=array[i]
        }

        let missing_number=actualsum-sum;

        console.log(missing_number)
}


//------------------Reverse the words in a sentence, not the individual characters.>
{
    let sentence = "I love JavaScript";
    let reversed=sentence.split(" ").reverse().join(" ")
    console.log(reversed)

}

{

    let sentence = "I love JavaScript";
    let word="";
    let result="";
    for(i=sentence.length-1;i>=0;i--)
    {
        
        if(sentence[i]!==" ")
        {
            word=sentence[i]+word
        }
        else
        {
          result+=word+" "
          word="";
        }
        
        
    }
    result+=word;
    console.log(result)
}
//-------------------------middlelementof an array>
{
    let array = [10, 20, 30, 40, 50];
    let n=array.length;
    let mid=(n-1)/2;
    let midel=array[mid]
    console.log(midel)
}


//----------------------------check perfect or not>
{
        let number = 28;
        let sum=0;

        for(i=1;i<number;i++)
        {
            
            if(number%i==0)
            {
                sum+=i
            }
        }

        if(sum==number)
        {
            console.log("entered number is perfect")
        }
        else{
            console.log("entered number is not perfect")
        }
}

//Swap Two Numbers Without Using a Third Variable
{

        let a = 5;
        let b = 3;
        a=a+b;
        b=a-b;
        a=a-b
        console.log(a)
        console.log(b)
}


//----------------Count the Occurrence of a Character in a String>
{
    let str = "programming";
    let character="g"
    let count=0;
    for(i=0;i<str.length;i++)
    {
        if(str[i]=="g")
        {
            count++;
        }
    }

    console.log(`the letter ${character} occurs ${count}`)
}


//----------------37. Find the Longest Word in a Sentence>
{
    let sentence = "I love JavaScript programming";
    let longest= sentence.split(" ").reduce((x,y)=>x.length>y.length?x:y)
    console.log("longest word--->",longest)
      
}


{

            let sentence = "I love JavaScript programming";

        let word=""
        let largest="";
        for(i=0;i<sentence.length;i++)
        {
            if(sentence[i]!==" ")
            {
            word+= sentence[i]
            }
            else
            {
            if(word.length>largest.length)
            {
                largest=word;
            }
            word=""
            }
        }

        if(word.length>largest.length)
        {
                largest=word;
        }

        console.log(largest)
}

//------------------Convert a String to Lowercase>
{
    let text = "Hello WORLD!";
    let lowerd=text.toLowerCase();
    console.log(lowerd)
}
// ---------------------Check if a String is a Substring of Another>
{
    let mainStr = "JavaScript is powerful";
    let subStr = "power";
    
    if(mainStr.includes(subStr)){
        console.log("it is a substring")
    }
    else{
        console.log("it is not substring")
    }
}

//-----------------Remove all spaces from a string.>
{
    let str = "Hello World, how are you?";
    let result="";
    for(i=0;i<str.length;i++)
    {
        if(str[i]!==" ")
        {
            result+=str[i]
        }
    }

    console.log(result)

}