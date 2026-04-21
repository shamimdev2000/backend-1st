const jwt = require("jsonwebtoken")
let homeContoller =(req,res)=>{
    let token = jwt.sign({shamim:"nodejs"},"sasasa",{
        expiresIn: "1h"
    });
    console.log(token);
    
}
module.exports= homeContoller