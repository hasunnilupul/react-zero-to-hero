import { useFieldArray, useFormContext } from 'react-hook-form';
import Field from '../Field.tsx';
import type { Application, ApplicationInput } from '../schema.ts';

export default function ProjectsStep() {
  const { control, register, formState: { errors } } = useFormContext<ApplicationInput, unknown, Application>();
  const { fields, append, remove } = useFieldArray({ control, name: 'projects' });
  const listError = errors.projects?.root?.message ?? errors.projects?.message;

  return (
    <>
      {fields.map((field, index) => (
        // field.id, never the index: rows can be removed from the middle.
        <fieldset key={field.id}>
          <legend>Project {index + 1}</legend>
          <Field
            label="Title"
            error={errors.projects?.[index]?.title?.message}
            {...register(`projects.${index}.title`)}
          />
          <Field
            label="Link"
            error={errors.projects?.[index]?.url?.message}
            {...register(`projects.${index}.url`)}
          />
          <button type="button" onClick={() => remove(index)}>Remove project {index + 1}</button>
        </fieldset>
      ))}
      {listError && <p className="error" role="alert">{listError}</p>}
      <button type="button" onClick={() => append({ title: '', url: '' })}>Add a project</button>
    </>
  );
}
