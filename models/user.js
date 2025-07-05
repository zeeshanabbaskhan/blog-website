const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const userSchema = new mongoose.Schema({
    name : {
        type: String,
        required: true,
        trim : true,
    },
    email : {
        type: String,
        required: true,
        unique: true,
        trim : true,
    },
    password : {
        type: String,
        required: true,
        trim : true,
    },
    profileImg : {
        type: String,
       default: 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y',
},
    role : {
        type: String,
        enum: ['USER', 'ADMIN'],
        default: 'USER',
    }
}, {
    timestamps: true,
});


userSchema.pre('save',async function(next) {

    if(!this.isModified('password')) { return next(); }

    try{
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    }
    catch(err) {
        console.error(err);
    }
});


const User = mongoose.model('User', userSchema);

module.exports = User;

