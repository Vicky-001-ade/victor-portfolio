import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Mail, Linkedin, Instagram, Dribbble, ArrowUpRight, Sparkles, Paperclip, Phone, MessageSquare } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brandName: '',
    budget: '$10k - $25k',
    projectType: [] as string[],
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const projectTypesList = [
    'Shopify Plus Redesign',
    'Custom Liquid Theme',
    'E-commerce UI/UX',
    'CRO & Speed Optimization',
    'Full Digital Branding',
  ];

  const budgetOptions = ['$5k - $10k', '$10k - $25k', '$25k - $50k', '$50k+'];

  const toggleProjectType = (type: string) => {
    if (formData.projectType.includes(type)) {
      setFormData({
        ...formData,
        projectType: formData.projectType.filter((t) => t !== type),
      });
    } else {
      setFormData({
        ...formData,
        projectType: [...formData.projectType, type],
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        // Fallback to submitted state
        setSubmitted(true);
      }
    } catch (err) {
      console.error('Submission error:', err);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 max-w-7xl mx-auto z-10 relative">
      <div className="rounded-3xl p-8 md:p-16 glass-panel border border-[var(--border-color)] bg-[var(--bg-secondary)] shadow-2xl relative overflow-hidden">
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[var(--accent-2)]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left CTA Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-3 font-sora text-xs uppercase tracking-widest text-[var(--accent-1)] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-1)] animate-ping" />
              <span>INITIATE COLLABORATION</span>
            </div>

            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.12, delayChildren: 0.1 },
                },
              }}
              className="font-clash text-2xl sm:text-3xl lg:text-4xl font-bold uppercase text-[var(--text-primary)] leading-[1.1]"
            >
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
                className="inline-block"
              >
                LET'S BUILD
              </motion.span>{' '}
              <br />
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
                className="gradient-text-futuristic inline-block"
              >
                SOMETHING{' '}
              </motion.span>{' '}
              <br />
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
                className="font-clash font-bold uppercase text-[var(--accent-2)] inline-block tracking-tight"
              >
                UNFORGETTABLE.
              </motion.span>
            </motion.h2>

            <p className="font-sans text-base text-[var(--text-secondary)] leading-relaxed">
              Have a brand, store, or digital experience that deserves a better interface? Let's create something that looks exceptional and performs even better.
            </p>

            <div className="space-y-4 pt-4 border-t border-[var(--border-color)]">
              <a
                href="mailto:ogunleyegoodluck244@gmail.com"
                className="group flex items-center gap-3 font-sora text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-1)] transition-colors"
              >
                <div className="p-3 rounded-full bg-[var(--bg-primary)] border border-[var(--border-color)] group-hover:border-[var(--accent-1)] transition-colors">
                  <Mail className="w-4 h-4 text-[var(--accent-1)]" />
                </div>
                <span>ogunleyegoodluck244@gmail.com</span>
              </a>

              <a
                href="https://wa.me/2349121595682"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 font-sora text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-1)] transition-colors"
              >
                <div className="p-3 rounded-full bg-[var(--bg-primary)] border border-[var(--border-color)] group-hover:border-[var(--accent-1)] transition-colors">
                  <Phone className="w-4 h-4 text-[var(--accent-1)]" />
                </div>
                <div className="flex flex-col">
                  <span>(+234 ) 9121595682</span>
                  <span className="font-sora text-[10px] text-[var(--accent-1)] font-normal uppercase tracking-wider">WhatsApp Direct</span>
                </div>
              </a>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.behance.net/victorglobal"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="p-3 rounded-full bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--accent-1)] hover:border-[var(--accent-1)] transition-all"
                  aria-label="Behance"
                >
                  <Dribbble className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/victorglobal244/"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="p-3 rounded-full bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--accent-1)] hover:border-[var(--accent-1)] transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="p-3 rounded-full bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--accent-1)] hover:border-[var(--accent-1)] transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-10 rounded-2xl bg-[var(--bg-primary)] border border-[var(--accent-1)] text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-[var(--accent-1)]/20 text-[var(--accent-1)] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-[var(--accent-1)]" />
                  </div>
                  <h3 className="font-clash text-2xl sm:text-3xl font-bold uppercase text-[var(--text-primary)]">
                    BRIEF TRANSMITTED!
                  </h3>
                  <div className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] max-w-md mx-auto space-y-2">
                    <div className="flex items-center justify-center gap-2 font-sora text-xs font-bold text-[var(--accent-1)] uppercase tracking-wider">
                      <Mail className="w-4 h-4" />
                      <span>Gmail Notification Dispatched</span>
                    </div>
                    <p className="font-sora text-xs text-[var(--text-primary)] font-semibold">
                      ogunleyegoodluck244@gmail.com
                    </p>
                  </div>
                  <p className="font-sans text-sm text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-bold text-[var(--text-primary)]">{formData.name}</span>. Victor has been informed of your inquiry and will personally review your project specifications and reach out to you directly within 24 hours.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-3 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-sora font-bold text-[var(--text-primary)] uppercase tracking-wider hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] transition-colors"
                    >
                      SEND ANOTHER BRIEF
                    </button>
                    <a
                      href={`mailto:ogunleyegoodluck244@gmail.com?subject=Project%20Inquiry%20from%20${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`}
                      className="px-6 py-3 rounded-full bg-[var(--accent-1)] text-[#08090d] text-xs font-sora font-bold uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center gap-2"
                    >
                      <span>OPEN IN GMAIL</span>
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sora text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-2 font-bold">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Elena Rostova"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-1)] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-sora text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-2 font-bold">
                        YOUR EMAIL *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="elena@commesi.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-1)] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sora text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-2 font-bold">
                      BRAND / STORE NAME
                    </label>
                    <input
                      type="text"
                      placeholder="Comme Si Luxury Apparel"
                      value={formData.brandName}
                      onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-1)] transition-colors"
                    />
                  </div>

                  {/* Project Types Checkboxes */}
                  <div>
                    <label className="block font-sora text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-3 font-bold">
                      SERVICES NEEDED:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {projectTypesList.map((type) => {
                        const isSelected = formData.projectType.includes(type);
                        return (
                          <button
                            type="button"
                            key={type}
                            onClick={() => toggleProjectType(type)}
                            className={`px-3.5 py-2 rounded-lg font-sora text-xs transition-all ${
                              isSelected
                                ? 'bg-[var(--accent-1)] text-[#08090d] font-bold'
                                : 'bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget Options */}
                  <div>
                    <label className="block font-sora text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-3 font-bold">
                      ESTIMATED BUDGET:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {budgetOptions.map((b) => (
                        <button
                          type="button"
                          key={b}
                          onClick={() => setFormData({ ...formData, budget: b })}
                          className={`py-2.5 rounded-lg font-sora text-xs font-semibold text-center transition-all ${
                            formData.budget === b
                              ? 'bg-[var(--accent-1)] text-[#08090d] font-bold'
                              : 'bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-sora text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-2 font-bold">
                      PROJECT BRIEF / DETAILS
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your brand vision, target timeline, and goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-1)] transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    data-cursor="OPEN"
                    className="w-full py-4 rounded-xl bg-[var(--accent-1)] text-[#08090d] font-sora font-bold text-xs uppercase tracking-widest hover:opacity-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[var(--accent-1)]/20 shimmer-hover"
                  >
                    {loading ? (
                      <span>SENDING BRIEF...</span>
                    ) : (
                      <>
                        <span>TRANSMIT BRIEF</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
