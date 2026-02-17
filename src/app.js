require('./db/mongoose')
const express =require('express')
const userRouter = require('./Router/user')
const imageRouter = require('./Router/image')
const app = express()
const port = process.env.PORT || 8080
const cors = require('cors');
const corsOptions = {
    origin: 'http://localhost:3000', 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
};
app.use(cors(corsOptions));
app.use(express.json())
app.use(userRouter)
app.use(imageRouter)
app.listen(port, ()=>{
    console.log(port,'All done')
})