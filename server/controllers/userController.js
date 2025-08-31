import userModel from '../models/userModel.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import validator from 'validator'




const registerUser = async (req, res) => {
  try {

    const {name, email , password } = req.body;
    if (!name || !email || !password) {
      return res.json({
        success: false,
        message: "Please fill all the fields!",
      });
    }

    if (!validator.isEmail(email)) {
      return res.json({success: false , message : "Please Enter a Valid Email!"})
    }

    if (password.length < 8) {
      return res.json({  success: false, message: "Password must be at least 8 characters long!", });
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    const userData = {
      name,
      email,
      password:hashedPassword
    }

    const user = new userModel(userData)
    await user.save()

    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET_KEY, {expiresIn: '2h'})
    res.json({success: true , message: `${user.name} Registered Successfully!`, token,user: {name: user.name}})

    


  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
    
  }
}


const loginUser = async (req, res) => {
  try {

    const {email, password } = req.body;
    if (!email || !password) {
      return res.json({
        success: false,
        message: "Please fill all the fields!",
      });
    }

    const user = await userModel.findOne({email})

    if(!user){
      return res.json({success: false , message : "There Is No User With Such Email"})
    }
      const isHim= await bcrypt.compare(password, user.password)
      if(isHim){
        const token = jwt.sign({id: user._id},process.env.JWT_SECRET_KEY, {expiresIn: '2h'})
        res.json({success: true , message : `${user.name} Logged In Successfully!`, token, user: {name: user.name}})
      }else{
        res.json({success: false , message: "Invalid Email and Password Combination"})
      }
    
    
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
    
  }
}








export { registerUser, loginUser }