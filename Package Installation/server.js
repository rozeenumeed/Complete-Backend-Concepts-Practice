import {app} from './src/app.js'


app.get("/",(req,res)=>{
    res.send("hlooo");
})

app.listen(3000,()=>{
    console.log("server is running");
});