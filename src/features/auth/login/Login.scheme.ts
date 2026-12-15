import * as z from 'zod'

export const loginScheme = z.object({
    email:z.string().nonempty('This field is requried'), 
    password:z.string().nonempty('This field is requried').regex( /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    "Password must contain uppercase, lowercase, number and special character")
})