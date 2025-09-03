const { default: mongoose } = require('mongoose');
const moongoose = require('mongoose');

moongoose
.connect("mongodb://127.0.0.1:27017/scatch")
.then(function(){
    console.log("connected");
    
})
.catch(function(err){
    console.log(err);
})

module.exports = mongoose.connection;

