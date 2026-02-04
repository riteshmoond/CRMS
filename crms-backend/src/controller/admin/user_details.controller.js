const { StatusCodes } = require('http-status-codes');
const { SuccessResponse, ErrorResponse } = require('../../utils/common');
const { User_details } = require('../../models');

const createuserDetails = async (req, res) => {
    try {
        const {
            name,
            email,
            contact,
            school_name,
            school_address,
            descrirtion,
            school_website_url,
        } = req.body;

        // ✅ JWT se user id
        const user_Id = req.user.id;

        const school_logo = req.files?.school_logo
            ? req.files.school_logo[0].path
            : null;

        const school_assets = req.files?.school_assets
            ? req.files.school_assets[0].path
            : null;

        const response = await User_details.create({
            user_Id, // 🔥 MOST IMPORTANT FIX
            name,
            email,
            contact,
            school_name,
            school_address,
            descrirtion,
            school_logo,
            school_website_url,
            school_assets,
            status: true
        });

        SuccessResponse.message = "User details created successfully";
        SuccessResponse.data = response;
        return res.status(StatusCodes.CREATED).json(SuccessResponse);

    } catch (error) {
        console.log(error);

        if (error.name === 'SequelizeUniqueConstraintError') {
            ErrorResponse.message = "Duplicate entry";
            ErrorResponse.error = error.errors.map(e => e.message);
            return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
        }

        ErrorResponse.message = "Something went wrong";
        ErrorResponse.error = error;
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
};

const getAllUserDetails = async (req,res) => {
    try {
        const allUser = await User_details.findAll({
            order: [
                ['id', 'DESC']
            ]
        });

        SuccessResponse.message = "user_details featch successfully";
        SuccessResponse.data = allUser;
        return res.status(StatusCodes.OK).json(SuccessResponse)
    } catch (error) {
        ErrorResponse.message = "Something went wrong";
        ErrorResponse.error = error;
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse)
    }
}


const updateUserDetails = async (req,res) => {
    try {
        const userDetailsId = req.params.id;
        const {
            name,
            email,
            contact,
            school_name,
            school_address,
            descrirtion,
            school_website_url,

        } = req.body;
        school_logo = req.files['school_logo'] ? req.files['school_logo'][0].path : null;
        

        const userDetails = await User_details.findByPk(userDetailsId);
        if (!userDetails){
            ErrorResponse.message = "User details not found";
            return res.status(StatusCodes.NOT_FOUND).json(ErrorResponse);
        }
        await userDetails.update({
            name,
            email,
            contact,
            school_name,
            school_address,
            descrirtion,
            school_logo,
            school_website_url,
        });
        SuccessResponse.message = "User details updated successfully";
        return res.status(StatusCodes.OK).json(SuccessResponse);
    } catch (error){
        console.log(error);
        ErrorResponse.message = "Something went wrong";
        ErrorResponse.error = error;
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
         
    }
}

const updateAssets = async (req,res) => {
    try {
        const assetsId = req.params.id;
        const {
            school_assets,
        } = req.body;
        school_assets = req.files['school_assets'] ? req.files['school_assets'][0].path : null;

        const userAssets = await User_details.findByPk(assetsId);
        if (!userAssets){
            ErrorResponse.message = "User assets not found";
            return res.status(StatusCodes.NOT_FOUND).json(ErrorResponse);
        }

        await userAssets.update({
            school_assets,
        });
        SuccessResponse.message = "User assets updated successfully";
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }   

    catch (error){
        console.log(error);
        ErrorResponse.message = "Something went wrong";
        ErrorResponse.error = error;
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);

    }
}
module.exports = {
    createuserDetails,
    getAllUserDetails,
    updateUserDetails,
    updateAssets

    
}