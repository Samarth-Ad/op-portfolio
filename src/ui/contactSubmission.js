const endpoint = 'https://api.web3forms.com/submit';

export function validateContact({name = '', email = '', message = ''}) {
 const errors = {};
 if (!name.trim()) errors.name = 'Please enter your name.';
 if (!email.trim()) errors.email = 'Please enter your email address.';
 else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Please enter a valid email address.';
 if (!message.trim()) errors.message = 'Please enter a message.';
 return errors;
}

export function createContactSubmitter({accessKey, fetchImpl = fetch}) {
 let inFlight = false;
 return async function submitContact(fields) {
  if (inFlight) return {status: 'duplicate'};
  const errors = validateContact(fields);
  if (Object.keys(errors).length) return {status: 'invalid', errors};
  if (!accessKey?.trim()) return {status: 'error', message: 'The contact form is unavailable right now. Please email me directly.'};
  if (fields.botcheck) return {status: 'error', message: 'Unable to send this message.'};

  inFlight = true;
  try {
   const response = await fetchImpl(endpoint, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
     access_key: accessKey.trim(),
     subject: 'New message from portfolio',
     name: fields.name.trim(),
     email: fields.email.trim(),
     message: fields.message.trim(),
     botcheck: false
    })
   });
   const result = await response.json();
   if (response.ok && result.success === true) return {status: 'success'};
   return {status: 'error', message: result.message || result.body?.message || 'Your message could not be sent. Please try again.'};
  } catch {
   return {status: 'error', message: 'Could not reach the contact service. Please check your connection and try again.'};
  } finally {
   inFlight = false;
  }
 };
}