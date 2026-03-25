
const fs=require('fs');
fs.writeFile('exam.txt','iam attending qa for maximum limit',(error)=>{
if(error)
{
    console.log('error while writing file',error)
}
else{
    console.log('file created successfully')
}


})