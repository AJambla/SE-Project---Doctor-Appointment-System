import express from 'express'
import { registerUser, loginUser, getProfile, updateProfile, bookAppointment, listAppointment, cancelAppointment } from '../controllers/userController.js'
import authUser from '../middlewares/authUser.js'
import upload from '../middlewares/multer.js'
import appointmentModel from '../models/appointmentModel.js'   // ⭐ FIXED: add this import

const userRouter = express.Router()

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)

userRouter.get('/get-profile', authUser, getProfile)
userRouter.post('/update-profile', upload.single('image'), authUser, updateProfile)
userRouter.post('/book-appointment', authUser, bookAppointment)
userRouter.get('/appointments', authUser, listAppointment)
userRouter.post('/cancel-appointment', authUser, cancelAppointment)


// ⭐ FIXED fake payment route
userRouter.post('/fake-pay', authUser, async (req, res) => {
  try {
    const { appointmentId } = req.body;

    console.log("Fake Pay hit:", appointmentId);

    if (!appointmentId) {
      return res.json({ success: false, message: "Missing appointment id" });
    }

    await appointmentModel.findByIdAndUpdate(appointmentId, { paid: true });

    res.json({ success: true, message: "Payment Successful" });

  } catch (err) {
    console.log("Fake Pay Error:", err);
    res.json({ success: false, message: "Payment failed" });
  }
});

export default userRouter;
