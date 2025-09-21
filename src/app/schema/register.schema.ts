import * as z from "zod";

export const registerSchema = z.object({
    name: z.string().nonempty("Name is required").min(3,"Minimum length is 3").max(10, "Maximum length is 10"),
    email: z.email().nonempty("Email is required"),
    password: z.string().nonempty("Password is required"),
    rePassword: z.string().nonempty("Confirm password is required"),
    phone: z.string().nonempty("Phone is required").regex(/^01[0251][0-9]{8}$/),
})
.refine((object)=> object.password === object.rePassword,{
    path:["rePassword"],
    error: "Passwords don't match!"
})