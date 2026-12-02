
import mongoose from 'mongoose';
import validator from 'validator';
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";




const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true, 'please enter name']
    },
    email: {
        type: String,
        required: [true, "Please enter email"],
        unique: true,
        validate: [validator.isEmail, "Please enter a valid email"]
    },
    password : {
        type : String,
        required : [true, "Please enter password"],
        select : true
    },
    photo : {
        type : String,
        required : [true, 'Please enter photo']
    },
    role : {
        type : String,
        enum : ['admin', 'user'],
        default : 'user'
    },
    gender : {
        type : String,
        enum : ['female', 'male'],
        required : [true, 'please enter your gender']
    },
    dob : {
        type : Date,
        required : [true, 'Please enter your dob'],
        
    }
}, { timestamps : true })

userSchema.virtual('age').get(function(){
    const today = new Date();
  const dob = this.dob;
  let age = today.getFullYear() - dob.getFullYear();

  if (
    today.getMonth() < dob.getMonth() ||
    (today.getMonth() === dob.getMonth() && today.getDate() < dob.getDate())
  ) {
    age--;
  }

  return age
})

userSchema.methods.matchPassword = async function (enteredPassword: string) {
    return await bcrypt.compare(enteredPassword, this.password);
}

userSchema.methods.generateToken = function () {
    return jwt.sign({ id: this._id }, process.env.JWT_SECRET!, {
        expiresIn: process.env.JWT_EXPIRE || '1d',
    });
};

export const User = mongoose.model("User", userSchema);