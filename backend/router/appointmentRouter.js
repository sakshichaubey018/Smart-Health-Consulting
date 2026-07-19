import express from "express";
import {
  deleteAppointment,
  getAllAppointments,
  postAppointment,
  updateAppointmentStatus,
  rescheduleAppointment,
  cancelAppointment,
  addDoctorNote,
  getPatientAppointments,
  getNotifications,
} from "../controller/appointmentController.js";
import {
  isAdminAuthenticated,
  isPatientAuthenticated,
} from "../middlewares/auth.js";

const router = express.Router();

router.post("/post", isPatientAuthenticated, postAppointment);
router.get("/getall", isAdminAuthenticated, getAllAppointments);
router.get("/mine", isPatientAuthenticated, getPatientAppointments);
router.get("/notifications", isPatientAuthenticated, getNotifications);
router.put("/update/:id", isAdminAuthenticated, updateAppointmentStatus);
router.put("/reschedule/:id", isPatientAuthenticated, rescheduleAppointment);
router.put("/cancel/:id", isPatientAuthenticated, cancelAppointment);
router.put("/doctor-note/:id", isAdminAuthenticated, addDoctorNote);
router.delete("/delete/:id", isAdminAuthenticated, deleteAppointment);

export default router;
