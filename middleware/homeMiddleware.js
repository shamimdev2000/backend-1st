const jwt = require("jsonwebtoken")
function check(req,res,next){
    let token= req.headers.authorization
    jwt.verify(token, 'sasasa', function(err, decoded) {
    console.log(decoded) 
   });
    // if(pass==123456){
    //     next()
    // }else{
    //     res.send("who are you??");
        
    // }
}
module.exports = check;