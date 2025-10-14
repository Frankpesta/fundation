# EmailJS Setup Instructions

To enable form submissions via email, you need to set up EmailJS. Follow these steps:

## 1. Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## 2. Create Email Service
1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions for your provider
5. Note down your Service ID

## 3. Create Email Templates
Create three templates in your EmailJS dashboard:

### Donation Template
- Template ID: `donation_template`
- Subject: `New Donation from {{from_name}}`
- Content:
```
New donation received:

Donation Type: {{donation_type}}
Full Name: {{full_name}}
Amount: ${{amount}}
Phone: {{phone_number}}
Email: {{email}}
Payment Method: {{payment_method}}
Message: {{message}}

Please contact the donor to complete the payment process.
```

### Membership Template
- Template ID: `membership_template`
- Subject: `New Membership Application from {{from_name}}`
- Content:
```
New membership application:

Full Name: {{full_name}}
Place of Birth: {{place_of_birth}}
Date of Birth: {{date_of_birth}}
Nationality: {{nationality}}
Gender: {{gender}}
Membership Type: {{membership_type}}
Signature: {{signature}}
Date: {{date}}

Please process this membership application.
```

### Contact Template
- Template ID: `contact_template`
- Subject: `Contact Form: {{subject}}`
- Content:
```
New contact form submission:

Name: {{from_name}}
Email: {{reply_to}}
Phone: {{phone}}
Subject: {{subject}}
Message: {{message}}

Please respond to this inquiry.
```

## 4. Get Public Key
1. Go to "Account" in your EmailJS dashboard
2. Copy your Public Key

## 5. Environment Variables
Create a `.env.local` file in your project root with:

```env
d
```

Replace the placeholder values with your actual EmailJS credentials.

## 6. Test the Setup
1. Start your development server: `npm run dev`
2. Try submitting each form to ensure emails are being sent
3. Check your email for the test messages

## Troubleshooting
- Make sure all environment variables are set correctly
- Verify that your email service is properly configured in EmailJS
- Check the browser console for any error messages
- Ensure your email templates use the correct variable names

