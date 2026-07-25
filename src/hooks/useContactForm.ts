import { useState, type ChangeEvent, type SubmitEvent } from 'react';

type Values = { name: string; email: string; objet: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = 'idle' | 'sending' | 'success' | 'error';

const initialValues: Values = { name: '', email: '', objet: '', message: '' };

const FORM_ENDPOINT = 'https://formspree.io/f/xykrpkel';

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) errors.name = 'Le nom est requis.';
  if (!values.email.trim()) errors.email = "L'email est requis.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = 'Email invalide.';
  if (!values.objet.trim()) errors.objet = "L'objet est requis.";
  if (!values.message.trim()) errors.message = 'Le message est requis.';
  else if (values.message.trim().length < 10) errors.message = '10 caractères minimum.';

  return errors;
}

export function useContactForm() {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validate(values);

    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setStatus('sending');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: JSON.stringify(values),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      });
      if (response.ok) {
        setStatus('success');
        setValues(initialValues);
        setErrors({});
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  function resetStatus() {
    setStatus('idle');
  }

  return { values, errors, status, handleChange, handleSubmit, resetStatus };
}
