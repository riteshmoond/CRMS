const { StatusCodes } = require('http-status-codes');
const {Admin} = require('../../models');
const { ErrorResponse, Utility, SuccessResponse } = require('../../utils/common');
const { success } = require('../../utils/common/success.response');

const signIn = async(req,res)=>{
    try {
       const {email,password} = req.body;
      let newEmail= email.toLowerCase()

        const getAdmin = await Admin.findOne({
            where:{
                email:newEmail
            }
        })
        if(getAdmin===null){
            return res.status(StatusCodes.BAD_REQUEST).json({
                success: false,
                message: "Admin not found with the corresponding email",
                data: {},
                error: { message: "Admin not found with the corresponding email" }
            })
        }
        const comparePassword = await Utility.comparePassword(password,getAdmin.password)
        if(!comparePassword){
            return res.status(StatusCodes.BAD_REQUEST).json({
                success: false,
                message: "Invalid Password",
                data: {},
                error: { message: "Invalid Password" }
            })
        }
        const jwt = Utility.generateJwtToken({
            id: getAdmin.id,
            email:getAdmin.email,
            type:getAdmin.type
        })
          const [updateData] = await Admin.update(
        {
            jwtToken:jwt
        },
        {
            where:{
                id:getAdmin.id
            }
        }
          )
        if(!updateData){
            return res.status(StatusCodes.BAD_REQUEST).json({
                success: false,
                message: "Jwt is not updated",
                data: {},
                error: { message: "Jwt is not updated" }
            })
        }
         return res.status(StatusCodes.OK).json({
            success: true,
            message: "Sign in successful",
            data: jwt,
            error: {}
         })
          
        
    } catch (error) {
        console.log(error);
        
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Something went wrong",
            data: {},
            error: { message: "Internal Server Error" }
        })
    }
}

const signout = async(req, res)=>{
    try {
        const token = req.headers.authorization;
        if(!token){
            return res.status(StatusCodes.BAD_REQUEST).json({
                success: false,
                message: "Token is required",
                data: {},
                error: { message: "Token is required" }

            })
        }
        const admin = await Admin.findOne({
            where:{
                jwtToken:token
                }
        })
        if(!admin){
            return res.status(StatusCodes.BAD_REQUEST).json({
                success: false,
                message: "Invalid token",
                data: {},
                error: { message: "Invalid token" }

            })
        }
        const [updateData] = await Admin.update(
            {
                jwtToken:null
            },
            {
                where:{
                    id:admin.id
                }
            }
        )
        if(!updateData){
            return res.status(StatusCodes.BAD_REQUEST).json({
                success: false,
                message: "Signout failed",
                data: {},
                error: { message: "Signout failed" }
            })
        }
        return res.status(StatusCodes.OK).json({
            success: true,
            message: "Signout successful",
            data: {},
            error: {}
        })
    } catch (error) {
        console.log(error);
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Something went wrong",
            data: {},
            error: { message: "Internal Server Error" }
        })
        
    }
}

module.exports = {
    signIn,
    signout

}