const User = require("../models/user.model");
const AppError = require("../utils/appError");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const getAllUser = async (req, res, next) => {
  try {
    const users =await User.find()
    res.status(200).json({status:"success",data:{users}})
  } catch (err) {
    next(err);
  }
};

const register  = async (req,res,next)=>{
    try{
        const {name ,email, password} = req.body;
        if(!name || !email || !password){
          return  next(new AppError("Please provide all required fields", 400))
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
          return next(new AppError("Email already exists", 409));
        }
        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = await User.create({
        name,
        email,
        password: hashedPassword,
        });
        const safeUser = {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
        };
        res.status(201).json({status: "success",data: {user: safeUser}});
    }catch(err){next(err)}
}

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return next(new AppError("Email and password are required", 400));
    const user = await User.findOne({ email }).select("+password");
    if (!user)
      return next(new AppError("Invalid email or password", 401));
    const isPasswordCorrect = await bcrypt.compare( password,user.password);
    if (!isPasswordCorrect)
      return next(new AppError("Invalid email or password", 401));
    const token = await jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn: process.env.JWT_EXPIRES_IN})
    return res.status(200).json({status: "success",data: { token }});
  } catch (err) { next(err) }
};

module.exports = {
  getAllUser,
  register,
  login,
};
