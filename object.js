const products = [
    {
      id: "prod_001",
      name: "Men's Cotton Casual Shirt",
      brand: "Nord",
      price: 999,
      discount: { percentage: 10, validTill: "2025-05-30" },
      categories: ["Men", "Shirts", "Casual Wear"],
      stock: { total: 120, sizes: { S: 20, M: 40, L: 35, XL: 25 } },
      images: ["shirt-front.jpg", "shirt-back.jpg"],
      tags: ["cotton", "comfortable", "summer", "new_arrival"],
      isAvailable: true
    },
    {
      id: "prod_002",
      name: "Floral Print Maxi Dress",
      brand: "Nord",
      price: 1899,
      discount: { percentage: 15, validTill: "2025-06-10" },
      categories: ["Women", "Dresses", "Summer Collection"],
      stock: { total: 90, sizes: { XS: 15, S: 25, M: 30, L: 20 } },
      images: ["dress1.jpg", "dress2.jpg"],
      tags: ["floral", "maxi", "women", "trending"],
      isAvailable: true
    },
    {
      id: "prod_003",
      name: "Slim Fit Blue Jeans",
      brand: "DenimAce",
      price: 1499,
      discount: { percentage: 20, validTill: "2025-05-15" },
      categories: ["Men", "Jeans", "Denim"],
      stock: { total: 100, sizes: { 28: 10, 30: 25, 32: 35, 34: 30 } },
      images: ["jeans1.jpg"],
      tags: ["slim", "denim", "blue", "stylish"],
      isAvailable: true
    },
    {
      id: "prod_004",
      name: "Unisex Oversized Hoodie",
      brand: "Nord Streetwear",
      price: 1299,
      discount: { percentage: 5, validTill: "2025-07-01" },
      categories: ["Unisex", "Hoodies"],
      stock: { total: 80, sizes: { M: 20, L: 30, XL: 30 } },
      images: ["hoodie-front.jpg", "hoodie-back.jpg"],
      tags: ["oversized", "hoodie", "unisex", "winter"],
      isAvailable: true
    },
    {
      id: "prod_005",
      name: "Running Shoes ProMax",
      brand: "SprintX",
      price: 2199,
      discount: { percentage: 25, validTill: "2025-05-20" },
      categories: ["Footwear", "Men", "Sports"],
      stock: { total: 60, sizes: { 7: 10, 8: 15, 9: 20, 10: 15 } },
      images: ["shoes1.jpg", "shoes2.jpg"],
      tags: ["sports", "shoes", "lightweight", "running"],
      isAvailable: true
    },
    {
      id: "prod_006",
      name: "Leather Sling Bag",
      brand: "Bagistry",
      price: 1299,
      discount: { percentage: 10, validTill: "2025-06-15" },
      categories: ["Women", "Accessories", "Bags"],
      stock: { total: 45 },
      images: ["bag1.jpg"],
      tags: ["leather", "sling", "bag", "trending"],
      isAvailable: true
    },
    {
      id: "prod_007",
      name: "Chronograph Watch Black Edition",
      brand: "TimeVerse",
      price: 2999,
      discount: { percentage: 30, validTill: "2025-05-25" },
      categories: ["Men", "Accessories", "Watches"],
      stock: { total: 70 },
      images: ["watch1.jpg"],
      tags: ["chronograph", "watch", "accessory", "black"],
      isAvailable: true
    },
    {
      id: "prod_008",
      name: "Retro Round Sunglasses",
      brand: "ShadeCraft",
      price: 799,
      discount: { percentage: 5, validTill: "2025-06-01" },
      categories: ["Women", "Accessories", "Sunglasses"],
      stock: { total: 60 },
      images: ["sunglasses1.jpg"],
      tags: ["retro", "sunglasses", "round", "women"],
      isAvailable: true
    },
    {
      id: "prod_009",
      name: "Cartoon Print T-Shirt",
      brand: "KiddoWear",
      price: 499,
      discount: { percentage: 10, validTill: "2025-05-31" },
      categories: ["Kids", "T-Shirts"],
      stock: { total: 75, sizes: { 2: 10, 4: 20, 6: 25, 8: 20 } },
      images: ["kids1.jpg"],
      tags: ["kids", "tshirt", "cartoon", "soft"],
      isAvailable: true
    },
    {
      id: "prod_010",
      name: "Genuine Leather Wallet",
      brand: "CarryOn",
      price: 899,
      discount: { percentage: 18, validTill: "2025-06-05" },
      categories: ["Men", "Accessories", "Wallets"],
      stock: { total: 90 },
      images: ["wallet1.jpg"],
      tags: ["leather", "wallet", "brown", "men"],
      isAvailable: true
    }]



    //-------------------------------------- Find a product by ID>
{

    const findProduct=products.find((product)=>product.id==productId)
    console.log(findProduct)
}


//-----------------------Find all products under a specific category>
{

         const category = "Accessories";

        const target=products.filter((product)=>product.categories.includes(category))

        console.log(target)
}

//----------------------------------Search by keyword in product name

{

    const keyword = "shirt";
    const updatedproduct=products.filter((product)=>product.name.toLowerCase().includes(keyword.toLowerCase()))
    console.log(updatedproduct)
}

//--------------- Find all products with price less than 1000>
{
        const updatedproduct=products.filter((product)=>product.price<1000)
        console.log(updatedproduct)
}

//----------------------------Find a Product by ID:>
{
const updated=(id)=>{
    return products.filter((product)=>product.id==id)
}

const new1=updated( "prod_010")

console.log(new1)

}


{
  let result=[];
  let Id="prod_009"
  for(i=0;i<products.length;i++)
  {
      if(products[i].id===Id)
      {
          result.push(products[i])
      }
  }
  
  console.log(result)

}



{
     
      const updated=(Id)=>{
        let result=[];
        for(i=0;i<products.length;i++)
        {
            if(products[i].id===Id)
            {
                result.push(products[i])
            }
        }
        
        
        return result;
        
        
      }


      const filtered=updated("prod_009")
      console.log(filtered)


}

//----------------- Find Products by Category:>

{
  const updated=(category)=>products.filter((product)=>product.categories.includes(category))


  const  Accessories=updated("Accessories")
  console.log(Accessories)

}


{
  let result=[];
  const updated=(category)=>{
     
      for(i=0;i<products.length;i++)
      {
          if(products[i].categories.includes(category))
          {
              result.push(products[i])
          }
      }
      
      return result
      
  }
  
  
  const Accessories=updated("Accessories")
  console.log(Accessories)
}

//--------------------------based on the price range>
{

  const  updated=(min,max)=>
    {
    return  products.filter((product)=>product.price>min&&product.price<=max)   
        
    }
    
    const filtered=updated(400,800)
    console.log(filtered)

}

//----------------------updation>
{
        const updated=(Id,updatedetails)=>{
          const product=products.find((product)=>product.id==Id);
          if(product)
          {
              Object.assign(product,updatedetails)
              return product
          }
        
        return null;
        
      }


      const updatedOne=updated("prod_009",{price:2000,brand:"NIKE",discount:{percentage:24,validTill: "2025-06-05" }})

      console.log(updatedOne)
}

//----------------------deleting specific product>
{

  const deleteproduct=(Id)=>
    {
     const  product=products.findIndex((product)=>product.id==Id);
     if(product!==-1)
     {
         return products.splice(product,1)
         
     }
        return null
    }
    deleteproduct("prod_009")
    
    console.log(products)

}