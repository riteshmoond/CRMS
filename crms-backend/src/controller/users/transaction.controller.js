const {StatusCodes} = require('http-status-codes');
const {Transaction, Subscritaion, Plans} = require('../../models');
const {successResponse, ErrorResponse} = require('../../utils/common');

const createTransaction = async (req, res) => {
   const t = await Transaction.sequelize.transaction();
   try {
    const {plan_id, user_id, amount, payment_method, status} = req.body;

    if(!plan_id || !user_id || !amount || !payment_method || !status){
        const response = {...ErrorResponse };
        response.message = "All fields are required.";
        return res.status(StatusCodes.BAD_REQUEST).json(response);
    }

        const plan = await Plans.findByPk(plan_id);
        if(!plan){
            const response = {...ErrorResponse};
            response.message = "Plan not found.";
            return res.status(StatusCodes.NOT_FOUND).json(response);
        }
        const newTransaction = await Transaction.create({
            plan_id,
            user_id,
            amount,
            payment_method,
            status
        }, {transaction: t});

        await Subscritaion.create({
            user_id,
            plan_id,
            transaction_id: newTransaction.id
        }, {transaction: t});

        await t.commit();
        const response = {...successResponse};
        response.data = newTransaction;
        response.message = "Transaction created successfully.";
        return res.status(StatusCodes.CREATED).json(response);
        
   } catch (error) {
    await t.rollback();
    const response = {...ErrorResponse};
    response.message = error.message;
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(response);
   }
}
module.exports = {
    createTransaction
}