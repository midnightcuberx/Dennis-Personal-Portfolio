'use server'

import Handlers from '@/handlers/Handlers'

export interface SendMessageState {
  success: boolean
}

/** Server action behind the contact form. */
export async function sendMessage(
  _prev: SendMessageState | null,
  formData: FormData,
): Promise<SendMessageState> {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const message = formData.get('message') as string

  await Handlers.addMessage({ name, email, message, read: false })
  return { success: true }
}
