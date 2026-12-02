import app from './src/App.js'
import {connectDB} from './src/db/db.js'

connectDB()
app.listen(3000,()=>{
    console.log("server is running");
})