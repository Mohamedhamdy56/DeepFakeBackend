const express = require('express')
const User = require('../models/user')
const auth = require('../middleware/auth')
const router = express.Router()


router.post('/users',(req,res)=>{
    const user = new User(req.body)
    user.save().then((user)=>{
        res.status(200).send(user)
    }).catch((error)=>{
        res.status(400).send(error)
    }) 
})

router.post('/login',async (req,res)=>{
    try{
        console.log(req)
        const user = await User.findByCerdentials(req.body.username, req.body.password)
        const token = await user.generateToken()
        console.log(user,token)
        res.status(200).send({user,token})
    }catch(error){
        console.log(error.message)
        res.status(404).send(error.message)

    }    
})



router.delete('/logout',auth,async(req,res)=>{
    try{
        console.log(req.user)
        req.user.tokens = req.user.tokens.filter((el)=>{
            return el !== req.token
        })
        await req.user.save()
        res.send()
    }
    catch(e){
        res.status(500).send(e)
    }
})
module.exports = router