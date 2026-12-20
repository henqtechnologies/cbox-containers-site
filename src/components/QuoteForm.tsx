import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';

interface QuoteFormProps {
  initialContainerType?: string;
  headingId: string;
  autoFocusFirstField?: boolean;
  compact?: boolean;
}

interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  model: string;
  cep: string;
  message: string;
  consent: boolean;
}

const INITIAL_FORM_DATA: QuoteFormData = {
  name: '',
  email: '',
  phone: '',
  model: '',
  cep: '',
  message: '',
  consent: false,
};

const FORM_MODEL_OPTIONS: string[] = [
  ...PRODUCTS.flatMap((product) =>
    product.id === 'container-dry'
      ? ["Container Dry 20'", "Container Dry 40'"]
      : [product.name]
  ),
  'Outro / Projeto Sob Medida',
];

const spokenText = (node: HTMLElement): string => {
  const copy = node.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
    n.replaceWith(`${n.getAttribute('aria-label')}: `);
  });
  return (copy.textContent || '').replace(/\s+/g, ' ').trim();
};

const linkError = (el: HTMLElement, shown: boolean) => {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
  else el.removeAttribute('aria-describedby');
};

export const QuoteForm: React.FC<QuoteFormProps> = ({
  initialContainerType,
  headingId,
  autoFocusFirstField = false,
  compact = false,
}) => {
  const baseId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const [formData, setFormData] = useState<QuoteFormData>({
    ...INITIAL_FORM_DATA,
    model: initialContainerType || '',
  });
  const [submittedData, setSubmittedData] = useState<QuoteFormData | null>(null);

  useEffect(() => {
    if (initialContainerType) {
      setFormData((prev) => ({ ...prev, model: initialContainerType }));
    }
  }, [initialContainerType]);

  // Keep ARIA states (aria-invalid, aria-describedby) and polite error announcements
  // synchronized with native :user-invalid, plus a WeakMap fallback when unsupported.
  useEffect(() => {
    const form = formRef.current;
    const announcer = announcerRef.current;
    if (!form || !announcer || submittedData) return;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap<
      Element,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: number | undefined;
    let announcedField: Element | undefined;

    const announceError = (
      el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    ) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const labelEl = el.labels?.[0];
      const label = labelEl ? `${spokenText(labelEl)}: ` : '';
      window.clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = window.setTimeout(() => {
        announcer.textContent = label + spokenText(errorEl);
      }, 500);
    };

    const syncField = (el: EventTarget | null, announce = false) => {
      if (
        !(
          el instanceof HTMLInputElement ||
          el instanceof HTMLSelectElement ||
          el instanceof HTMLTextAreaElement
        )
      ) {
        return;
      }

      let isInvalid = false;
      if (supportsUserInvalid) {
        isInvalid = el.matches(':user-invalid');
      } else {
        const state = dirtyState.get(el);
        if (state?.hasInteracted && state?.hasBlurred) {
          const valid = el.validity.valid;
          el.classList.toggle('user-invalid-fallback', !valid);
          el.classList.toggle('user-valid-fallback', valid);
          isInvalid = !valid;
        }
      }

      if (isInvalid) {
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
        if (announcedField === el) {
          window.clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => syncField(el));

    const handleBlur = (e: FocusEvent) => {
      const target = e.target;
      if (
        !supportsUserInvalid &&
        (target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement)
      ) {
        const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(target, state);
      }
      syncField(target, true);
    };

    const handleInput = (e: Event) => {
      const target = e.target;
      if (
        !supportsUserInvalid &&
        (target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement)
      ) {
        const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(target, state);
      }
      if (target instanceof HTMLElement && target.hasAttribute('aria-invalid')) {
        syncField(target);
      }
    };

    const handleChange = (e: Event) => {
      const target = e.target;
      if (
        !supportsUserInvalid &&
        (target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement)
      ) {
        dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
      }
      syncField(target, true);
    };

    const handleInvalid = (e: Event) => {
      const target = e.target;
      if (target instanceof Element) {
        announced.add(target);
        if (!supportsUserInvalid) {
          dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
        }
      }
      syncField(target);
    };

    const handleReset = () => {
      window.setTimeout(() => {
        Array.from(form.elements).forEach((el) => {
          dirtyState.delete(el);
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          syncField(el);
        });
      });
    };

    form.addEventListener('blur', handleBlur, true);
    form.addEventListener('input', handleInput);
    form.addEventListener('change', handleChange, true);
    form.addEventListener('invalid', handleInvalid, true);
    form.addEventListener('reset', handleReset, true);

    return () => {
      window.clearTimeout(announceTimer);
      form.removeEventListener('blur', handleBlur, true);
      form.removeEventListener('input', handleInput);
      form.removeEventListener('change', handleChange, true);
      form.removeEventListener('invalid', handleInvalid, true);
      form.removeEventListener('reset', handleReset, true);
    };
  }, [submittedData]);

  useEffect(() => {
    if (submittedData) {
      successHeadingRef.current?.focus();
    }
  }, [submittedData]);

  const handleFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const target = e.target;
    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setFormData((prev) => ({ ...prev, [target.name]: target.checked }));
      return;
    }
    setFormData((prev) => ({ ...prev, [target.name]: target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) return;

    setSubmittedData({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      model: formData.model,
      cep: formData.cep.trim(),
      message: formData.message.trim(),
      consent: formData.consent,
    });
    document.dispatchEvent(new CustomEvent('cbox:quote-submitted'));
  };

  const handleResetForm = () => {
    setSubmittedData(null);
    setFormData({
      ...INITIAL_FORM_DATA,
      model: initialContainerType || '',
    });
  };

  const buildWhatsappMessage = (data: QuoteFormData) => {
    const lines = [
      'Olá! Gostaria de solicitar um orçamento de container:',
      `Nome: ${data.name}`,
      `E-mail: ${data.email}`,
      `Telefone: ${data.phone}`,
      `Modelo: ${data.model}`,
      `CEP: ${data.cep}`,
    ];
    if (data.message) {
      lines.push(`Mensagem: ${data.message}`);
    }
    return `https://wa.me/5527993111694?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const buildMailtoLink = (data: QuoteFormData) => {
    const subject = `Orçamento CBOX Containers - ${data.model}`;
    const body = [
      `Nome: ${data.name}`,
      `E-mail: ${data.email}`,
      `Telefone: ${data.phone}`,
      `Modelo: ${data.model}`,
      `CEP: ${data.cep}`,
      data.message ? `Mensagem: ${data.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:comercial@cboxcontainers.com.br?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const nameId = `${baseId}-name`;
  const nameErrorId = `${baseId}-name-error`;
  const emailId = `${baseId}-email`;
  const emailHintId = `${baseId}-email-hint`;
  const emailErrorId = `${baseId}-email-error`;
  const phoneId = `${baseId}-phone`;
  const phoneHintId = `${baseId}-phone-hint`;
  const phoneErrorId = `${baseId}-phone-error`;
  const modelId = `${baseId}-model`;
  const modelErrorId = `${baseId}-model-error`;
  const cepId = `${baseId}-cep`;
  const cepHintId = `${baseId}-cep-hint`;
  const cepErrorId = `${baseId}-cep-error`;
  const messageId = `${baseId}-message`;
  const consentId = `${baseId}-consent`;
  const consentErrorId = `${baseId}-consent-error`;

  const hasCustomInitialModel =
    typeof initialContainerType === 'string' &&
    initialContainerType.length > 0 &&
    !FORM_MODEL_OPTIONS.includes(initialContainerType);

  if (submittedData) {
    return (
      <div role="status" aria-live="polite" className="flex flex-col justify-between h-full space-y-6">
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
              Dados Prontos para Envio
            </span>
            <h3
              ref={successHeadingRef}
              tabIndex={-1}
              className="font-heading text-2xl font-extrabold text-[#141b21] focus:outline-none"
            >
              Solicitação preparada com sucesso!
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Obrigado, <strong className="text-slate-900">{submittedData.name}</strong>. Escolha abaixo como deseja enviar os dados do seu orçamento para nossa equipe comercial:
            </p>
          </div>

          <dl className="bg-slate-50 border border-slate-200 rounded-md p-4 text-sm space-y-2">
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-semibold text-slate-900">Modelo:</dt>
              <dd className="text-slate-700">{submittedData.model}</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-semibold text-slate-900">E-mail:</dt>
              <dd className="text-slate-700">{submittedData.email}</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-semibold text-slate-900">Telefone:</dt>
              <dd className="text-slate-700">{submittedData.phone}</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-semibold text-slate-900">CEP:</dt>
              <dd className="text-slate-700">{submittedData.cep}</dd>
            </div>
            {submittedData.message && (
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-slate-900">Mensagem:</dt>
                <dd className="text-slate-700">{submittedData.message}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="space-y-3 pt-2">
          <a
            href={buildWhatsappMessage(submittedData)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-12 inline-flex items-center justify-center gap-2.5 py-3.5 px-6 text-sm font-bold uppercase tracking-wider text-white bg-[#e12411] hover:bg-[#c01d0c] rounded-md transition-all shadow-md"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>Enviar pelo WhatsApp</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={buildMailtoLink(submittedData)}
              className="flex-1 min-h-12 inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider text-[#141b21] bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Enviar por E-mail</span>
            </a>

            <button
              type="button"
              onClick={handleResetForm}
              className="flex-1 min-h-12 inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-[#141b21] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Nova Solicitação</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className={`text-xs text-slate-600 ${compact ? 'mb-4' : 'mb-5'}`}>
        Campos marcados com <span className="text-[#e12411] font-bold" aria-hidden="true">*</span>
        <span className="visually-hidden">asterisco</span> são obrigatórios.
      </p>

      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <form
        ref={formRef}
        method="POST"
        aria-labelledby={headingId}
        onSubmit={handleSubmit}
        className={compact ? 'space-y-4' : 'space-y-5'}
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor={nameId} className="text-sm font-semibold text-[#141b21]">
            Nome<span className="text-[#e12411]" aria-hidden="true">*</span>
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            pattern=".*\S.*"
            autoFocus={autoFocusFirstField}
            autoComplete="name"
            enterKeyHint="next"
            value={formData.name}
            onChange={handleFieldChange}
            data-error={nameErrorId}
            placeholder="Informe seu nome"
            className="form-control w-full rounded-md border border-[#767676] bg-white px-3.5 py-2.5 text-[#141b21] placeholder:text-slate-500 transition-colors"
          />
          <div id={nameErrorId} className="error-msg items-start gap-1.5 text-sm text-[#b91c1c] mt-0.5">
            <span role="img" aria-label="Erro" className="shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>Informe seu nome (mínimo de 2 caracteres).</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={emailId} className="text-sm font-semibold text-[#141b21]">
            E-mail <span className="text-[#e12411]" aria-hidden="true"></span>
          </label>

          <input
            id={emailId}
            name="email"
            type="email"
            required
            maxLength={120}
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-describedby={emailHintId}
            value={formData.email}
            onChange={handleFieldChange}
            data-error={emailErrorId}
            placeholder="seu@email.com"
            className="form-control w-full rounded-md border border-[#767676] bg-white px-3.5 py-2.5 text-[#141b21] placeholder:text-slate-500 transition-colors"
          />
          <div id={emailErrorId} className="error-msg items-start gap-1.5 text-sm text-[#b91c1c] mt-0.5">
            <span role="img" aria-label="Erro" className="shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>Informe um endereço de e-mail válido no formato voce@empresa.com.br.</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={phoneId} className="text-sm font-semibold text-[#141b21]">
            Telefone / WhatsApp <span className="text-[#e12411]" aria-hidden="true">*</span>
          </label>
          <span id={phoneHintId} className="text-xs text-slate-600">
            Com DDD. Ex: (27) 99999-9999
          </span>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            required
            minLength={8}
            maxLength={25}
            pattern="([^\d]*\d){8,}.*"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            aria-describedby={phoneHintId}
            value={formData.phone}
            onChange={handleFieldChange}
            data-error={phoneErrorId}
            placeholder="(27) 99999-9999"
            className="form-control w-full rounded-md border border-[#767676] bg-white px-3.5 py-2.5 text-[#141b21] placeholder:text-slate-500 transition-colors"
          />
          <div id={phoneErrorId} className="error-msg items-start gap-1.5 text-sm text-[#b91c1c] mt-0.5">
            <span role="img" aria-label="Erro" className="shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>Informe um telefone ou WhatsApp válido com DDD (mínimo 8 dígitos).</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={modelId} className="text-sm font-semibold text-[#141b21]">
            Modelo de container <span className="text-[#e12411]" aria-hidden="true">*</span>
          </label>
          <select
            id={modelId}
            name="model"
            required
            value={formData.model}
            onChange={handleFieldChange}
            data-error={modelErrorId}
            className="form-control w-full rounded-md border border-[#767676] bg-white px-3.5 py-2.5 text-[#141b21] transition-colors"
          >
            <option value="" disabled>
              Selecione um modelo...
            </option>
            {hasCustomInitialModel && initialContainerType && (
              <option value={initialContainerType}>{initialContainerType}</option>
            )}
            {FORM_MODEL_OPTIONS.map((modelOption) => (
              <option key={modelOption} value={modelOption}>
                {modelOption}
              </option>
            ))}
          </select>
          <div id={modelErrorId} className="error-msg items-start gap-1.5 text-sm text-[#b91c1c] mt-0.5">
            <span role="img" aria-label="Erro" className="shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>Selecione um modelo de container da lista.</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={cepId} className="text-sm font-semibold text-[#141b21]">
            CEP de entrega <span className="text-[#e12411]" aria-hidden="true">*</span>
          </label>
          <span id={cepHintId} className="text-xs text-slate-600">
            Formato: 00000-000
          </span>
          <input
            id={cepId}
            name="cep"
            type="text"
            required
            maxLength={10}
            pattern="\s*\d{2}\.?\d{3}-?\d{3}\s*"
            inputMode="numeric"
            autoComplete="postal-code"
            enterKeyHint="next"
            aria-describedby={cepHintId}
            value={formData.cep}
            onChange={handleFieldChange}
            data-error={cepErrorId}
            placeholder="29000-000"
            className="form-control w-full rounded-md border border-[#767676] bg-white px-3.5 py-2.5 text-[#141b21] placeholder:text-slate-500 transition-colors"
          />
          <div id={cepErrorId} className="error-msg items-start gap-1.5 text-sm text-[#b91c1c] mt-0.5">
            <span role="img" aria-label="Erro" className="shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>Informe um CEP válido com 8 dígitos (ex: 29000-000).</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={messageId} className="text-sm font-semibold text-[#141b21]">
            Mensagem <span className="text-xs font-normal text-slate-600">(opcional)</span>
          </label>
          <textarea
            id={messageId}
            name="message"
            rows={compact ? 2 : 3}
            maxLength={500}
            enterKeyHint="done"
            value={formData.message}
            onChange={handleFieldChange}
            placeholder="Tire suas dúvidas aqui..."
            className="form-control w-full rounded-md border border-[#767676] bg-white px-3.5 py-2.5 text-[#141b21] placeholder:text-slate-500 transition-colors resize-y"
          />
        </div>

        <div className="consent-field flex flex-col gap-1.5">
          <div className="flex items-start gap-3">
            <input
              id={consentId}
              name="consent"
              type="checkbox"
              required
              checked={formData.consent}
              onChange={handleFieldChange}
              data-error={consentErrorId}
              className="form-checkbox mt-0.5 h-5 w-5 shrink-0 rounded border border-[#767676] accent-[#e12411] cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#141b21]"
            />
            <label htmlFor={consentId} className="text-xs sm:text-sm text-slate-700 leading-relaxed cursor-pointer py-0.5">
              Concordo com o compartilhamento e tratamento dos meus dados pessoais para atendimento desta solicitação de orçamento, conforme o{' '}
              <a
                href="/aviso-de-privacidade.html"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#c01d0c] hover:text-[#e12411] underline underline-offset-2"
              >
                Aviso de Privacidade
              </a>
              . <span className="text-[#e12411]" aria-hidden="true">*</span>
            </label>
          </div>
          <div id={consentErrorId} className="error-msg items-start gap-1.5 text-sm text-[#b91c1c] mt-0.5">
            <span role="img" aria-label="Erro" className="shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>Você precisa concordar com o compartilhamento dos dados para enviar a solicitação.</span>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="w-full min-h-12 inline-flex items-center justify-center gap-3 py-4 px-8 text-base font-bold uppercase tracking-wider text-white bg-[#e12411] hover:bg-[#c01d0c] rounded-md transition-all shadow-lg hover:shadow-[#e12411]/30 active:scale-[0.99] cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#141b21]"
          >
            <span>Solicitar Orçamento</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
};

