import { useFieldArray, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'

import { registrationSchema } from '../model/schema'

import module from './RegistrationForm.module.css'


export const RegistrationForm = () => {

  const onSubmit = (data: z.infer<typeof registrationSchema>) => console.log(data)

  const { control, handleSubmit, register, formState: { errors, isSubmitting } } = useForm<z.infer<typeof registrationSchema>>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { login: '', password: '', links: [] }
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'links'
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={module.registrationForm}>
      <label className={module.registrationFormLabel}>Логин</label>
      <input {...register("login")} />
      {errors.login && <span className={module.registrationErr}>{errors.login?.message}</span>}

      <label className={module.registrationFormLabel}>Пароль</label>
      <input {...register("password")} />
      {errors.password && <span className={module.registrationErr}>{errors.password?.message}</span>}

      <label className={module.registrationFormLabel}>Подтвердите пароль</label>
      <input {...register("passwordConfirm")} />
      {errors.passwordConfirm && <span className={module.registrationErr}>{errors.passwordConfirm?.message}</span>}

      <input type="submit" value={isSubmitting ? "Отправка..." : "Отправить"} className={module.registrationFormBtn} />

      <label className={module.registrationFormLabel}>Добавьте ссылки на соцсети</label>
      {fields.map((field, index) => (
        <div key={field.id}>
          <input
            {...register(`links.${index}.value`)}
          />
          <button type='button' onClick={() => remove(index)} >Удалить</button>
          {errors.links && <span className={module.registrationErr}>{errors.links[index]?.value?.message}</span>}
        </div>
      ))}
      <button type='button' onClick={() => append({ value: '' })} className={module.registrationFormBtn}>Добавить</button>
    </form>
  )
}