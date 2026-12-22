import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { FormProvider, type SubmitHandler, useForm } from 'react-hook-form';
import { submitApplication } from './api.ts';
import { type Application, type ApplicationInput, applicationSchema } from './schema.ts';
import AboutStep from './steps/AboutStep.tsx';
import ProjectsStep from './steps/ProjectsStep.tsx';
import ResumeStep from './steps/ResumeStep.tsx';

// Each step names its own fields, so "Next" can check only those.
const STEPS = [
  { title: 'About you', fields: ['name', 'email', 'yearsExperience'], Component: AboutStep },
  { title: 'Projects', fields: ['projects'], Component: ProjectsStep },
  { title: 'Resume', fields: ['resume'], Component: ResumeStep },
] as const;

export default function ApplicationForm() {
  const [stepIndex, setStepIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const form = useForm<ApplicationInput, unknown, Application>({
    resolver: zodResolver(applicationSchema),
    defaultValues: { name: '', email: '', yearsExperience: '', projects: [{ title: '', url: '' }] },
  });
  const { isSubmitting } = form.formState;

  const step = STEPS[stepIndex] ?? STEPS[0];
  const isLast = stepIndex === STEPS.length - 1;

  async function goNext() {
    const isValid = await form.trigger(step.fields, { shouldFocus: true });
    if (isValid) setStepIndex(stepIndex + 1);
  }

  const onSubmit: SubmitHandler<Application> = async (application) => {
    const result = await submitApplication(application);
    if (result.ok) {
      setIsDone(true);
      return;
    }
    // Put the server's message on the field, and go back to where that field is.
    if (result.errors.email) {
      form.setError('email', { type: 'server', message: result.errors.email });
      setStepIndex(0);
    }
  };

  if (isDone) return <p role="status">Thank you. Your application was sent.</p>;

  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={(event) => {
          if (isLast) return form.handleSubmit(onSubmit)(event);
          event.preventDefault(); // Enter on an early step means "Next"
          return goNext();
        }}
      >
        <h2>
          Step {stepIndex + 1} of {STEPS.length}: {step.title}
        </h2>
        <step.Component />
        <div className="actions">
          {stepIndex > 0 && (
            <button type="button" onClick={() => setStepIndex(stepIndex - 1)}>Back</button>
          )}
          <button type="submit" disabled={isSubmitting}>
            {isLast ? (isSubmitting ? 'Sending…' : 'Send application') : 'Next'}
          </button>
        </div>
      </form>
    </FormProvider>
  );
}
