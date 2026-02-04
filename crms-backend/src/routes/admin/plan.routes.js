const express = require('express');
const { AdminController } = require('../../controller');
const router = express.Router();


router.post('/plans', AdminController.PlanController.createPlan);
router.get('/plans', AdminController.PlanController.getAllPlans);
router.get('/plans/:id', AdminController.PlanController.getPlanById);
router.put('/plans/:id', AdminController.PlanController.uptadeplan);

module.exports = router;