import * as Yup from "yup";

const userValidation = Yup.object({
  fullName: Yup.string()
    .trim()
    .min(2, "Minimum 2 characters")
    .required("Name is required"),

  email: Yup.string()
    .email("Invalid email")
    .required("Email is required")
});

export default userValidation;