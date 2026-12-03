import React,{useMemo,useState} from 'react';
import {createContactSubmitter} from './contactSubmission';

const initialFields = {name:'',email:'',message:'',botcheck:false};

export default function ContactForm(){
 const [fields,setFields] = useState(initialFields);
 const [errors,setErrors] = useState({});
 const [feedback,setFeedback] = useState(null);
 const [submitting,setSubmitting] = useState(false);
 const submitContact = useMemo(() => createContactSubmitter({accessKey:import.meta.env.VITE_WEB3FORMS_ACCESS_KEY}), []);

 function update(event){
  const {name,type,value,checked} = event.target;
  setFields(previous => ({...previous,[name]:type==='checkbox'?checked:value}));
  setErrors(previous => ({...previous,[name]:undefined}));
  setFeedback(null);
 }

 async function submit(event){
  event.preventDefault();
  const pending = submitContact(fields);
  setSubmitting(true);
  setFeedback(null);
  const result = await pending;
  if (result.status==='duplicate') return;
  setSubmitting(false);
  if (result.status==='invalid'){
   setErrors(result.errors);
   setFeedback({kind:'error',message:'Please correct the highlighted fields.'});
  } else if (result.status==='success'){
   setFields(initialFields);
   setErrors({});
   setFeedback({kind:'success',message:'Thanks! Your message has been sent.'});
  } else {
   setFeedback({kind:'error',message:result.message});
  }
 }

 return <section className="contact-section" aria-labelledby="contact-heading">
  <h2 id="contact-heading">Get in touch</h2>
  <p>Have a project or opportunity in mind? Send me a message.</p>
  <form className="contact-form" onSubmit={submit} noValidate>
   <div className="contact-fields">
    <label htmlFor="contact-name">Name</label>
    <input id="contact-name" name="name" type="text" autoComplete="name" required value={fields.name} onChange={update} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name?'contact-name-error':undefined}/>
    {errors.name&&<span id="contact-name-error" className="contact-error">{errors.name}</span>}
    <label htmlFor="contact-email">Email</label>
    <input id="contact-email" name="email" type="email" autoComplete="email" required value={fields.email} onChange={update} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email?'contact-email-error':undefined}/>
    {errors.email&&<span id="contact-email-error" className="contact-error">{errors.email}</span>}
    <label htmlFor="contact-message">Message</label>
    <textarea id="contact-message" name="message" rows="5" required value={fields.message} onChange={update} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message?'contact-message-error':undefined}/>
    {errors.message&&<span id="contact-message-error" className="contact-error">{errors.message}</span>}
   </div>
   <input className="contact-honeypot" type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" aria-hidden="true" checked={fields.botcheck} onChange={update}/>
   <div className="contact-actions"><button type="submit" disabled={submitting}>{submitting?'Sending…':'Send message'}</button><a href="mailto:samarthad950@gmail.com">Or email me directly</a></div>
   {submitting&&<p className="contact-status" role="status">Sending your message…</p>}
   {feedback&&<p className="contact-status" role={feedback.kind==='error'?'alert':'status'}>{feedback.message}</p>}
  </form>
 </section>;
}