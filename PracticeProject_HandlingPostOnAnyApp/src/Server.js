import {app} from './App.js'
import {connectDb} from './db/db.js'


await connectDb()
app.listen(3000,()=>{
    console.log("server is running");
})