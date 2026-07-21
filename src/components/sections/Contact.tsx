import { useState, type SubmitEvent } from 'react';
import { Section } from '@/components/ui/Section';
import { contact } from '@/lib/data';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  //  URL Formspree
  const FORM_ENDPOINT = 'https://formspree.io/f/xykrpkel';

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    const form = event.currentTarget;

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <Section id="contact" index="05" title="Contact">
      <p className="text-text-secondary mb-8 max-w-lg">
        Une idée de projet, une opportunité, ou simplement envie d'échanger ? Écrivez-moi
        via le formulaire ou directement à{' '}
        <a href={`mailto:${contact.email}`} className="underline">
          {contact.email}
        </a>
        .
      </p>

      <form onSubmit={handleSubmit} className="max-w-lg space-y-5" noValidate>
        <div>
          <label htmlFor="name" className="mb-1 block font-mono text-sm">
            Nom
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="border-border w-full rounded-md border bg-transparent px-4 py-2"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block font-mono text-sm">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="border-border w-full rounded-md border bg-transparent px-4 py-2"
          />
        </div>
        <div>
          <label htmlFor="objet" className="mb-1 block font-mono text-sm">
            Sujet
          </label>
          <input
            id="objet"
            name="objet"
            type="text"
            required
            className="border-border w-full rounded-md border bg-transparent px-4 py-2"
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block font-mono text-sm">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="border-border w-full rounded-md border bg-transparent px-4 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="bg-accent-cta text-on-cta rounded-md px-6 py-3 font-mono text-sm font-medium transition-opacity disabled:opacity-60"
        >
          {status === 'sending' ? 'Envoi…' : 'Envoyer'}
        </button>

        <p role="status" aria-live="polite" className="font-mono text-sm">
          {status === 'success' && 'Message envoyé — merci, je réponds vite !'}
          {status === 'error' &&
            'Une erreur est survenue. Réessayez ou écrivez-moi par email.'}
        </p>
      </form>
    </Section>
  );
}
