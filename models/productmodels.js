const mongoose= require('mongoose')

let productschema=new mongoose.Schema({
  title:{type:String,required:true},
  price:{type:Number,required:true},
  image:{type:String,required:true},
},{
  timestamps:true
})

//s4-create a model

let product=mongoose.model('products',productschema)
module.exports=product