const products = [
    { name: "Shirt", price: 1200 },
    { name: "Pants", price: 1500 },
    { name: "Shoes", price: 3000 },
    { name: "Cap", price: 500 }
  ];


  //--------------------Sum of All Prices>
  {
    const sum=products.reduce((sum,product)=>sum+product.price,0)
    console.log(sum)
  }


  //-------------------------maximum value>
  {

    const  maximum=Math.max(...products.map((value)=>value.price))
    console.log(maximum)
  }
  
  {

        let max=products[0].price;

        for(i=0;i<products.length;i++)
        {
            if(products[i].price>max)
            {
                max=products[i].price
            }
        }

        console.log(max)
  }



  //--------------------------miimum value>
{
 
    const min=Math.min(...products.map((value)=>value.price))

    console.log(min)
}

{
    const min=products[0].price;
    for(i=0;i<products.length;i++)
    {
        if(products[i].price<min)
        {
            min =products[i].price
        }
        
    }

    console.log(min)
}

//------------------------Get the Product with the Highest Price>
{

    const maxproduct=products.reduce((max,value)=>max.price>value.price?max:value)
    console.log(maxproduct)
}