const express = require('express');
const {AdminController}=require('../../controller');
const upload = require('../../utils/common/multer');
const authenticateToken = require('../../middleware/admin/auth.middleware');
const router = express.Router();

router.post('/', authenticateToken, upload.fields([
    {
        name: 'school_logo', maxCount: 1
    },
    {
        name: 'school_assets', maxCount: 5
    }]), AdminController.UserDetailsController.createuserDetails)
    router.get('/', authenticateToken, AdminController.UserDetailsController.getAllUserDetails)

    router.patch('/:id', authenticateToken, upload.fields([
        {
            name: 'school_logo', maxCount: 1
        },
    ]), AdminController.UserDetailsController.updateUserDetails);

    router.put('/assets/:id', authenticateToken, upload.fields([
        {
            name: 'school_assets', maxCount: 5
        }
    ]), AdminController.UserDetailsController.updateAssets);


module.exports = router;