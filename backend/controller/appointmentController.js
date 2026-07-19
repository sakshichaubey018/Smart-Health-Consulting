import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/error.js";
import { Appointment } from "../models/appointmentSchema.js";
import { User } from "../models/userSchema.js";

export const postAppointment = catchAsyncErrors(async (req, res, next) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    nic,
    dob,
    gender,
    appointment_date,
    department,
    doctor_firstName,
    doctor_lastName,
    hasVisited,
    address,
  } = req.body;
  if (
    !firstName ||
    !lastName ||
    !email ||
    !phone ||
    !nic ||
    !dob ||
    !gender ||
    !appointment_date ||
    !department ||
    !doctor_firstName ||
    !doctor_lastName ||
    !address
  ) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));
  }
  const isConflict = await User.find({
    firstName: doctor_firstName,
    lastName: doctor_lastName,
    role: "Doctor",
    doctorDepartment: department,
  });
  if (isConflict.length === 0) {
    return next(new ErrorHandler("Doctor not found", 404));
  }

  if (isConflict.length > 1) {
    return next(
      new ErrorHandler(
        "Doctors Conflict! Please Contact Through Email Or Phone!",
        400
      )
    );
  }
  const doctorId = isConflict[0]._id;
  const patientId = req.user._id;
  const appointment = await Appointment.create({
    firstName,
    lastName,
    email,
    phone,
    nic,
    dob,
    gender,
    appointment_date,
    department,
    doctor: {
      firstName: doctor_firstName,
      lastName: doctor_lastName,
    },
    hasVisited,
    address,
    doctorId,
    patientId,
  });
  res.status(200).json({
    success: true,
    appointment,
    message: "Appointment Sent!",
  });
});

export const getAllAppointments = catchAsyncErrors(async (req, res, next) => {
  const appointments = await Appointment.find();
  res.status(200).json({
    success: true,
    appointments,
  });
});
export const updateAppointmentStatus = catchAsyncErrors(
  async (req, res, next) => {
    const { id } = req.params;
    let appointment = await Appointment.findById(id);
    if (!appointment) {
      return next(new ErrorHandler("Appointment not found!", 404));
    }
    appointment = await Appointment.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
      useFindAndModify: false,
    });
    res.status(200).json({
      success: true,
      message: "Appointment Status Updated!",
    });
  }
);
export const deleteAppointment = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const appointment = await Appointment.findById(id);
  if (!appointment) {
    return next(new ErrorHandler("Appointment Not Found!", 404));
  }
  await appointment.deleteOne();
  res.status(200).json({
    success: true,
    message: "Appointment Deleted!",
  });
});

// Reschedule an appointment (patient only)
export const rescheduleAppointment = catchAsyncErrors(
  async (req, res, next) => {
    const { id } = req.params;
    const { newDate } = req.body;
    if (!newDate) {
      return next(new ErrorHandler("Please provide a new date!", 400));
    }
    let appointment = await Appointment.findById(id);
    if (!appointment) {
      return next(new ErrorHandler("Appointment Not Found!", 404));
    }
    if (String(appointment.patientId) !== String(req.user._id)) {
      return next(
        new ErrorHandler("You can only reschedule your own appointments!", 403)
      );
    }
    appointment.rescheduledDate = appointment.appointment_date;
    appointment.appointment_date = newDate;
    appointment.status = "Rescheduled";
    appointment.patientNotified = false;
    await appointment.save();
    res.status(200).json({
      success: true,
      message: "Appointment Rescheduled Successfully!",
      appointment,
    });
  }
);

// Cancel an appointment (patient only)
export const cancelAppointment = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const { reason } = req.body;
  let appointment = await Appointment.findById(id);
  if (!appointment) {
    return next(new ErrorHandler("Appointment Not Found!", 404));
  }
  if (String(appointment.patientId) !== String(req.user._id)) {
    return next(
      new ErrorHandler("You can only cancel your own appointments!", 403)
    );
  }
  appointment.status = "Cancelled";
  appointment.cancelReason = reason || "Cancelled by patient";
  appointment.patientNotified = false;
  await appointment.save();
  res.status(200).json({
    success: true,
    message: "Appointment Cancelled!",
    appointment,
  });
});

// Add a doctor note to appointment (admin only)
export const addDoctorNote = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const { doctorNote } = req.body;
  let appointment = await Appointment.findById(id);
  if (!appointment) {
    return next(new ErrorHandler("Appointment Not Found!", 404));
  }
  appointment.doctorNote = doctorNote || "";
  appointment.patientNotified = false;
  await appointment.save();
  res.status(200).json({
    success: true,
    message: "Doctor note saved!",
    appointment,
  });
});

// Get appointments for the logged-in patient
export const getPatientAppointments = catchAsyncErrors(
  async (req, res, next) => {
    const appointments = await Appointment.find({
      patientId: req.user._id,
    }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, appointments });
  }
);

// Get unread notifications for the logged-in patient
export const getNotifications = catchAsyncErrors(async (req, res, next) => {
  const notifications = await Appointment.find({
    patientId: req.user._id,
    patientNotified: false,
    status: { $in: ["Accepted", "Rejected", "Cancelled", "Rescheduled"] },
  }).select("status doctorNote appointment_date department doctor createdAt");

  // Mark as notified
  await Appointment.updateMany(
    { patientId: req.user._id, patientNotified: false },
    { patientNotified: true }
  );

  res.status(200).json({ success: true, notifications });
});
