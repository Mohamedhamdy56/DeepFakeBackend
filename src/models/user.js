const mongoose  = require('mongoose')
const validator = require('validator')
const bcryptjs = require('bcryptjs')
const jwt = require('jsonwebtoken')
const userSchema = new mongoose.Schema({
    username : {
        type: String,
        required:true,
        trim:true,
        unique: true,
        validate(val){
            if(!validator.isEmail(val)){
                throw new Error('Enter Email Formatting')
            }
        }
    },
    password: {
        type: String,
        required: true,
        minlength: 8,
        validate(val){
            let strongRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])");
            if(!strongRegex.test(val)){
                throw new Error('Password should have upper case, lower case ,number ,spaital charcter')
            }
        }
    },
    age:{
        type : Number,
        default : 18,
        validate(val){
            if(val <=10){
                throw new Error('you must enter age > 10 years')
            }
        }
    },
    city : {
        type: String,
        trim:true,
        default : "cairo"
    },
    tokens: [{
        required:true,
        type : String
    }]
})
userSchema.pre('save',async function () {
    const user = this 
    if( user.isModified('password')){
        user.password = await bcryptjs.hash(user.password, 8)
    }

})


userSchema.statics.findByCerdentials =async (username, password) => {
    const user = await User.findOne({username : username})
    if(!user){
        throw new Error('Unable to login')
    }
    const isMatch = await bcryptjs.compare(password,user.password)
    if(!isMatch){
        throw new Error('Unable to login')
    }
    return user
}
userSchema.virtual('images',{
    ref: 'Image',
    localField: '_id',
    foreignField:'owner'
})
userSchema.methods.generateToken = async function () {
    const user = this
    const token = jwt.sign({_id : user._id.toString()},'mohamed111')
    user.tokens = user.tokens.concat(token)
    user.save()
    return token;
    
}

userSchema.methods.toJSON = function () {
    const user = this 
    const userObject = user.toObject()
    delete userObject.password
    delete userObject.tokens
    return userObject
}

const User = mongoose.model('user', userSchema)
module.exports = User