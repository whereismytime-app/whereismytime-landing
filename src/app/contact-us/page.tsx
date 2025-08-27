'use client';

import { useState } from 'react';

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16 sm:px-8">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Contact Us</h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto">
            We&apos;re here to help! Reach out to us with any questions, feedback, or support requests. Our team is dedicated to providing prompt and helpful assistance.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="sr-only" htmlFor="name">Your Name</label>
              <input 
                className="w-full bg-[var(--card-bg-color)] text-[var(--text-primary)] placeholder-[var(--text-secondary)] border-none rounded-xl p-4 focus:ring-2 focus:ring-[var(--primary-color)] focus:outline-none transition-shadow"
                id="name"
                placeholder="Your Name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="sr-only" htmlFor="email">Your Email</label>
              <input 
                className="w-full bg-[var(--card-bg-color)] text-[var(--text-primary)] placeholder-[var(--text-secondary)] border-none rounded-xl p-4 focus:ring-2 focus:ring-[var(--primary-color)] focus:outline-none transition-shadow"
                id="email"
                placeholder="Your Email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <label className="sr-only" htmlFor="subject">Subject</label>
            <input 
              className="w-full bg-[var(--card-bg-color)] text-[var(--text-primary)] placeholder-[var(--text-secondary)] border-none rounded-xl p-4 focus:ring-2 focus:ring-[var(--primary-color)] focus:outline-none transition-shadow"
              id="subject"
              placeholder="Subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="sr-only" htmlFor="message">Your Message</label>
            <textarea 
              className="w-full bg-[var(--card-bg-color)] text-[var(--text-primary)] placeholder-[var(--text-secondary)] border-none rounded-xl p-4 focus:ring-2 focus:ring-[var(--primary-color)] focus:outline-none transition-shadow resize-y"
              id="message"
              placeholder="Your Message"
              rows={6}
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <div className="text-center">
            <button 
              className="btn-primary w-full sm:w-auto px-8"
              type="submit"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
