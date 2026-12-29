import {useState, type FormEvent} from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {SITE_PROFILE} from '../data/portfolio';
import {useScrollReveal} from '../hooks/useScrollReveal';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const {ref, isVisible} = useScrollReveal();
  const {contact} = SITE_PROFILE;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!trimmedMessage) {
      nextErrors.message = 'Please share a short message.';
    } else if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmittedData({
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    });
  };

  const mailtoHref = submittedData
    ? `mailto:${contact.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${submittedData.name}`
      )}&body=${encodeURIComponent(
        `${submittedData.message}\n\n— ${submittedData.name}\n${submittedData.email}`
      )}`
    : `mailto:${contact.email}`;

  return (
    <section
      id="contact"
      className="border-t border-[#D8DED9] bg-[#EEF1EE] py-20 sm:py-28 dark:border-[#262E2A] dark:bg-[#121614]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Contact Details */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-wider text-[#2A5238] dark:text-[#6B9E7A]">
              06. Contact
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#161B18] dark:text-[#F1F4F2]">
              {contact.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4E5A53] dark:text-[#A1ABA5]">
              Whether you&apos;re hiring for an internship, collaborating on a
              Data Science or Python project, or simply want to connect, feel
              free to reach out.
            </p>

            <dl className="mt-8 divide-y divide-[#D8DED9] border-t border-b border-[#D8DED9] dark:divide-[#262E2A] dark:border-[#262E2A]">
              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#2A5238] dark:text-[#6B9E7A]"
                    strokeWidth={1.75}
                  />
                  <div className="min-w-0">
                    <dt className="text-[11px] font-medium text-[#4E5A53] dark:text-[#8A968F]">
                      Email
                    </dt>
                    <dd className="truncate text-sm font-medium text-[#161B18] dark:text-[#F1F4F2]">
                      <a
                        href={`mailto:${contact.email}`}
                        className="hover:underline"
                      >
                        {contact.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#D8DED9] px-2.5 text-xs font-medium text-[#313B35] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:border-[#2A5238] hover:text-[#2A5238] dark:border-[#262E2A] dark:text-[#CBD3CE] dark:hover:border-[#6B9E7A] dark:hover:text-[#6B9E7A]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 py-4">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#2A5238] dark:text-[#6B9E7A]"
                  strokeWidth={1.75}
                />
                <div>
                  <dt className="text-[11px] font-medium text-[#4E5A53] dark:text-[#8A968F]">
                    Phone
                  </dt>
                  <dd className="font-mono text-sm tabular-nums text-[#161B18] dark:text-[#F1F4F2]">
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                      className="hover:underline"
                    >
                      {contact.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-3 py-4">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#2A5238] dark:text-[#6B9E7A]"
                  strokeWidth={1.75}
                />
                <div>
                  <dt className="text-[11px] font-medium text-[#4E5A53] dark:text-[#8A968F]">
                    Location
                  </dt>
                  <dd className="text-sm text-[#161B18] dark:text-[#F1F4F2]">
                    {contact.location}
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-3 py-4">
                <Linkedin
                  className="h-4 w-4 shrink-0 text-[#2A5238] dark:text-[#6B9E7A]"
                  strokeWidth={1.75}
                />
                <div className="min-w-0">
                  <dt className="text-[11px] font-medium text-[#4E5A53] dark:text-[#8A968F]">
                    LinkedIn
                  </dt>
                  <dd className="truncate text-sm text-[#4E5A53] dark:text-[#A1ABA5]">
                    {contact.linkedinUrl.trim() ? (
                      <a
                        href={contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#161B18] hover:underline dark:text-[#F1F4F2]"
                      >
                        {contact.linkedinUrl}
                      </a>
                    ) : (
                      <span>
                        {contact.linkedinPlaceholder}{' '}
                        <span className="text-xs opacity-75">
                          (editable placeholder)
                        </span>
                      </span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-3 py-4">
                <Github
                  className="h-4 w-4 shrink-0 text-[#2A5238] dark:text-[#6B9E7A]"
                  strokeWidth={1.75}
                />
                <div className="min-w-0">
                  <dt className="text-[11px] font-medium text-[#4E5A53] dark:text-[#8A968F]">
                    GitHub
                  </dt>
                  <dd className="truncate text-sm text-[#4E5A53] dark:text-[#A1ABA5]">
                    {contact.githubUrl.trim() ? (
                      <a
                        href={contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#161B18] hover:underline dark:text-[#F1F4F2]"
                      >
                        {contact.githubUrl}
                      </a>
                    ) : (
                      <span>
                        {contact.githubPlaceholder}{' '}
                        <span className="text-xs opacity-75">
                          (editable placeholder)
                        </span>
                      </span>
                    )}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#D8DED9] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#262E2A] dark:bg-[#161B19]">
              {submittedData ? (
                <div className="py-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#2A5238]/12 text-[#2A5238] dark:bg-[#6B9E7A]/15 dark:text-[#6B9E7A]">
                    <Check className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium text-[#161B18] dark:text-[#F1F4F2]">
                    Message prepared for {contact.email}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E5A53] dark:text-[#A1ABA5]">
                    Thank you, {submittedData.name}. Because this site runs
                    without a backend mail server, click below to send your note
                    directly through your email client.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#2A5238] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#21422C] dark:bg-[#2F573C] dark:hover:bg-[#3A6B4A]"
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.75} />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="inline-flex min-h-[44px] items-center rounded-md border border-[#D8DED9] px-5 py-2.5 text-sm font-medium text-[#161B18] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#EEF1EE] dark:border-[#262E2A] dark:text-[#F1F4F2] dark:hover:bg-[#1E2622]"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#313B35] dark:text-[#CBD3CE]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({...prev, name: undefined}));
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        placeholder="Your full name"
                        className="mt-2 block w-full rounded-md border border-[#CBD3CD] bg-[#F7F8F6] px-3.5 py-2.5 text-sm text-[#161B18] placeholder-[#7B8780] transition-colors focus:border-[#2A5238] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#2B342F] dark:bg-[#0E1110] dark:text-[#F1F4F2] dark:placeholder-[#6B7770] dark:focus:border-[#6B9E7A]"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs text-[#9E2A2B] dark:text-[#F08A8B]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#313B35] dark:text-[#CBD3CE]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({...prev, email: undefined}));
                          }
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        placeholder="you@example.com"
                        className="mt-2 block w-full rounded-md border border-[#CBD3CD] bg-[#F7F8F6] px-3.5 py-2.5 text-sm text-[#161B18] placeholder-[#7B8780] transition-colors focus:border-[#2A5238] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#2B342F] dark:bg-[#0E1110] dark:text-[#F1F4F2] dark:placeholder-[#6B7770] dark:focus:border-[#6B9E7A]"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs text-[#9E2A2B] dark:text-[#F08A8B]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#313B35] dark:text-[#CBD3CE]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(event) => {
                        setMessage(event.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({...prev, message: undefined}));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder="Tell me about the role, project, or idea you'd like to discuss."
                      className="mt-2 block w-full resize-y rounded-md border border-[#CBD3CD] bg-[#F7F8F6] px-3.5 py-2.5 text-sm leading-relaxed text-[#161B18] placeholder-[#7B8780] transition-colors focus:border-[#2A5238] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#2B342F] dark:bg-[#0E1110] dark:text-[#F1F4F2] dark:placeholder-[#6B7770] dark:focus:border-[#6B9E7A]"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs text-[#9E2A2B] dark:text-[#F08A8B]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#4E5A53] dark:text-[#8A968F]">
                      Opens cleanly in your email app after validation.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#2A5238] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#21422C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A7C59] dark:bg-[#2F573C] dark:hover:bg-[#3A6B4A]"
                    >
                      <span>Send Message</span>
                      <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
