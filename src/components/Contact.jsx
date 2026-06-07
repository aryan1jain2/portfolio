import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

const inputClass =
  'w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white placeholder-neutral-500 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30 transition-all';

const Contact = () => {
  const [flipped, setFlipped] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');
  const formRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus('');
    try {
      await emailjs.sendForm(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        formRef.current,
        'YOUR_PUBLIC_KEY',
      );
      setStatus('sent');
      formRef.current.reset();
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="h-full w-full perspective-1000">
      <div
        className={`relative h-full w-full preserve-3d transition-transform ${
          flipped ? 'rotate-y-180' : 'rotate-y-0'
        }`}
      >
        {/* ── Front face ── */}
        <motion.div
          className={`absolute inset-0 backface-hidden flex flex-col justify-between p-6 ${
            flipped ? 'pointer-events-none' : 'cursor-pointer'
          }`}
          style={{
            borderRadius: 16,
            background: 'linear-gradient(145deg, #171717 55%, rgba(16,185,129,0.18) 100%)',
          }}
          whileHover={{
            boxShadow: '0 0 0 1px rgba(52,211,153,0.25), 0 0 30px rgba(52,211,153,0.12)',
          }}
          transition={{ duration: 0.25 }}
          onClick={() => !flipped && setFlipped(true)}
        >
          <div className="flex justify-between items-start">
            <p className="text-neutral-400 text-sm font-light leading-relaxed">
              Have some <br /> questions?
            </p>
            <span className="text-emerald-400 text-xl">↗</span>
          </div>

          <h2 className="text-5xl font-heading font-medium text-white leading-tight">
            Contact<br />
            <span className="italic font-light text-emerald-400">me.</span>
          </h2>
        </motion.div>

        {/* ── Back face ── */}
        <motion.div
          className={`absolute inset-0 backface-hidden rotate-y-180 flex flex-col p-6 ${
            !flipped ? 'pointer-events-none' : ''
          }`}
          style={{
            borderRadius: 16,
            background: 'linear-gradient(325deg, #171717 55%, rgba(16,185,129,0.18) 100%)',
          }}
          whileHover={{
            boxShadow: '0 0 0 1px rgba(52,211,153,0.25), 0 0 30px rgba(52,211,153,0.12)',
          }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-heading font-medium text-white">
              Get in <span className="italic text-emerald-400">touch.</span>
            </h3>
            <button
              onClick={() => {
                setFlipped(false);
                setStatus('');
              }}
              className="text-neutral-500 hover:text-white transition-colors text-lg leading-none"
            >
              ✕
            </button>
          </div>

          {status === 'sent' ? (
            <div className="flex flex-col items-center justify-center flex-1 gap-2 text-center">
              <p className="text-lg font-medium text-white">Message sent!</p>
              <p className="text-sm text-neutral-400">
                I'll get back to you soon.
              </p>
              <button
                onClick={() => {
                  setFlipped(false);
                  setStatus('');
                }}
                className="mt-4 rounded-lg bg-emerald-500 px-6 py-2 text-sm font-semibold text-white hover:bg-emerald-400 transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="flex flex-col gap-2 flex-1"
            >
              <input
                name="user_name"
                type="text"
                placeholder="Name"
                required
                className={inputClass}
              />
              <input
                name="user_email"
                type="email"
                placeholder="Email"
                required
                className={inputClass}
              />
              <textarea
                name="message"
                placeholder="Your message..."
                required
                rows={3}
                className={`${inputClass} resize-none flex-1`}
              />
              {status === 'error' && (
                <p className="text-xs text-red-400">
                  Failed to send — try again.
                </p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="w-full rounded-lg bg-emerald-500 py-2 text-sm font-semibold text-white hover:bg-emerald-400 disabled:opacity-50 transition-colors"
              >
                {sending ? 'Sending...' : 'Send message'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
