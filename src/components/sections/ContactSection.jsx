import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { contactData } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';
import { SectionHeader } from '../ui/SectionHeader';
import './ContactSection.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export function ContactSection() {
  const [copiedId, setCopiedId] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const emailChannel = contactData.channels.find((ch) => ch.id === 'email');

  const handleCopy = async (id, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setStatus({ type: 'error', text: `Clipboard unavailable — value: ${value}` });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ type: 'error', text: 'Please fill out all fields before submitting.' });
      return;
    }

    if (emailChannel?.href) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${trimmedName}`);
      const body = encodeURIComponent(
        `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`,
      );
      window.location.href = `${emailChannel.href}?subject=${subject}&body=${body}`;
      setStatus({ type: 'success', text: 'Opening your email client with your message.' });
    } else {
      setStatus({
        type: 'success',
        text: 'Message validated — update your real email in src/data/portfolioData.js to enable mailto.',
      });
    }

    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          headingId="contact-heading"
          index={contactData.index}
          eyebrow={contactData.eyebrow}
          titleLead={contactData.titleLead}
          titleAccent={contactData.titleAccent}
          titleTail={contactData.titleTail}
        />

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EXPO_EASE }}
          >
            <p className="contact__subcopy">{contactData.subcopy}</p>

            <ul className="contact__channels" aria-label="Contact channels">
              {contactData.channels.map((channel) => {
                const isCopied = copiedId === channel.id;
                return (
                  <li key={channel.id} className="contact__channel">
                    <div className="contact__channel-left">
                      <span className="contact__channel-name">{channel.label}</span>
                      <span className="contact__channel-note">
                        {channel.href ? channel.value : channel.placeholderNote}
                      </span>
                    </div>

                    <div className="contact__channel-right">
                      <span>{channel.value}</span>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.id === 'email' ? undefined : '_blank'}
                          rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                          className="contact__channel-action"
                        >
                          <span>Open</span>
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          className={`contact__channel-action ${
                            isCopied ? 'contact__channel-action--copied' : ''
                          }`}
                          onClick={() => handleCopy(channel.id, channel.value)}
                        >
                          {isCopied ? (
                            <>
                              <Check size={12} aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          <motion.div
            className="contact__form-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EXPO_EASE }}
          >
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__label">
                  01 // Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="contact__input"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__label">
                  02 // Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="contact__input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message" className="contact__label">
                  03 // Message
                </label>
                <textarea
                  id="contact-message"
                  className="contact__textarea"
                  placeholder="Share a project idea, question, or collaboration note..."
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  required
                />
              </div>

              <div className="contact__form-footer">
                <MagneticButton type="submit" variant="primary">
                  Send Message
                </MagneticButton>

                {status.text && (
                  <p
                    role="status"
                    className={`contact__status ${
                      status.type === 'error' ? 'contact__status--error' : ''
                    }`}
                  >
                    {status.text}
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
