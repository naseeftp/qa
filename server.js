const http=require('http')
const server=http.createServer((req,res)=>{

res.write("hiiiiiiiiiiiiiii")
res.end();

})

server.listen(7000,()=>{
    console.log("server running")
})