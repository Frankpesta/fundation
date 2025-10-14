import emailjs from '@emailjs/browser'

// EmailJS configuration
export const EMAILJS_CONFIG = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'your_service_id',
  serviceIdII: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID_II || 'your_service_id_ii',
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'your_public_key',
  publickeyII: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY_II || 'your_public_key_ii',
  templates: {
    donation: process.env.NEXT_PUBLIC_EMAILJS_DONATION_TEMPLATE || 'donation_template',
    membership: process.env.NEXT_PUBLIC_EMAILJS_MEMBERSHIP_TEMPLATE || 'membership_template',
    contact: process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE || 'contact_template',
  }
}

// Initialize EmailJS
export const initEmailJS = () => {
  emailjs.init(EMAILJS_CONFIG.publicKey)
}

export const initEmailJS2 = () => {
  emailjs.init(EMAILJS_CONFIG.publickeyII)
}

// Send donation email
export const sendDonationEmail = async (formData: any) => {
  try {
    const templateParams = {
      donation_type: formData.donationType,
      full_name: formData.fullName,
      amount: formData.amount,
      phone_number: formData.phoneNumber,
      email: formData.email,
      payment_method: formData.paymentMethod,
      message: formData.message || 'No message provided',
      to_email: 'donations@cainsfundation.com',
      from_name: formData.fullName,
      reply_to: formData.email,
    }

    const result = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templates.donation,
      templateParams
    )

    return { success: true, result }
  } catch (error) {
    console.error('EmailJS Error:', error)
    return { success: false, error }
  }
}

// Send membership email
export const sendMembershipEmail = async (formData: any) => {
  try {
    const templateParams = {
      full_name: formData.fullName,
      place_of_birth: formData.placeOfBirth,
      date_of_birth: formData.dateOfBirth,
      nationality: formData.nationality,
      gender: formData.gender,
      membership_type: formData.membershipType,
      signature: formData.signature,
      date: formData.date,
      to_email: 'membership@cainsfoundation.com',
      from_name: formData.fullName,
      reply_to: 'membership@cainsfoundation.com',
    }

    const result = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templates.membership,
      templateParams
    )

    return { success: true, result }
  } catch (error) {
    console.error('EmailJS Error:', error)
    return { success: false, error }
  }
}

// Send contact email
export const sendContactEmail = async (formData: any) => {
  try {
    const templateParams = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      phone: formData.phone || 'Not provided',
      subject: formData.subject,
      message: formData.message,
      to_email: 'info@cainsfundation.com',
      from_name: `${formData.firstName} ${formData.lastName}`,
      reply_to: formData.email,
    }

    const result = await emailjs.send(
      EMAILJS_CONFIG.serviceIdII,
      EMAILJS_CONFIG.templates.contact,
      templateParams
    )

    return { success: true, result }
  } catch (error) {
    console.error('EmailJS Error:', error)
    return { success: false, error }
  }
}

