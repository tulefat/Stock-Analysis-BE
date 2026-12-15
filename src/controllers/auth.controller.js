const User = require('../models/User')
const middleware = require('../middleware/auth.middleware')

const register = async (req,res)=>{
  try{
    const {username,email, password} = req.body

    if (!username || !email || !password)
      return res.status(400).send({status:'Error', msg:'Username, email and password are required'})

    let existingUser = await User.exists({email})
    if (existingUser) return res.status(400).send('email has already been registered')

    let passwordDigest = await middleware.hashPassword(password)

    const user = await User.create({
      username,
      email,
      passwordDigest
    })

    // Never send the password hash back to the browser
    return res.status(200).send({ id: user._id, username: user.username, email: user.email })

  } catch (error){
    console.log(error)
    return res.status(500).send('Register error')
  }
}

const login = async (req,res) => {
  try{
    const {email,password} = req.body

    if(!email || !password)
      return res.status(400).send({status:'Error', msg:'Email and password are required'})

    const user = await User.findOne({email})

    if (!user)
      return res.status(401).send({status:'Error', msg:'User not found'})

    const matched = await middleware.comparePassword(password,user.passwordDigest)

    if (matched){
      let payload = {
        id: user._id,
        name: user.username,
        email: user.email
      }

      let token = middleware.createToken(payload)
      return res.status(200).send({user:payload, token})
    }

    return res.status(401).send({ status: 'Error', msg: 'Unauthorized' })

  } catch (error) {
    console.log(error)
    res.status(401).send({ status: 'Error', msg: 'logging in error!' })
  }
}

const updatePassword = async (req,res)=>{
  try{
    const {oldPassword,newPassword}=req.body

    // A user may only change their own password
    if (req.params.id !== String(req.user.id))
      return res.status(403).send({ status: 'Error', msg: 'You can only change your own password' })

    if (!oldPassword || !newPassword)
      return res.status(400).send({ status: 'Error', msg: 'Old and new password are required' })

    let user = await User.findById(req.user.id)
    if (!user) return res.status(404).send({ status: 'Error', msg: 'User not found' })

    const matched = await middleware.comparePassword(oldPassword,user.passwordDigest)

    if (matched){
      let passwordDigest = await middleware.hashPassword(newPassword)
      user = await User.findByIdAndUpdate(
        req.user.id,
        { passwordDigest },
      )

      let payload ={
        id:user._id,
        name:user.username,
        email:user.email
      }

      return res.status(200).send({status:'Password has been updated', user:payload})
    }

    res.status(401).send({status: 'Error', msg: 'Old Password did not match!' })

  } catch (error) {
    console.log(error)
    res.status(401).send({
      status: 'Error',
      msg: 'Updating password error !'
    })
  }
}

const checkSession = async (req,res) => {
  // verifyToken puts the decoded token on req.user (res.locals.payload was never set,
  // so the session check used to send back an empty body and the app forgot the user on reload)
  res.status(200).send(req.user)
}

module.exports = {
  register,
  login,
  updatePassword,
  checkSession
}
