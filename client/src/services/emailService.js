import emailjs from '@emailjs/browser'

import { getCachedValue, setCachedValue } from '../utils/cache'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const EMAIL_SEND_CACHE_KEY = 'contact:emailjs:last-send'
// Short pause against double sends. Bots are caught by the hidden field instead.
const EMAIL_SEND_TTL = 5 * 60 * 1000

export async function sendEmail(formElement) {
	if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
		return {
			ok: false,
			status: 'error',
			message: 'Email service is not configured yet.',
		}
	}

	// People never see this field; form-filling bots do. Pretend it worked.
	if (formElement?.elements?.website?.value) {
		return { ok: true, status: 'success', message: 'Your message has been sent successfully.' }
	}

	const cachedSend = getCachedValue(EMAIL_SEND_CACHE_KEY)

	if (cachedSend) {
		return {
			ok: false,
			status: 'cooldown',
			message: 'You just sent a message. Please wait a few minutes before sending another.',
		}
	}

	try {
		await emailjs.sendForm(
			EMAILJS_SERVICE_ID,
			EMAILJS_TEMPLATE_ID,
			formElement,
			{ publicKey: EMAILJS_PUBLIC_KEY }
		)

		setCachedValue(EMAIL_SEND_CACHE_KEY, { sentAt: Date.now() }, EMAIL_SEND_TTL)

		return {
			ok: true,
			status: 'success',
			message: 'Your message has been sent successfully.',
		}
	} catch (error) {
		return {
			ok: false,
			status: 'error',
			message: error?.text || 'Failed to send message. Please try again.',
		}
	}
}