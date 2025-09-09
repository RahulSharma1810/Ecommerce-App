import express from 'express'
import {registerController,
    loginController,
    testController,
    forgotPasswordController,
    updateProfileController,
    getOrderController,
    getAllOrderController,
    }
        from '../controllers/authController.js'

import { isAdmin, requireSignIn } from '../middlewares/authMiddleware.js';

//router object
const router = express.Router()

//routing

//Register || MEthod post

router.post('/register', registerController);

//LOGIN || POST

router.post('/login', loginController)

//Forget password || POST

router.post('/forgot-password', forgotPasswordController);

//test routes

router.get('/test', requireSignIn,isAdmin,testController);

//protected user route auth

router.get("/user-auth", requireSignIn, (req,res) =>{
    res.status(200).send({ok:true});
});

//protected admin route auth
router.get("/admin-auth", requireSignIn,isAdmin, (req,res) =>{
    res.status(200).send({ok:true});
});

//update profile
router.put('/profile', requireSignIn,updateProfileController);

//orders
router.get('/order/:email',requireSignIn,getOrderController);

//all orders
router.get("/all-orders",requireSignIn,isAdmin,getAllOrderController)

export default router;