import * as z from 'zod'

export const registrationSchema = z.object({
  login: z.email().min(3),
  password: z.string().min(6),
  passwordConfirm: z.string().min(6),
  links: z.array(
    z.object({
      value: z.url()
    })
  )
}).refine((data) => data.password === data.passwordConfirm, { path: ['passwordConfirm'], message: 'Пароли не совпадают' }) 