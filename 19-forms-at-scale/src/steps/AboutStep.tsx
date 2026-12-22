import { useFormContext } from 'react-hook-form';
import Field from '../Field.tsx';
import type { Application, ApplicationInput } from '../schema.ts';

export default function AboutStep() {
  const { register, formState: { errors } } = useFormContext<ApplicationInput, unknown, Application>();

  return (
    <>
      <Field label="Full name" autoComplete="name" error={errors.name?.message} {...register('name')} />
      <Field label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
      <Field
        label="Years of experience"
        type="number"
        error={errors.yearsExperience?.message}
        {...register('yearsExperience')}
      />
    </>
  );
}
