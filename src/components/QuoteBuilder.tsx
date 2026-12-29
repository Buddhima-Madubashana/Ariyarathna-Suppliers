import React, { useState, useEffect, useRef } from 'react';
import { AlertCircle, Check, Copy, MessageCircle, Phone } from 'lucide-react';
import {
  siteContent,
  buildWhatsAppQuoteMessage,
  buildWhatsAppQuoteUrl,
  type QuoteCategory,
  type QuoteFormData,
} from '../data/siteContent';

interface QuoteBuilderProps {
  selectedCategory: QuoteCategory;
  onCategoryChange: (category: QuoteCategory) => void;
}

const PHONE_PATTERN = '[+\\d\\s\\-()]{9,20}';

export const QuoteBuilder: React.FC<QuoteBuilderProps> = ({
  selectedCategory,
  onCategoryChange,
}) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    category: selectedCategory,
    quantity: '',
    location: '',
    name: '',
    phone: '',
  });
  const [copied, setCopied] = useState(false);
  const [copyStatus, setCopyStatus] = useState<string>('');
  const formRef = useRef<HTMLFormElement | null>(null);
  const announcerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, category: selectedCategory }));
  }, [selectedCategory]);

  // Synchronize aria-invalid and aria-describedby with :user-invalid (with fallback)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('selector(:user-invalid)');

    const dirtyState = new WeakMap<
      HTMLInputElement,
      { interacted: boolean; blurred: boolean }
    >();
    const flagged = new WeakSet<HTMLInputElement>();
    const announced = new WeakSet<HTMLInputElement>();
    let announceTimer: number | undefined;
    let announcedField: HTMLInputElement | null = null;

    const linkError = (el: HTMLInputElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el: HTMLInputElement) => {
      const errorId = el.dataset.error;
      const announcer = announcerRef.current;
      if (!errorId || !announcer) return;
      const errEl = document.getElementById(errorId);
      if (!errEl) return;
      const labelText = el.labels?.[0]?.textContent?.replace('*', '').trim() ?? '';
      const errorText = errEl.textContent?.trim() ?? '';
      window.clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = window.setTimeout(() => {
        announcer.textContent = labelText ? `${labelText}: ${errorText}` : errorText;
      }, 450);
    };

    const isElementUserInvalid = (el: HTMLInputElement): boolean => {
      if (supportsUserInvalid) return el.matches(':user-invalid');
      return el.classList.contains('user-invalid-fallback');
    };

    const syncAria = (el: HTMLInputElement, announce = false) => {
      const invalid = isElementUserInvalid(el);
      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el && announcerRef.current) {
          window.clearTimeout(announceTimer);
          announcerRef.current.textContent = '';
        }
      }
    };

    const updateFallbackClass = (el: HTMLInputElement) => {
      if (supportsUserInvalid) return;
      const valid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !valid);
      el.classList.toggle('user-valid-fallback', valid);
    };

    const inputs = Array.from(form.querySelectorAll<HTMLInputElement>('input.quote-input'));
    inputs.forEach((input) => input.setAttribute('aria-invalid', 'false'));

    const onBlur = (e: Event) => {
      const el = e.target as HTMLInputElement;
      if (!el.matches?.('input.quote-input')) return;
      if (!supportsUserInvalid) {
        const st = dirtyState.get(el) ?? { interacted: false, blurred: false };
        st.blurred = true;
        dirtyState.set(el, st);
        if (st.interacted) updateFallbackClass(el);
      }
      syncAria(el, true);
    };

    const onInput = (e: Event) => {
      const el = e.target as HTMLInputElement;
      if (!el.matches?.('input.quote-input')) return;
      if (!supportsUserInvalid) {
        const st = dirtyState.get(el) ?? { interacted: false, blurred: false };
        st.interacted = true;
        dirtyState.set(el, st);
        if (st.blurred) updateFallbackClass(el);
      }
      syncAria(el, false);
    };

    const onInvalid = (e: Event) => {
      const el = e.target as HTMLInputElement;
      if (!el.matches?.('input.quote-input')) return;
      if (!supportsUserInvalid) {
        dirtyState.set(el, { interacted: true, blurred: true });
        updateFallbackClass(el);
      }
      announced.add(el);
      syncAria(el, false);
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      window.clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, []);

  const updateField = <K extends keyof QuoteFormData>(key: K, value: QuoteFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (key === 'category') {
      onCategoryChange(value as QuoteCategory);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLInputElement>('input.quote-input:invalid');
      firstInvalid?.focus();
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
      setCopyStatus('Message copied to clipboard.');
      window.setTimeout(() => {
        setCopied(false);
        setCopyStatus('');
      }, 2200);
    } catch {
      setCopyStatus('Copy unavailable. Select and copy the message text manually.');
    }
  };

  return (
    <section
      id="order"
      aria-labelledby="order-heading"
      className="bg-[#0B0F17] text-[#F4F6FA] py-20 sm:py-24 lg:py-28 border-t border-[#1F2937]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <header className="lg:col-span-6">
            <p className="section-eyebrow text-[#60A5FA] mb-3">
              {siteContent.order.eyebrow}
            </p>
            <h2 id="order-heading" className="section-heading text-white">
              {siteContent.order.heading}
            </h2>
          </header>

          <p className="lg:col-span-6 section-lead text-[#D1D5DB] max-w-[58ch]">
            {siteContent.order.text}
          </p>
        </div>

        {/* Simple 3-Step Order Flow Strip */}
        <ol
          aria-label="How ordering works"
          className="mb-10 grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-y border-[#1F2937]"
        >
          {siteContent.order.steps.map((step) => (
            <li key={step.num} className="flex items-start gap-4">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#1D4ED8] text-white text-sm font-bold shrink-0 tabular-nums">
                {step.num}
              </span>
              <div>
                <p className="text-base font-bold text-white">{step.title}</p>
                <p className="mt-1 text-sm text-[#9CA3AF] leading-relaxed">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Single-View Order Form */}
          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              data-whatsapp-href={whatsappUrl}
              className="space-y-6 rounded-[10px] border border-[#1F2937] bg-[#121826] p-6 sm:p-8"
            >
              <fieldset>
                <legend className="text-sm font-semibold text-white mb-3">
                  {siteContent.order.fields.categoryLabel}
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {siteContent.order.categories.map((cat) => {
                    const selected = formData.category === cat.value;
                    return (
                      <label
                        key={cat.value}
                        className={`flex items-start gap-3 p-3.5 rounded-[6px] border cursor-pointer transition-colors ${
                          selected
                            ? 'border-[#60A5FA] bg-[#1D4ED8]/20 text-white'
                            : 'border-[#2A3444] bg-[#0B0F17] text-[#D1D5DB] hover:border-[#60A5FA]/60'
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
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            selected
                              ? 'border-[#60A5FA] bg-[#1D4ED8] text-white'
                              : 'border-[#6B7280]'
                          }`}
                          aria-hidden="true"
                        >
                          {selected && <Check className="check-pop w-3 h-3 stroke-[3]" />}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold">{cat.value}</span>
                          <span className="block text-xs text-[#9CA3AF] mt-0.5 leading-snug">
                            {cat.hint}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-quantity"
                    className="block text-sm font-semibold text-white mb-1"
                  >
                    {siteContent.order.fields.quantityLabel} <span className="text-[#60A5FA]">*</span>
                  </label>
                  <p id="quote-quantity-hint" className="text-xs text-[#9CA3AF] mb-2">
                    Cubes, metric tons, bags, or project scope.
                  </p>
                  <input
                    id="quote-quantity"
                    name="quantity"
                    type="text"
                    required
                    value={formData.quantity}
                    onChange={(e) => updateField('quantity', e.target.value)}
                    placeholder={siteContent.order.fields.quantityPlaceholder}
                    aria-describedby="quote-quantity-hint"
                    data-error="quote-quantity-error"
                    className="quote-input"
                  />
                  <div id="quote-quantity-error" className="field-error">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Enter an estimated quantity or scope for your inquiry.</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-location"
                    className="block text-sm font-semibold text-white mb-1"
                  >
                    {siteContent.order.fields.locationLabel} <span className="text-[#60A5FA]">*</span>
                  </label>
                  <p id="quote-location-hint" className="text-xs text-[#9CA3AF] mb-2">
                    Used to quote delivery from Nawagamuwa.
                  </p>
                  <input
                    id="quote-location"
                    name="location"
                    type="text"
                    required
                    autoComplete="address-level2"
                    value={formData.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    placeholder={siteContent.order.fields.locationPlaceholder}
                    aria-describedby="quote-location-hint"
                    data-error="quote-location-error"
                    className="quote-input"
                  />
                  <div id="quote-location-error" className="field-error">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Enter your delivery town or project site location.</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-sm font-semibold text-white mb-1"
                  >
                    {siteContent.order.fields.nameLabel} <span className="text-[#60A5FA]">*</span>
                  </label>
                  <p id="quote-name-hint" className="text-xs text-[#9CA3AF] mb-2">
                    Your name or company / organization.
                  </p>
                  <input
                    id="quote-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder={siteContent.order.fields.namePlaceholder}
                    aria-describedby="quote-name-hint"
                    data-error="quote-name-error"
                    className="quote-input"
                  />
                  <div id="quote-name-error" className="field-error">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Enter your name or company name.</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-sm font-semibold text-white mb-1"
                  >
                    {siteContent.order.fields.phoneLabel} <span className="text-[#60A5FA]">*</span>
                  </label>
                  <p id="quote-phone-hint" className="text-xs text-[#9CA3AF] mb-2">
                    Format: 07X XXX XXXX or +94 7X XXX XXXX.
                  </p>
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    required
                    pattern={PHONE_PATTERN}
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder={siteContent.order.fields.phonePlaceholder}
                    aria-describedby="quote-phone-hint"
                    data-error="quote-phone-error"
                    className="quote-input"
                  />
                  <div id="quote-phone-error" className="field-error">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Enter a valid phone or WhatsApp number (at least 9 digits).</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="submit"
                  data-quote-submit
                  className="btn-tactile inline-flex items-center justify-center gap-2.5 rounded-[6px] bg-[#1D4ED8] px-6 py-3.5 text-sm sm:text-base font-bold text-white hover:bg-[#1E40AF] cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{siteContent.order.submitButton}</span>
                </button>

                <a
                  href={siteContent.contact.phones[0].telHref}
                  className="btn-tactile inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#2A3444] px-5 py-3.5 text-sm font-semibold text-[#D4B483] hover:border-[#D4B483] hover:text-white tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {siteContent.contact.phones[0].display}</span>
                </a>
              </div>
            </form>
          </div>

          {/* Right: Live WhatsApp Preview + Instant Direct Lines */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[10px] border border-[#1F2937] bg-[#121826] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-[#1F2937]">
                <h3 className="text-sm font-semibold text-[#D4B483]">
                  Live Order Message Preview
                </h3>
                <button
                  type="button"
                  onClick={handleCopyPreview}
                  className="btn-tactile inline-flex items-center gap-1.5 rounded-[4px] border border-[#2A3444] px-2.5 py-1 text-xs font-medium text-[#F4F6FA] hover:border-[#60A5FA] cursor-pointer"
                >
                  {copied ? (
                    <Check className="check-pop w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre
                data-quote-preview
                className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#E5E7EB]"
              >
                {previewMessage}
              </pre>
              {copyStatus && (
                <p role="status" className="mt-3 text-xs text-[#60A5FA]">
                  {copyStatus}
                </p>
              )}
            </div>

            <div className="rounded-[10px] border border-[#1F2937] bg-[#121826] p-5 sm:p-6 space-y-3">
              <h3 className="text-sm font-semibold text-white">
                Need urgent dispatch or tender paperwork?
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Speak directly with our Nawagamuwa yard team, open daily 7:30 AM – 5:00 PM.
              </p>
              <div className="pt-1 flex flex-col gap-2 text-sm tabular-nums">
                {siteContent.contact.phones.slice(0, 2).map((phone) => (
                  <a
                    key={phone.e164}
                    href={phone.telHref}
                    className="inline-flex items-center justify-between gap-2 text-[#E5E7EB] hover:text-[#60A5FA] transition-colors py-1 border-b border-[#1F2937] last:border-b-0"
                  >
                    <span className="font-semibold">{phone.display}</span>
                    <span className="text-xs text-[#9CA3AF]">{phone.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />
    </section>
  );
};
