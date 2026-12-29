import React, { useRef, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppQuoteMessage,
  buildWhatsAppQuoteUrl,
  siteContent,
  type QuoteFormData,
} from '../data/siteContent';

interface ContactSectionProps {
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedCategory,
  onCategoryChange,
}) => {
  const { company, productCategories } = siteContent;
  const formRef = useRef<HTMLFormElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState('');
  const [dirty, setDirty] = useState({ name: false, phone: false });
  const [touched, setTouched] = useState({ name: false, phone: false });
  const [submittedAttempt, setSubmittedAttempt] = useState(false);
  const [confirmedData, setConfirmedData] = useState<QuoteFormData | null>(null);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const showNameValidation = touched.name || submittedAttempt;
  const showPhoneValidation = touched.phone || submittedAttempt;

  const nameTrimmed = name.trim();
  const phoneTrimmed = phone.trim();

  const nameError = showNameValidation
    ? nameTrimmed.length === 0
      ? 'Please enter your name or company.'
      : ''
    : '';

  const phoneError = showPhoneValidation
    ? phoneTrimmed.length === 0
      ? 'Please enter your phone or WhatsApp number.'
      : phoneTrimmed.length < 9
        ? 'Enter at least 9 characters for a valid phone number.'
        : ''
    : '';

  const isNameInvalid = Boolean(nameError);
  const isNameValid = showNameValidation && !isNameInvalid;
  const isPhoneInvalid = Boolean(phoneError);
  const isPhoneValid = showPhoneValidation && !isPhoneInvalid;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;

    const nativeValid = form ? form.checkValidity() : true;
    const trimmedNameValid = nameTrimmed.length > 0;
    const trimmedPhoneValid = phoneTrimmed.length >= 9;

    if (!nativeValid || !trimmedNameValid || !trimmedPhoneValid) {
      setSubmittedAttempt(true);
      setTouched({ name: true, phone: true });
      setStatusMessage(
        'Please complete the required name and phone fields before sending your quote.'
      );

      if (!trimmedNameValid) {
        nameInputRef.current?.focus();
      } else if (!trimmedPhoneValid) {
        phoneInputRef.current?.focus();
      } else {
        const firstInvalid = form?.querySelector<HTMLElement>(':invalid');
        firstInvalid?.focus();
      }
      return;
    }

    const payload: QuoteFormData = {
      name: nameTrimmed,
      phone: phoneTrimmed,
      category: selectedCategory,
      quantity: quantity.trim(),
    };

    const whatsappUrl = buildWhatsAppQuoteUrl(payload);
    setConfirmedData(payload);
    setCopied(false);
    setStatusMessage(
      'Quote message prepared and opened for WhatsApp. You can also copy the message or reopen WhatsApp below.'
    );
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!confirmedData) return;
    const message = buildWhatsAppQuoteMessage(confirmedData);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setStatusMessage('Quote message copied to clipboard.');
    } catch {
      setStatusMessage(
        'Unable to copy automatically. Use the Open WhatsApp link to send your message.'
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 bg-[#F8F7F4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#B45309]">
            Dispatch &amp; Yard Location
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1A1918]"
          >
            Request a Quote or Visit Our Nawagamuwa Yard
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#57534E] leading-[1.6]">
            Direct material pricing and dispatch scheduling seven days a week.
            Send your requirements via WhatsApp or contact our yard desk
            directly.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Quick-Quote Inquiry Form */}
          <div className="lg:col-span-6 border border-[#DCD7CD] rounded-[6px] bg-[#EFECE6] p-6 sm:p-8">
            <h3 className="text-xl font-bold tracking-[-0.025em] text-[#1A1918]">
              Quick-Quote Inquiry
            </h3>
            <p className="mt-1.5 text-sm text-[#57534E] leading-[1.6]">
              Prepare a structured quote request for immediate confirmation on
              WhatsApp.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-5"
            >
              {/* Field 1: Name */}
              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-sm font-medium text-[#1A1918] mb-1.5"
                >
                  Name <span className="text-[#991B1B]" aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="quote-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (!dirty.name) {
                      setDirty((prev) => ({ ...prev, name: true }));
                    }
                  }}
                  onBlur={() => {
                    if (dirty.name) {
                      setTouched((prev) => ({ ...prev, name: true }));
                    }
                  }}
                  aria-invalid={isNameInvalid ? 'true' : undefined}
                  aria-describedby={isNameInvalid ? 'quote-name-error' : undefined}
                  placeholder="e.g., Kamal Perera / Perera Builders"
                  className={`field-control w-full min-h-[48px] rounded-[6px] border bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#1A1918] placeholder:text-[#57534E]/70 transition-colors ${
                    isNameInvalid
                      ? 'user-invalid-fallback border-[#991B1B]'
                      : isNameValid
                        ? 'user-valid-fallback border-[#1E3F32]'
                        : 'border-[#DCD7CD]'
                  }`}
                />
                {isNameInvalid && (
                  <p
                    id="quote-name-error"
                    className="mt-1.5 text-xs font-medium text-[#991B1B]"
                  >
                    {nameError}
                  </p>
                )}
              </div>

              {/* Field 2: Phone / WhatsApp */}
              <div>
                <label
                  htmlFor="quote-phone"
                  className="block text-sm font-medium text-[#1A1918] mb-1.5"
                >
                  Phone / WhatsApp{' '}
                  <span className="text-[#991B1B]" aria-hidden="true">*</span>
                </label>
                <input
                  ref={phoneInputRef}
                  id="quote-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  minLength={9}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (!dirty.phone) {
                      setDirty((prev) => ({ ...prev, phone: true }));
                    }
                  }}
                  onBlur={() => {
                    if (dirty.phone) {
                      setTouched((prev) => ({ ...prev, phone: true }));
                    }
                  }}
                  aria-invalid={isPhoneInvalid ? 'true' : undefined}
                  aria-describedby={isPhoneInvalid ? 'quote-phone-error' : undefined}
                  placeholder="e.g., +94 76 096 2574"
                  className={`field-control w-full min-h-[48px] rounded-[6px] border bg-[#F8F7F4] px-3.5 py-2.5 font-mono text-sm text-[#1A1918] placeholder:font-sans placeholder:text-[#57534E]/70 transition-colors ${
                    isPhoneInvalid
                      ? 'user-invalid-fallback border-[#991B1B]'
                      : isPhoneValid
                        ? 'user-valid-fallback border-[#1E3F32]'
                        : 'border-[#DCD7CD]'
                  }`}
                />
                {isPhoneInvalid && (
                  <p
                    id="quote-phone-error"
                    className="mt-1.5 text-xs font-medium text-[#991B1B]"
                  >
                    {phoneError}
                  </p>
                )}
              </div>

              {/* Field 3: Material Category */}
              <div>
                <label
                  htmlFor="quote-category"
                  className="block text-sm font-medium text-[#1A1918] mb-1.5"
                >
                  Material Category
                </label>
                <select
                  id="quote-category"
                  name="category"
                  value={selectedCategory}
                  onChange={(e) => onCategoryChange(e.target.value)}
                  className="field-control text-sm"
                >
                  {productCategories.map((category) => (
                    <option key={category.id} value={category.quoteLabel}>
                      {category.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Field 4: Estimated Quantity / Bag Size */}
              <div>
                <label
                  htmlFor="quote-quantity"
                  className="block text-sm font-medium text-[#1A1918] mb-1.5"
                >
                  Estimated Quantity / Bag Size
                </label>
                <input
                  id="quote-quantity"
                  name="quantity"
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 20 x 35kg bags, 16kg bags, or 2 tipper cubes"
                  className="field-control text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#1E3F32] hover:bg-[#163026] text-[#F8F7F4] rounded-[6px] py-3.5 px-5 font-medium text-sm min-h-[48px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare size={16} aria-hidden="true" />
                <span>Send Quote via WhatsApp</span>
              </button>

              {/* Polite live status region */}
              <div
                role="status"
                aria-live="polite"
                className="visually-hidden"
              >
                {statusMessage}
              </div>
            </form>

            {/* Inline confirmation box after valid submission */}
            {confirmedData && (
              <div className="mt-5 bg-[#F8F7F4] border border-[#DCD7CD] rounded-[6px] p-4">
                <p className="text-sm font-semibold text-[#1A1918]">
                  Quote message prepared for WhatsApp
                </p>
                <pre className="mt-2.5 p-3 rounded-[4px] border border-[#DCD7CD] bg-[#EFECE6] font-mono text-xs text-[#1A1918] whitespace-pre-wrap break-words leading-[1.55]">
                  {buildWhatsAppQuoteMessage(confirmedData)}
                </pre>
                <div className="mt-3.5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-1.5 border border-[#DCD7CD] bg-[#F8F7F4] hover:border-[#1A1918] text-[#1A1918] rounded-[6px] px-3.5 py-2 text-xs font-medium min-h-[44px] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check size={14} aria-hidden="true" className="text-[#1E3F32]" />
                        <span>Copied Message</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        <span>Copy Quote Message</span>
                      </>
                    )}
                  </button>

                  <a
                    href={buildWhatsAppQuoteUrl(confirmedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#1E3F32] hover:bg-[#163026] text-[#F8F7F4] rounded-[6px] px-4 py-2 text-xs font-medium min-h-[44px] transition-colors"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            {/* Direct contact strip below form */}
            <div className="mt-6 pt-6 border-t border-[#DCD7CD]">
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#57534E]">
                Direct Yard Dispatch Lines
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={company.primaryPhoneTel}
                  className="inline-flex items-center gap-2 border border-[#DCD7CD] bg-[#F8F7F4] hover:border-[#1A1918] rounded-[6px] px-3.5 py-2.5 font-mono text-xs font-medium text-[#1A1918] min-h-[44px] transition-colors"
                >
                  <Phone size={14} aria-hidden="true" className="text-[#1E3F32]" />
                  <span>{company.primaryPhone}</span>
                </a>

                <a
                  href={company.secondaryPhoneTel}
                  className="inline-flex items-center gap-2 border border-[#DCD7CD] bg-[#F8F7F4] hover:border-[#1A1918] rounded-[6px] px-3.5 py-2.5 font-mono text-xs font-medium text-[#1A1918] min-h-[44px] transition-colors"
                >
                  <Phone size={14} aria-hidden="true" className="text-[#1E3F32]" />
                  <span>{company.secondaryPhone}</span>
                </a>

                <a
                  href={company.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#1E3F32] bg-[#F8F7F4] hover:bg-[#1E3F32] text-[#1E3F32] hover:text-[#F8F7F4] rounded-[6px] px-3.5 py-2.5 text-xs font-medium min-h-[44px] transition-colors"
                >
                  <MessageSquare size={14} aria-hidden="true" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Yard Info Card + Google Map Embed */}
          <div className="lg:col-span-6">
            <div className="border border-[#DCD7CD] rounded-[6px] bg-[#F8F7F4] divide-y divide-[#DCD7CD]">
              <div className="p-5 sm:p-6">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#57534E]">
                  Yard Address
                </p>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-[#1A1918] leading-[1.6]">
                  {company.address}
                </p>
                <a
                  href={company.mapLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3F32] hover:underline"
                >
                  <MapPin size={15} aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>

              <div className="p-5 sm:p-6">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#57534E]">
                  Opening Hours
                </p>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-[#1A1918]">
                  {company.hours}
                </p>
              </div>

              <div className="p-5 sm:p-6">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#57534E]">
                  Email &amp; Telephone
                </p>
                <div className="mt-2 space-y-1.5">
                  <p>
                    <a
                      href={`mailto:${company.email}`}
                      className="text-sm font-medium text-[#1A1918] hover:text-[#1E3F32] hover:underline break-all"
                    >
                      {company.email}
                    </a>
                  </p>
                  <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-sm text-[#1A1918]">
                    <a
                      href={company.primaryPhoneTel}
                      className="hover:text-[#1E3F32] hover:underline"
                    >
                      {company.primaryPhone}
                    </a>
                    <span aria-hidden="true" className="text-[#DCD7CD]">
                      /
                    </span>
                    <a
                      href={company.secondaryPhoneTel}
                      className="hover:text-[#1E3F32] hover:underline"
                    >
                      {company.secondaryPhone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#57534E]">
                  Coordinates
                </p>
                <p className="font-mono text-sm text-[#1A1918]">
                  {company.coordinates.lat}, {company.coordinates.lng}
                </p>
              </div>
            </div>

            <div className="mt-6 border border-[#DCD7CD] rounded-[6px] overflow-hidden bg-[#EFECE6]">
              <iframe
                title="Ariyarathna Suppliers & Construction Nawagamuwa Yard Location"
                src={company.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[320px] sm:h-[360px] border-0 block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
