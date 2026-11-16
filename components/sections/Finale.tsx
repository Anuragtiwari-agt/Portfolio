'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { PROFILE } from '@/lib/data';
import { scrollToId } from '@/components/ui/SmoothScroll';

const CONTACT = [
  { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s+/g, '')}` },
  { label: 'GitHub', value: 'anuragtiwari48048-cmd', href: PROFILE.github },
  { label: 'LinkedIn', value: 'anurag-tiwari-99064324b', href: PROFILE.linkedin },
  { label: 'Location', value: PROFILE.location, href: undefined as string | undefined },
];

export default function Finale() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry — ${name || 'Website visitor'}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section className="finale" id="contact">
      <div className="fin-glow" />
      <p className="eyebrow center">CHAPTER VIII · CONTACT</p>
      <motion.h2 className="fin-title" initial="h" whileInView="s" viewport={{ once: true, amount: 0.3 }}>
        {['LET’S WORK', 'TOGETHER'].map((l, i) => (
          <span key={l} className={`fl ${i ? 'outline' : ''}`}>
            <motion.span variants={{ h: { y: '105%' }, s: { y: '0%' } }} transition={{ delay: i * 0.12, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
              {l}
            </motion.span>
          </span>
        ))}
      </motion.h2>
      <p className="fin-sub">
        I am open to software engineering and cyber security roles. Send a message and I will respond promptly.
      </p>

      <div className="contact">
        <div className="contact-info">
          <h3>Contact details</h3>
          <ul>
            {CONTACT.map((c) => (
              <li key={c.label}>
                <span>{c.label}</span>
                {c.href ? <a href={c.href}>{c.value}</a> : <p>{c.value}</p>}
              </li>
            ))}
          </ul>
          <a className="ab-resume" href={PROFILE.resume} target="_blank" rel="noreferrer">
            Download résumé <span>↗</span>
          </a>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div className="cf-grid">
            <label>
              <span>Name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
            </label>
            <label>
              <span>Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            </label>
          </div>
          <label>
            <span>Message</span>
            <textarea rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required />
          </label>
          <button className="btn-red" type="submit">
            Send message
          </button>
          {sent && <p className="cf-note">Your email app should open with the message ready to send.</p>}
        </form>
      </div>

      <footer className="fin-foot">
        <span>© 2026 {PROFILE.realName}</span>
        <button type="button" onClick={() => scrollToId('billboard')}>
          Back to top ↑
        </button>
      </footer>
    </section>
  );
}
