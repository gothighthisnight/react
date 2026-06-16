import { Schema, model } from 'mongoose'

export default model('user', new Schema({
    id : { type : Number, required : true, unique : true },
    is_active : { type : Boolean, default : false },
    role : { type : String, enum : ['user', 'admin'], default : 'user' },
    balance : { type : Number, default : 0 }
}, { timestamps : true }))