
const fs=require('fs')
fs.unlink('sample.txt',(error)=>{
    if(error)
    {
        console.log('error while deleting file')
    }
    else{
        console.log('file created sucessfully')
    }
})