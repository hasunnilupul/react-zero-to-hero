import { useFormContext, useWatch } from 'react-hook-form';
import Field from '../Field.tsx';
import type { Application, ApplicationInput } from '../schema.ts';

export default function ResumeStep() {
  const { control, register, formState: { errors } } = useFormContext<ApplicationInput, unknown, Application>();
  // A file input that is mounted again looks empty, even though the form still
  // holds the file. Show the name so nobody thinks it was lost.
  const chosenFile = useWatch({ control, name: 'resume' })?.[0];

  return (
    <>
      <Field
        label="Resume (PDF, up to 1 MB)"
        type="file"
        accept="application/pdf"
        error={errors.resume?.message}
        {...register('resume')}
      />
      {chosenFile && <p>Selected: {chosenFile.name}</p>}
    </>
  );
}
