import mongoose from "mongoose";
const schema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:80},
  email:{type:String,required:true,trim:true,lowercase:true,maxlength:160},
  subject:{type:String,trim:true,maxlength:120,default:"Portfolio enquiry"},
  message:{type:String,required:true,trim:true,maxlength:3000}
},{timestamps:true});
export default mongoose.model("Message",schema);
