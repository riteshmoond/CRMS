const { StatusCodes } = require('http-status-codes');
const { plans: Plans } = require('../../models');
const { successResponse, ErrorResponse } = require('../../utils/common');



const createPlan = async (req, res) => {
    try {
        const {
            name,
            features,
            validity,
            base_price,
            offer_price,
            total_students,
            total_team
        } = req.body;

        if (!name || !validity || !base_price) {
            const response = { ...ErrorResponse };
            response.message = "Name, Validity and Base Price are required fields.";
            return res.status(StatusCodes.BAD_REQUEST).json(response);
        }
        const exisitingPlan = await Plans.findOne({ where: { name } });
        if (exisitingPlan) {
            const response = { ...ErrorResponse };
            response.message = "A plan with this name already exists.";
            return res.status(StatusCodes.CONFLICT).json(response);
        }
        const newPlan = await Plans.create({
            name,
            features: features ? JSON.stringify(features) : null,
            validity,
            base_price,
            offer_price,
            student_limit: total_students || 0,
            team_limit: total_team || 1
        });
        const response = { ...successResponse };
        response.data = newPlan;
        response.message = "Plan created successfully.";
        return res.status(StatusCodes.CREATED).json(response);
    } catch (error) {
        console.log(error);
        const errorResponse = { ...ErrorResponse };
        errorResponse.message = "Failed to create plan.";
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(errorResponse);
    }
};

const getAllPlans = async (req, res) => {
    try {
        const plans = await Plans.findAll();
        const response = { ...successResponse };
        response.data = plans;
        response.message = "Plans retrieved successfully.";
        return res.status(StatusCodes.OK).json(response);
    } catch (error) {
        console.log(error);
        const errorResponse = { ...ErrorResponse };
        errorResponse.message = "Failed to retrieve plans.";
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(errorResponse);
    }
};

const getPlanById = async (req, res) => {
    try {
        const planId = req.params.id;
        const plan = await Plans.findByPk(planId);
        if (!plan) {
            const errorResponse = { ...ErrorResponse };
            errorResponse.message = "Plan not found.";
            return res.status(StatusCodes.NOT_FOUND).json(errorResponse);
        }
        const response = { ...successResponse };
        response.data = plan;
        response.message = "Plan retrieved successfully.";
        return res.status(StatusCodes.OK).json(response);
    } catch (error) {
        console.log(error);
        const errorResponse = { ...ErrorResponse };
        errorResponse.message = "Failed to retrieve plan.";
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(errorResponse);
    }
};

const uptadeplan = async (req, res) => {
    try {
        const planId = req.params.id;
        const {
            name,
            features,
            validity,
            base_price,
            offer_price,
            total_students,
            total_team
        } = req.body;
        const plan = await Plans.findByPk(planId);
        if (!plan) {
            const errorResponse = { ...ErrorResponse };
            errorResponse.message = "Plan not found.";
            return res.status(StatusCodes.NOT_FOUND).json(errorResponse);
        }
        await plan.update({
            name,
            features: features ? JSON.stringify(features) : plan.features,
            validity,
            base_price,
            offer_price,
            student_limit: total_students,
            team_limit: total_team
        });
        const response = { ...successResponse };
        response.data = plan;
        response.message = "Plan updated successfully.";
        return res.status(StatusCodes.OK).json(response);
    } catch (error) {
        console.log(error);
        const errorResponse = { ...ErrorResponse };
        errorResponse.message = "Failed to update plan.";
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(errorResponse);
    }
};


module.exports = {
    createPlan,
    getAllPlans,
    getPlanById,
    uptadeplan
}