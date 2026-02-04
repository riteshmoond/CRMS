const { StatusCodes } = require('http-status-codes');
const { SuccessResponse } = require('../../utils/common');
const { ErrorResponse } = require('../../utils/common');
const { Utility } = require('../../utils/common');
const { User } = require('../../models');

const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const hashedPassword = Utility.encryptedPassword(password);
        const response = await User.create({
            name, email, password: hashedPassword, isBlocked: 0
        });
        // SuccessResponse.data =  response ;
        SuccessResponse.message = "User created successfully";
        return res.status(StatusCodes.CREATED).json(SuccessResponse);

    } catch (error) {
        console.log(error);
        if (error.name === 'SequelizeUniqueConstraintError') {
            const err = error.errors.map((e) => {
                return e.message;
            });
            ErrorResponse.message = "Something went wrong";
            ErrorResponse.error.explanation = err;
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
        }
    }
}

const getUser = async (req, res) => {
    try {
        const users = await User.findAll();
        SuccessResponse.data = users;
        SuccessResponse.message = "Users retrieved successfully";
        return res.status(StatusCodes.OK).json(SuccessResponse);

    } catch (error) {
        console.log(error);
        ErrorResponse.message = "Something went wrong";
        ErrorResponse.error = error;
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

const isBlockedUser = async (req, res) => {
    try {
    const userid = req.params.id;

    const user = await User.findByPk(userid);
    if (!user) {
        ErrorResponse.message = "User not found";
        return res.status(StatusCodes.NOT_FOUND).json(ErrorResponse);
    }
    const updateIsBlocked = !user.isBlocked;

    await user.update(
        { 
            isBlocked: updateIsBlocked 
        },
        {
            where: {
                id: userid,
            }
        }
    );
    SuccessResponse.message= `User ${updateIsBlocked ? 'blocked' : 'unblocked'} Successfuly`
    SuccessResponse.data = user;
    return res.status(StatusCodes.OK).json(SuccessResponse);
} catch (error) {
    console.log(error);
    ErrorResponse.message = "Something went wrong";

    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
}


    
}

const updatePassword = async (req, res) => {
    try {
        const userid = req.params.id;
        const { oldPassword, newPassword } = req.body;

        const user = await User.findByPk(userid);
        if (!user) {
            ErrorResponse.message = "User not found";
            return res.status(StatusCodes.NOT_FOUND).json(ErrorResponse);
        }

        const isMatch = await Utility.comparePassword(oldPassword, user.password);
        if (!isMatch) {
            ErrorResponse.message = "Old password is incorrect";
            return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
        }

        const hashed = Utility.encryptedPassword(newPassword);
        await user.update(
            { password: hashed },
            { where: { id: userid } }
        );

        SuccessResponse.message = "Password updated successfully";
        SuccessResponse.data = {};
        return res.status(StatusCodes.OK).json(SuccessResponse);

    } catch (error) {
        console.log(error);
        ErrorResponse.message = "Something went wrong";
        ErrorResponse.error = error;
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

 


module.exports = {
    createUser,
    getUser,
    isBlockedUser,
    updatePassword

}