import { useState, type SubmitEvent } from 'react';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Card from '@/components/ui/Card';
import { Notification } from '@/components/ui/Notification';
import { ContactInfoCard } from './ContactInfoCard';
import { availability, contactDetails } from '@/lib/data';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { useContactForm } from '@/hooks/useContactForm';

const iconMap = { phone: Phone, mail: Mail, 'map-pin': MapPin };

export function Contact() {
  const { values, errors, status, handleChange, handleSubmit, resetStatus } =
    useContactForm();

  return (
    <Section
      id="contact"
      index="05"
      title="Démarrons [votre Projet]"
      description="Une idée de projet, une opportunité, ou simplement envie d'échanger ?  
      Discutons de votre vision et donnons vie à vos idées."
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        {/* Colonne formulaire */}
        <Card className="p-8">
          <h3 className="mb-6 font-mono text-xl font-bold">Envoyez-moi un message</h3>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <FormField id="name" label="Nom" required error={errors.name}>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Votre nom"
                required
                value={values.name}
                onChange={handleChange}
                error={errors.name}
              />
            </FormField>
            <FormField id="email" label="Email" required error={errors.email}>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="votre@email.com"
                required
                value={values.email}
                onChange={handleChange}
                error={errors.email}
              />
            </FormField>
            <FormField id="objet" label="Objet" required error={errors.objet}>
              <Input
                id="objet"
                name="objet"
                type="text"
                placeholder="Sujet de votre message"
                required
                value={values.objet}
                onChange={handleChange}
                error={errors.objet}
              />
            </FormField>
            <FormField id="message" label="Message" required error={errors.message}>
              <Textarea
                id="message"
                name="message"
                placeholder="Décrivez votre projet…"
                rows={4}
                required
                value={values.message}
                onChange={handleChange}
                error={errors.message}
              />
            </FormField>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={status === 'sending'}
              rightIcon={Send}
            >
              Envoyer le message
            </Button>

            {/*'Envoi…' */}
            {status === 'success' && (
              <Notification variant="success" onDismiss={resetStatus}>
                Message envoyé — merci, je réponds vite !
              </Notification>
            )}
            {status === 'error' && (
              <Notification variant="danger" onDismiss={() => setStatus('idle')}>
                Une erreur est survenue. Réessayez ou écrivez-moi par email.
              </Notification>
            )}
          </form>
        </Card>

        {/* Colonne Coordonnees */}
        <div className="space-y-4">
          <Card className="p-6">
            <h3 className="mb-5 font-mono text-lg font-bold">Mes coordonnées</h3>
            <div className="space-y-4">
              {contactDetails.map((detail, i) => (
                <ContactInfoCard
                  key={`${detail.label}-${i}`}
                  icon={iconMap[detail.icon]}
                  label={detail.label}
                  value={detail.value}
                  href={detail.href}
                />
              ))}
            </div>
          </Card>

          <Card className="flex items-center gap-4 p-4">
            <div className="bg-accent-cta/10 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg">
              <Clock className="text-accent-primary h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-text-secondary font-mono text-xs tracking-wider uppercase">
                {availability.label}
              </p>
              <p className="text-sm font-medium">{availability.value}</p>
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="mb-4 font-mono text-lg font-bold">Me retrouver</h3>
            <SocialLinks variant="boxed" />
          </Card>
        </div>
      </div>
    </Section>
  );
}
