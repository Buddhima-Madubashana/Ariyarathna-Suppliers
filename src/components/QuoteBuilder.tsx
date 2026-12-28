import React, { useState, useEffect, useRef } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, Check, Copy, MessageCircle } from 'lucide-react';
import {
  siteContent,
  buildWhatsAppQuoteMessage,
  buildWhatsAppQuoteUrl,
  type QuoteCategory,
  type QuoteFormData,
} from '../data/siteContent';
import { TipperTruckProgress } from './TipperTruckProgress';
import { EditorialReveal } from './EditorialReveal';

interface QuoteBuilderProps {
  selectedCategory: QuoteCategory;
  onCategoryChange: (category: QuoteCategory) => void;
  reducedMotion?: boolean;
}

const STEPS = [
  { num: 1 as const, label: 'Material', shortLabel: 'Material' },
  { num: 2 as const, label: 'Quantity & Location', shortLabel: 'Quantity' },
  { num: 3 as const, label: 'Contact & Preview', shortLabel: 'Contact' },
];

export const QuoteBuilder: React.FC<QuoteBuilderProps> = ({
  selectedCategory,
  onCategoryChange,
  reducedMotion = false,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<QuoteFormData>({
    category: selectedCategory,
    quantity: '',
    location: '',
    name: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof QuoteFormData, boolean>>>({});
  const [copied, setCopied] = useState(false);

  const quantityRef = useRef<HTMLInputElement | null>(null);
  const locationRef = useRef<HTMLInputElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, category: selectedCategory }));
  }, [selectedCategory]);

  const validateSingleField = (key: keyof QuoteFormData, value: string): string | undefined => {
    const trimmed = value.trim();
    if (key === 'quantity' && !trimmed) {
      return 'Enter an estimated quantity (for example: 3 cubes, 10 tons, or 25 bags).';
    }
    if (key === 'location' && !trimmed) {
      return 'Enter the delivery town or project site location.';
    }
    if (key === 'name' && !trimmed) {
      return 'Enter your name or company name.';
    }
    if (key === 'phone') {
      const cleaned = trimmed.replace(/[^\d+]/g, '');
      if (cleaned.length < 9) {
        return 'Enter a valid Sri Lankan phone or WhatsApp number (at least 9 digits).';
      }
    }
    return undefined;
  };

  const updateField = <K extends keyof QuoteFormData>(key: K, value: QuoteFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (key === 'category') {
      onCategoryChange(value as QuoteCategory);
    }
    // Re-validate only after user has interacted/blurred or tried submitting
    if (touched[key] || errors[key]) {
      const msg = validateSingleField(key, String(value));
      setErrors((prev) => {
        const next = { ...prev };
        if (msg) next[key] = msg;
        else delete next[key];
        return next;
      });
    }
  };

  const handleBlur = (key: keyof QuoteFormData) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const msg = validateSingleField(key, String(formData[key]));
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) next[key] = msg;
      else delete next[key];
      return next;
    });
  };

  const validateStep = (targetStep: 1 | 2 | 3, focusFirstInvalid = true): boolean => {
    const nextErrors: Partial<Record<keyof QuoteFormData, string>> = {};
    if (targetStep === 2) {
      const qErr = validateSingleField('quantity', formData.quantity);
      const lErr = validateSingleField('location', formData.location);
      if (qErr) nextErrors.quantity = qErr;
      if (lErr) nextErrors.location = lErr;
      setTouched((prev) => ({ ...prev, quantity: true, location: true }));
    }
    if (targetStep === 3) {
      const nErr = validateSingleField('name', formData.name);
      const pErr = validateSingleField('phone', formData.phone);
      if (nErr) nextErrors.name = nErr;
      if (pErr) nextErrors.phone = pErr;
      setTouched((prev) => ({ ...prev, name: true, phone: true }));
    }

    setErrors((prev) => ({ ...prev, ...nextErrors }));

    if (focusFirstInvalid) {
      if (nextErrors.quantity) quantityRef.current?.focus();
      else if (nextErrors.location) locationRef.current?.focus();
      else if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
    }

    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2 && validateStep(2)) {
      setStep(3);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const step2Valid = validateStep(2, false);
    if (!step2Valid) {
      setStep(2);
      return;
    }
    const step3Valid = validateStep(3, true);
    if (!step3Valid) {
      return;
    }
    const url = buildWhatsAppQuoteUrl(formData);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const previewMessage = buildWhatsAppQuoteMessage(formData);
  const whatsappUrl = buildWhatsAppQuoteUrl(formData);

  const handleCopyPreview = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="relative bg-[#141312] text-[#F4F0E8] mineral-grain py-28 sm:py-36 lg:py-44"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Editorial Statement Header */}
        <div className="mb-14 sm:mb-20">
          <EditorialReveal reducedMotion={reducedMotion} as="header" className="max-w-5xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#2FA7A0] mb-6 sm:mb-8">
              {siteContent.quote.eyebrow}
            </p>
            <h2 id="quote-heading" className="editorial-statement text-[#F4F0E8]">
              Get a{' '}
              <span className="text-[#2FA7A0]">Fast</span>{' '}
              Material Estimate.
            </h2>
          </EditorialReveal>

          <EditorialReveal
            as="p"
            reducedMotion={reducedMotion}
            delayMs={80}
            className="mt-8 sm:mt-12 editorial-lead text-[#F4F0E8]/78 max-w-[44ch]"
          >
            {siteContent.quote.text}
          </EditorialReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start border-t border-[#2E2B27] pt-12 sm:pt-16">
          {/* Left column: Tipper Truck Progress */}
          <div className="lg:col-span-5 space-y-6">
            <TipperTruckProgress step={step} reducedMotion={reducedMotion} />
            <p className="text-sm text-[#8C8A85] leading-relaxed">
              Your quote request opens directly in WhatsApp with your materials, quantity, and site location formatted for a fast reply from Nawagamuwa.
            </p>
          </div>

          {/* Right column: 3-Step Interactive Form */}
          <div className="lg:col-span-7 rounded-[4px] border border-[#2E2B27] bg-[#1E1C1A] p-6 sm:p-8 lg:p-10">
            {/* Step Indicator Tabs */}
            <ol
              aria-label="Quote builder steps"
              className="grid grid-cols-3 gap-2 sm:gap-3 pb-6 mb-8 border-b border-[#2E2B27]"
            >
              {STEPS.map((s) => {
                const isActive = step === s.num;
                const isCompleted = step > s.num;
                return (
                  <li key={s.num}>
                    <button
                      type="button"
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => {
                        if (s.num < step) {
                          setStep(s.num);
                        } else if (s.num === 2 && step === 1) {
                          setStep(2);
                        } else if (s.num === 3 && validateStep(2)) {
                          setStep(3);
                        }
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-[4px] border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#2FA7A0] bg-[#2FA7A0]/12 text-[#F4F0E8]'
                          : isCompleted
                            ? 'border-[#D9B98A]/45 bg-[#141312] text-[#D9B98A]'
                            : 'border-[#2E2B27] bg-[#141312]/60 text-[#8C8A85]'
                      }`}
                    >
                      <span className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em]">
                        <span className="inline-flex items-center gap-1">
                          {isCompleted ? (
                            <Check className="w-3.5 h-3.5 text-[#2FA7A0]" aria-hidden="true" />
                          ) : (
                            <span>0{s.num}</span>
                          )}
                        </span>
                        <span className="sm:hidden">{s.shortLabel}</span>
                        <span className="hidden sm:inline truncate">{s.label}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <form onSubmit={handleSubmit} noValidate data-whatsapp-href={whatsappUrl}>
              {/* STEP 1: MATERIAL */}
              {step === 1 && (
                <fieldset>
                  <legend className="font-display-tight text-2xl sm:text-3xl font-bold uppercase text-[#F4F0E8] mb-2">
                    1. Select {siteContent.quote.fields.categoryLabel}
                  </legend>
                  <p className="text-sm text-[#8C8A85] mb-6">
                    Choose the material or service category for your estimate.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {siteContent.quote.categories.map((cat) => {
                      const selected = formData.category === cat.value;
                      return (
                        <label
                          key={cat.value}
                          className={`relative flex flex-col justify-between p-4 sm:p-5 rounded-[4px] border cursor-pointer transition-colors ${
                            selected
                              ? 'border-[#2FA7A0] bg-[#2FA7A0]/14 text-[#F4F0E8]'
                              : 'border-[#2E2B27] bg-[#141312] text-[#F4F0E8]/85 hover:border-[#D9B98A]/55'
                          }`}
                        >
                          <input
                            type="radio"
                            name="materialCategory"
                            value={cat.value}
                            checked={selected}
                            onChange={() => updateField('category', cat.value)}
                            className="sr-only"
                          />
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display-tight text-2xl font-bold uppercase">
                              {cat.value}
                            </span>
                            <span
                              className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                                selected
                                  ? 'border-[#2FA7A0] bg-[#2FA7A0] text-[#141312]'
                                  : 'border-[#8C8A85]'
                              }`}
                              aria-hidden="true"
                            >
                              {selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </span>
                          </div>
                          <span className="mt-2 text-xs text-[#8C8A85] leading-relaxed">
                            {cat.hint}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {/* STEP 2: QUANTITY & LOCATION */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display-tight text-2xl sm:text-3xl font-bold uppercase text-[#F4F0E8]">
                      2. Quantity &amp; Delivery Location
                    </h3>
                    <p className="text-sm text-[#8C8A85] mt-1">
                      Selected category:{' '}
                      <span className="text-[#D9B98A] font-medium">{formData.category}</span>
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-quantity"
                      className="block text-sm font-medium text-[#F4F0E8] mb-1"
                    >
                      {siteContent.quote.fields.quantityLabel} <span className="text-[#2FA7A0]">*</span>
                    </label>
                    <p id="quote-quantity-hint" className="text-xs text-[#8C8A85] mb-2">
                      Specify approximate cubes, metric tons, or bags needed.
                    </p>
                    <input
                      ref={quantityRef}
                      id="quote-quantity"
                      name="quantity"
                      type="text"
                      required
                      value={formData.quantity}
                      onChange={(e) => updateField('quantity', e.target.value)}
                      onBlur={() => handleBlur('quantity')}
                      placeholder={siteContent.quote.fields.quantityPlaceholder}
                      aria-invalid={errors.quantity ? 'true' : 'false'}
                      aria-describedby={
                        errors.quantity
                          ? 'quote-quantity-hint quote-quantity-error'
                          : 'quote-quantity-hint'
                      }
                      className={`w-full rounded-[4px] border bg-[#141312] px-4 py-3.5 text-base text-[#F4F0E8] placeholder:text-[#8C8A85]/70 focus:outline-none ${
                        errors.quantity
                          ? 'border-[#F29B7E] focus:border-[#F29B7E]'
                          : 'border-[#2E2B27] focus:border-[#2FA7A0]'
                      }`}
                    />
                    {errors.quantity && (
                      <p
                        id="quote-quantity-error"
                        role="alert"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#F29B7E]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.quantity}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-location"
                      className="block text-sm font-medium text-[#F4F0E8] mb-1"
                    >
                      {siteContent.quote.fields.locationLabel} <span className="text-[#2FA7A0]">*</span>
                    </label>
                    <p id="quote-location-hint" className="text-xs text-[#8C8A85] mb-2">
                      Used to calculate transport distance from Nawagamuwa.
                    </p>
                    <input
                      ref={locationRef}
                      id="quote-location"
                      name="location"
                      type="text"
                      required
                      autoComplete="address-level2"
                      value={formData.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      onBlur={() => handleBlur('location')}
                      placeholder={siteContent.quote.fields.locationPlaceholder}
                      aria-invalid={errors.location ? 'true' : 'false'}
                      aria-describedby={
                        errors.location
                          ? 'quote-location-hint quote-location-error'
                          : 'quote-location-hint'
                      }
                      className={`w-full rounded-[4px] border bg-[#141312] px-4 py-3.5 text-base text-[#F4F0E8] placeholder:text-[#8C8A85]/70 focus:outline-none ${
                        errors.location
                          ? 'border-[#F29B7E] focus:border-[#F29B7E]'
                          : 'border-[#2E2B27] focus:border-[#2FA7A0]'
                      }`}
                    />
                    {errors.location && (
                      <p
                        id="quote-location-error"
                        role="alert"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#F29B7E]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.location}</span>
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 3: CONTACT & MESSAGE PREVIEW */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display-tight text-2xl sm:text-3xl font-bold uppercase text-[#F4F0E8]">
                      3. Contact Details &amp; Message Preview
                    </h3>
                    <p className="text-sm text-[#8C8A85] mt-1">
                      Review your formatted WhatsApp inquiry before sending.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-sm font-medium text-[#F4F0E8] mb-1"
                      >
                        {siteContent.quote.fields.nameLabel} <span className="text-[#2FA7A0]">*</span>
                      </label>
                      <p id="quote-name-hint" className="text-xs text-[#8C8A85] mb-2">
                        Your personal name or contracting company.
                      </p>
                      <input
                        ref={nameRef}
                        id="quote-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        placeholder={siteContent.quote.fields.namePlaceholder}
                        aria-invalid={errors.name ? 'true' : 'false'}
                        aria-describedby={
                          errors.name ? 'quote-name-hint quote-name-error' : 'quote-name-hint'
                        }
                        className={`w-full rounded-[4px] border bg-[#141312] px-4 py-3.5 text-base text-[#F4F0E8] placeholder:text-[#8C8A85]/70 focus:outline-none ${
                          errors.name
                            ? 'border-[#F29B7E] focus:border-[#F29B7E]'
                            : 'border-[#2E2B27] focus:border-[#2FA7A0]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="quote-name-error"
                          role="alert"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#F29B7E]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-sm font-medium text-[#F4F0E8] mb-1"
                      >
                        {siteContent.quote.fields.phoneLabel} <span className="text-[#2FA7A0]">*</span>
                      </label>
                      <p id="quote-phone-hint" className="text-xs text-[#8C8A85] mb-2">
                        Format: 07X XXX XXXX or +94 7X XXX XXXX.
                      </p>
                      <input
                        ref={phoneRef}
                        id="quote-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        onBlur={() => handleBlur('phone')}
                        placeholder={siteContent.quote.fields.phonePlaceholder}
                        aria-invalid={errors.phone ? 'true' : 'false'}
                        aria-describedby={
                          errors.phone ? 'quote-phone-hint quote-phone-error' : 'quote-phone-hint'
                        }
                        className={`w-full rounded-[4px] border bg-[#141312] px-4 py-3.5 text-base text-[#F4F0E8] placeholder:text-[#8C8A85]/70 focus:outline-none ${
                          errors.phone
                            ? 'border-[#F29B7E] focus:border-[#F29B7E]'
                            : 'border-[#2E2B27] focus:border-[#2FA7A0]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="quote-phone-error"
                          role="alert"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#F29B7E]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Live WhatsApp Message Preview */}
                  <div className="rounded-[4px] border border-[#2FA7A0]/35 bg-[#141312] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#2E2B27]">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2FA7A0]">
                        WhatsApp Message Preview
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-[#8C8A85]">
                          To: 076 096 2574
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyPreview}
                          className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#D9B98A] hover:text-[#F4F0E8] cursor-pointer"
                        >
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>{copied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>
                    <pre
                      data-quote-preview
                      className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-[#F4F0E8]/90"
                    >
                      {previewMessage}
                    </pre>
                  </div>
                </div>
              )}

              {/* Step Action Footer */}
              <div className="mt-8 pt-6 border-t border-[#2E2B27] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
                    className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#2E2B27] bg-[#141312] px-5 py-3.5 text-sm font-semibold text-[#F4F0E8] hover:border-[#8C8A85] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span className="text-xs font-mono text-[#8C8A85]">
                    Direct WhatsApp estimate · No sign-up required
                  </span>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    data-quote-next
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#D9B98A] px-6 py-3.5 text-sm font-bold text-[#141312] hover:bg-[#e4c89d] transition-colors cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    data-quote-submit
                    className="inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-[#2FA7A0] px-6 py-4 text-sm sm:text-base font-bold text-[#141312] hover:bg-[#38b8b0] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>{siteContent.quote.submitButton}</span>
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
