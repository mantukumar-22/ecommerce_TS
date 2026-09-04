import mongoose from 'mongoose';
import validator from 'validator';



const userSchema = new mongoose.Schema({
    _id : {
        type : String,
        required : [true, 'Please enter Id']
    },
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

export const User = mongoose.model("User", userSchema);