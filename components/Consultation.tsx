'use client';
import { useState } from 'react';

const divisions = ['Study Abroad & Student Visas', 'Skilled Immigration', 'Business Migration', 'Investment Migration'];
export default function Consultation() {
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  return <form className="consultation-form" onSubmit={event => { event.preventDefault(); setMessage('This is a design preview. Enquiry delivery will be enabled when the lead service is connected.'); }}>
    <div className="field-grid"><label>Full name<input name="name" placeholder="Your name" required autoComplete="name" /></label><label>Email<input name="email" type="email" placeholder="you@example.com" required autoComplete="email" /></label></div>
    <div className="field-grid"><label>Phone<input name="phone" type="tel" placeholder="Including country code" required autoComplete="tel" /></label><label>Service<select name="service" required value={service} onChange={e => setService(e.target.value)}><option value="">Select a division</option>{divisions.map(item => <option key={item}>{item}</option>)}</select></label></div>
    <label>Tell us about your goals<textarea name="message" rows={3} placeholder="Preferred destination or requirements" /></label>
    <label className="consent"><input type="checkbox" required /> I agree to be contacted about my enquiry.</label>
    <button className="button" type="submit">Request consultation <span>↗</span></button>
    {message && <p role="status" className="form-message">{message}</p>}
  </form>;
}
