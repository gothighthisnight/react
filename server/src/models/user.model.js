import { model, Schema } from 'mongoose'

export default model('user', new Schema({
    email : { type : String, required : true, unique : true },
    password_hash : { type : String, required : true }
}, { timestamps : true }))