"use client";
import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const contact = t.contact;

  const [form, setForm] = useState<FormData>({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = "w-full px-4 py-3 border border-secondary rounded-btn font-body font-400 text-dark text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all duration-200 bg-white placeholder:text-muted/60";

  return (
    <section id="contact" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
          {/* Left: Info */}
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-5 h-px bg-accent" />
              <span className="text-accent font-body font-600 text-xs tracking-[0.15em] uppercase italic">{contact.eyebrow}</span>
            </div>
            <h2 className="font-heading font-800 text-dark text-3xl md:text-[40px] leading-[1.1] tracking-tight mb-4">
              {contact.heading}
            </h2>
            <p className="font-body font-400 text-muted text-base leading-relaxed mb-10">
              {contact.body}
            </p>

            {/* Contact Info Cards */}
            <div className="space-y-3">
              {[
                {
                  icon: (
                    <svg className="w-4.5 h-4.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  ),
                  title: contact.address.title,
                  content: <p className="font-body font-400 text-muted text-sm">{contact.address.value}</p>,
                },
                {
                  icon: (
                    <svg className="w-4.5 h-4.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  ),
                  title: contact.phone.title,
                  content: contact.phone.values.map((v, i) => <p key={i} className="font-body font-400 text-muted text-sm">{v}</p>),
                },
                {
                  icon: (
                    <svg className="w-4.5 h-4.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  ),
                  title: contact.emailInfo.title,
                  content: contact.emailInfo.values.map((v, i) => <p key={i} className="font-body font-400 text-muted text-sm">{v}</p>),
                },
              ].map((card, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-secondary hover:border-primary/30 transition-colors duration-200">
                  <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    {card.icon}
                  </div>
                  <div>
                    <h4 className="font-heading font-700 text-dark text-sm mb-1 tracking-tight">{card.title}</h4>
                    {card.content}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div>
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-7 h-7 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="font-heading font-800 text-dark text-xl mb-2 tracking-tight">{contact.success.title}</h3>
                <p className="font-body font-400 text-muted text-sm">{contact.success.body}</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 bg-primary text-white font-body font-600 text-sm px-6 py-3 rounded-btn hover:bg-primary-dark transition-colors"
                >
                  {contact.success.again}
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-xl2 border border-secondary p-7 shadow-card">
                <h3 className="font-heading font-700 text-dark text-lg mb-6 tracking-tight">Envoyez-nous un message</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-body font-600 text-dark text-xs mb-1.5 uppercase tracking-wide">{contact.form.name}</label>
                      <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder={contact.form.namePlaceholder} className={inputClass} />
                    </div>
                    <div>
                      <label className="block font-body font-600 text-dark text-xs mb-1.5 uppercase tracking-wide">{contact.form.email}</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder={contact.form.emailPlaceholder} className={inputClass} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-body font-600 text-dark text-xs mb-1.5 uppercase tracking-wide">{contact.form.phone}</label>
                      <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder={contact.form.phonePlaceholder} className={inputClass} />
                    </div>
                    <div>
                      <label className="block font-body font-600 text-dark text-xs mb-1.5 uppercase tracking-wide">{contact.form.subject}</label>
                      <select name="subject" value={form.subject} onChange={handleChange} className={inputClass}>
                        <option value="">{contact.form.subjectPlaceholder}</option>
                        {contact.form.subjectOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block font-body font-600 text-dark text-xs mb-1.5 uppercase tracking-wide">{contact.form.message}</label>
                    <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder={contact.form.messagePlaceholder} className={`${inputClass} resize-none`} />
                  </div>
                  <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-body font-600 text-sm py-3.5 rounded-btn transition-all duration-300 hover:shadow-green hover:-translate-y-0.5">
                    {contact.form.submit}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
