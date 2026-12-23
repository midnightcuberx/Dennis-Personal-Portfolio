'use client'

import React from 'react'
import { sendMessage } from '@/actions/messages'
import GlassPanel from '../GlassPanel/GlassPanel'
import FormField from './FormField'

/** Contact form wired straight to the `sendMessage` server action. */
const ContactForm: React.FC = () => {
  const [state, formAction, isPending] = React.useActionState(sendMessage, null)

  return (
    <GlassPanel className="p-6 md:p-12">
      <form className="space-y-6" action={formAction}>
        <FormField id="name" label="Name" placeholder="Your name..." />
        <FormField id="email" label="Email" type="email" placeholder="example@gmail.com" />
        <FormField id="message" label="Message" type="textarea" placeholder="Your message..." />
        <button
          type="submit"
          disabled={isPending}
          className="w-full py-3 rounded-full font-semibold text-white cursor-pointer bg-linear-120 from-[#ff8fa3] via-thread to-[#7a5cff] shadow-[0_0_30px_-6px_rgba(255,77,106,0.7)] transition hover:shadow-[0_0_40px_-4px_rgba(255,77,106,0.9)] hover:-translate-y-0.5 disabled:opacity-60"
        >
          {isPending ? 'Sending...' : 'Send Message'}
        </button>
        {state?.success && (
          <p className="text-center text-dusk-gold m-0" role="status">
            Message sent. I&apos;ll be in touch ✨
          </p>
        )}
      </form>
    </GlassPanel>
  )
}

export default ContactForm
