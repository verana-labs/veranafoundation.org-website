"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useActionState } from "react";
import { formatEur, type FeeTier } from "@/app/lib/dues";
import { EU_COUNTRIES } from "@/app/lib/eu";
import { countryName } from "@/app/lib/countries";
import CountrySelect from "@/app/components/CountrySelect";
import PayMethodChooser from "@/app/components/PayMethodChooser";
import type { ApplyDraft } from "@/app/lib/apply-draft";
import { applyMember, previewAgreement, type ApplyState } from "./actions";


export default function ApplyForm({
  agreementVersion,
  tiers,
  initialClass = "contributor",
  hasIndividual = false,
  signedIn = false,
  draft = null,
  initialPreview,
}: {
  agreementVersion: string;
  /** Associate dues tiers of the fee schedule in force (lib/fees.ts). */
  tiers: FeeTier[];
  initialClass?: "contributor" | "associate";
  /** The signed-in user already holds an individual membership. */
  hasIndividual?: boolean;
  /** Whether a user is signed in (signing requires one; the form itself doesn't). */
  signedIn?: boolean;
  /** Details typed before the sign-in round trip (apply-draft.ts), to prefill. */
  draft?: ApplyDraft | null;
  /** Agreement HTML already rendered from the draft: reopen the review step. */
  initialPreview?: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const resumed = draft != null;
  const [step, setStep] = useState<1 | 2 | 3>(resumed && initialPreview ? 2 : 1);
  const [cls, setCls] = useState<"contributor" | "associate">(draft?.class ?? initialClass);
  const [type, setType] = useState<"individual" | "organization">(
    draft?.type ?? (hasIndividual ? "organization" : "individual"),
  );
  const [accepted, setAccepted] = useState(false);
  // A logo stashed before the sign-in round trip counts as picked (consent box shows).
  const keptLogo = !!(draft?.logoToken && draft.logoExt);
  const [hasLogo, setHasLogo] = useState(keptLogo);
  const [assocCountry, setAssocCountry] = useState(draft?.country ?? "");
  const [vatNumber, setVatNumber] = useState(draft?.vatNumber ?? "");
  // EU companies (except the seller's own Estonia, where VAT applies
  // regardless) are charged Estonian VAT unless they provide a VAT number.
  const vatWarning =
    cls === "associate" &&
    assocCountry !== "" &&
    assocCountry !== "EE" &&
    EU_COUNTRIES.has(assocCountry) &&
    vatNumber.trim() === "";
  const [preview, setPreview] = useState<string>(initialPreview ?? "");
  const [previewError, setPreviewError] = useState<string>("");
  const [previewing, startPreview] = useTransition();
  const [state, formAction, pending] = useActionState<ApplyState, FormData>(
    applyMember,
    {},
  );
  const redirecting = useRef(false);
  redirecting.current = pending;
  // Next.js keeps the old scroll position when a server action redirects.
  useEffect(
    () => () => {
      if (redirecting.current) window.scrollTo({ top: 0, behavior: "instant" });
    },
    [],
  );
  const reviewRef = useRef<HTMLFieldSetElement>(null);
  const payRef = useRef<HTMLDivElement>(null);
  const acceptRef = useRef<HTMLSpanElement>(null);

  /** Scroll so `el` sits just below the sticky site header. */
  function scrollBelowHeader(el: HTMLElement) {
    const headerH =
      document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0;
    const y = el.getBoundingClientRect().top + window.scrollY - headerH - 12;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    el.focus({ preventScroll: true });
  }

  // An Associate signature returns the invoice + pay link: show the payment step.
  useEffect(() => {
    if (state.success) setStep(3);
  }, [state.success]);

  // On reaching the review or payment step, scroll its title ("Membership
  // Agreement" / "Application signed") to just below the sticky site header.
  useEffect(() => {
    if (step === 2 && reviewRef.current) scrollBelowHeader(reviewRef.current);
    if (step === 3 && payRef.current) scrollBelowHeader(payRef.current);
  }, [step]);

  /** Flash the acceptance text twice (when the disabled Sign button is clicked). */
  function blinkAccept() {
    acceptRef.current?.animate(
      [{ opacity: 1 }, { opacity: 0.15 }, { opacity: 1 }],
      { duration: 220, iterations: 2 },
    );
  }

  /** Required-field check for step 1 (CountrySelect submits a hidden input, so
   * native validation can't see it — we check the values ourselves). */
  /** Individuals sign as themselves — their legal name IS the signature. */
  const selfSigned = cls === "contributor" && type === "individual";

  function step1Error(fd: FormData): { field: string; message: string } | null {
    const has = (k: string) => !!(fd.get(k) as string)?.trim();
    if (!has("legalName")) return { field: "legalName", message: "Enter the legal name." };
    if (!selfSigned && !has("signerName")) return { field: "signerName", message: "Enter the signatory's name." };
    if (cls === "contributor") {
      if (type === "individual" && !has("countryOfResidence"))
        return { field: "countryOfResidence", message: "Select the country of residence." };
      if (type === "organization" && !has("jurisdiction"))
        return { field: "jurisdiction", message: "Select the country." };
    }
    if (cls === "associate") {
      if (!has("country"))
        return { field: "country", message: "Select the country." };
      if (!has("tier")) return { field: "tier", message: "Choose an annual dues tier." };
    }
    return null;
  }

  function toReview() {
    const form = formRef.current;
    if (!form) return;
    const fd = new FormData(form);
    const err = step1Error(fd);
    if (err) {
      setPreviewError(err.message);
      document.getElementById(err.field)?.focus();
      return;
    }
    setPreviewError("");
    const get = (k: string) => (fd.get(k) as string) || undefined;
    startPreview(async () => {
      const res = await previewAgreement({
        class: cls,
        type,
        legalName: get("legalName"),
        entityType: get("entityType"),
        jurisdiction: get("jurisdiction"),
        registeredAddress: get("registeredAddress"),
        countryOfResidence: get("countryOfResidence"),
        country: get("country"),
        signerName: selfSigned ? get("legalName") : get("signerName"),
        signerTitle: get("signerTitle"),
      });
      if (res.error || !res.html) {
        setPreviewError(res.error ?? "Could not render the agreement.");
        return;
      }
      setPreview(res.html);
      setStep(2);
    });
  }

  return (
    <form ref={formRef} action={formAction} className="grid gap-8 max-w-2xl">
      <input type="hidden" name="class" value={cls} />

      {/* ── Step 1: your details ─────────────────────────────────────── */}
      <div className={step === 1 ? "grid gap-8" : "hidden"}>
        <fieldset className="grid gap-2">
          <SectionHeading tag="Membership" title="How will you join?" />
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="flex items-center gap-2">
              <input type="radio" name="classChoice" checked={cls === "contributor"} onChange={() => setCls("contributor")} />
              Contributor, free
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="classChoice" checked={cls === "associate"} onChange={() => setCls("associate")} />
              Associate, with annual dues
            </label>
          </div>
          {cls === "contributor" && (
            <div role="radiogroup" aria-label="Who is joining" className="flex gap-4 text-sm mt-1">
              {(["individual", "organization"] as const).map((t) => {
                const disabled = t === "individual" && hasIndividual;
                return (
                  <label
                    key={t}
                    className={`flex items-center gap-2 ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
                    title={disabled ? "You already have an individual membership." : undefined}
                  >
                    <input
                      type="radio"
                      name="typeChoice"
                      checked={type === t}
                      disabled={disabled}
                      onChange={() => setType(t)}
                    />
                    {t === "individual" ? "An individual" : "An organization"}
                    {disabled && <span className="text-xs text-muted">(already a member)</span>}
                  </label>
                );
              })}
            </div>
          )}
        </fieldset>

        <fieldset className="grid gap-1 border-t border-rule pt-8">
          <SectionHeading tag="Your details" title="Tell us who's joining" />

          {cls === "contributor" ? (
            <>
              <input type="hidden" name="type" value={type} />
              <Field
                label={type === "organization" ? "Organization legal name" : "Full legal name"}
                name="legalName"
                required
                defaultValue={draft?.legalName}
              />
              {type === "organization" ? (
                <>
                  <Field
                    label="Entity type"
                    name="entityType"
                    placeholder="corporation / association / …"
                    defaultValue={draft?.entityType}
                  />
                  <Labeled htmlFor="jurisdiction" label="Country" required>
                    <CountrySelect id="jurisdiction" name="jurisdiction" required defaultValue={draft?.jurisdiction} />
                  </Labeled>
                  <Field
                    label="Registered address"
                    name="registeredAddress"
                    defaultValue={draft?.registeredAddress}
                  />
                  <LogoField
                    hasLogo={hasLogo}
                    onPick={setHasLogo}
                    keptLogo={keptLogo}
                    consentDefault={draft?.logoDisplayConsent ?? false}
                    veranaSitesConsentDefault={draft?.logoVeranaSitesConsent ?? false}
                  />
                </>
              ) : (
                <Labeled htmlFor="countryOfResidence" label="Country of residence" required>
                  <CountrySelect
                    id="countryOfResidence"
                    name="countryOfResidence"
                    required
                    defaultValue={draft?.countryOfResidence}
                  />
                </Labeled>
              )}
            </>
          ) : (
            <>
              <Field
                label="Organization legal name"
                name="legalName"
                required
                defaultValue={draft?.legalName}
              />
              <Labeled htmlFor="country" label="Country" required>
                <CountrySelect
                  id="country"
                  name="country"
                  required
                  defaultValue={draft?.country}
                  onChange={setAssocCountry}
                />
              </Labeled>
              <Field
                label="Registered address"
                name="registeredAddress"
                defaultValue={draft?.registeredAddress}
              />
              <LogoField
                hasLogo={hasLogo}
                onPick={setHasLogo}
                keptLogo={keptLogo}
                consentDefault={draft?.logoDisplayConsent ?? false}
                veranaSitesConsentDefault={draft?.logoVeranaSitesConsent ?? false}
              />
              <div className="form-field">
                <label htmlFor="vatNumber">
                  VAT number (EU, enables reverse charge)
                </label>
                <input
                  id="vatNumber"
                  name="vatNumber"
                  value={vatNumber}
                  onChange={(e) => setVatNumber(e.target.value)}
                />
              </div>
              {vatWarning && (
                <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
                  <strong>{countryName(assocCountry)} is in the EU:</strong>{" "}
                  without a VAT number, Estonian VAT will be added to your
                  dues. Reverse charge (0% VAT) requires entering your VAT
                  number <em>now</em>. It can&rsquo;t be applied after
                  signing. To change it later you would have to cancel this
                  membership and apply again with the VAT number.
                </div>
              )}
              <Labeled htmlFor="tier" label="Annual dues tier" required>
                <select id="tier" name="tier" required defaultValue={draft?.tier ?? ""}>
                  <option value="" disabled>
                    Choose by headcount…
                  </option>
                  {tiers.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}: {formatEur(t.amount)}
                    </option>
                  ))}
                </select>
              </Labeled>
              <p className="text-sm text-muted">
                After signing you&rsquo;ll receive an invoice, payable online or
                by bank transfer.
              </p>
            </>
          )}

          {/* Individuals sign as themselves — asking again would duplicate
              the "Full legal name" field; the server falls back to it. */}
          {!selfSigned && (
            <Field
              label="Signed by (name)"
              name="signerName"
              required
              defaultValue={draft?.signerName}
            />
          )}
          {(cls === "associate" || type === "organization") && (
            <Field label="Title" name="signerTitle" defaultValue={draft?.signerTitle} />
          )}
        </fieldset>

        {previewError && <p role="alert" className="text-sm text-red-600">{previewError}</p>}

        <button type="button" className="btn btn-primary w-fit" onClick={toReview} disabled={previewing}>
          {previewing ? "Preparing…" : "Next: review the agreement"}
        </button>
      </div>

      {/* ── Step 2: review & sign ────────────────────────────────────── */}
      <div className={step === 2 ? "grid gap-6" : "hidden"}>
        {resumed && (
          <div className="rounded-lg border border-rule bg-surface p-4 text-sm">
            <strong className="text-ink">Welcome back.</strong> Your application
            details{keptLogo ? " and logo" : ""} were kept while you signed in.
            Review and sign below, or use Back to change anything.
          </div>
        )}
        <fieldset ref={reviewRef} tabIndex={-1} className="outline-none grid gap-3 scroll-mt-24">
          <SectionHeading
            tag={`Membership Agreement (${agreementVersion})`}
            title="Review your agreement"
          />
          <p className="text-sm text-muted">
            Review the personalised agreement below. A PDF copy will be emailed to
            you and is available any time from your account.
          </p>
          <div
            className="agreement-prose max-h-[28rem] overflow-y-auto rounded border border-rule bg-surface p-5"
            dangerouslySetInnerHTML={{ __html: preview }}
          />
        </fieldset>

        <fieldset className="grid gap-3 border-t border-rule pt-6">
          <SectionHeading tag="Sign" title="Make it official" />
          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              name="socialAnnouncementConsent"
              defaultChecked={draft?.socialAnnouncementConsent ?? false}
              className="mt-1"
            />
            <span>You may announce our membership on the Foundation&rsquo;s social networks.</span>
          </label>
          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              name="accept"
              required
              className="mt-1"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />
            <span ref={acceptRef}>
              I have read and accept the Membership Agreement shown above, and I am
              authorized to enter into it. <Req />
            </span>
          </label>

          {state.error && step === 2 && (
            <p role="alert" className="text-sm text-red-600">{state.error}</p>
          )}

          {!signedIn && (
            <p className="text-sm text-muted">
              Signing needs an account: you&rsquo;ll be asked to sign in with
              Google, GitHub or an email code, and your details are kept.
            </p>
          )}

          <div className="flex items-center gap-3 mt-1">
            <button type="button" className="btn btn-secondary" onClick={() => setStep(1)} disabled={pending}>
              ← Back
            </button>
            <button
              type="submit"
              className={`btn btn-primary ${!accepted ? "opacity-50 cursor-not-allowed" : ""}`}
              disabled={pending}
              aria-disabled={!accepted}
              onClick={(e) => {
                if (!accepted) {
                  e.preventDefault();
                  blinkAccept();
                }
              }}
            >
              {pending
                ? "Submitting…"
                : cls === "associate"
                  ? "Sign & continue to payment"
                  : "Sign & join"}
            </button>
          </div>
        </fieldset>
      </div>

      {/* ── Step 3: payment (Associate) ──────────────────────────────── */}
      {state.success && (
        <div className={step === 3 ? "grid gap-8" : "hidden"}>
          <div ref={payRef} tabIndex={-1} className="outline-none scroll-mt-24">
            <p className="tag mb-3">Application signed</p>
            <h2 className="display text-3xl sm:text-4xl leading-tight">
              One last step: payment
            </h2>
            <div className="accent-line mt-5" />
          </div>

          <p className="text-muted leading-relaxed max-w-prose">
            Thank you. The Membership Agreement for{" "}
            <strong className="text-ink">{state.success.memberName}</strong> is
            signed, and a copy is on its way to your inbox. Your Associate
            membership activates as soon as the annual dues are received.
          </p>

          <div className="card max-w-md">
            <p className="tag mb-4">
              <a
                href={`/account/invoice/${state.success.invoiceId}`}
                className="hover:text-purple"
                title="Download the invoice (PDF)"
              >
                Invoice {state.success.invoiceNumber} ↓
              </a>
            </p>
            <p className="display text-4xl">{state.success.amountDue}</p>
            <p className="text-sm text-muted mt-2">
              {state.success.vatNote ? (
                <>
                  {state.success.vatNote}
                  <br />
                </>
              ) : null}
              Due by {state.success.dueDate}
            </p>
            <PayMethodChooser
              payUrl={state.success.payUrl}
              bankDetails={state.success.bankDetails}
              invoiceNumber={state.success.invoiceNumber}
            />
          </div>

          <p className="text-sm text-muted">
            <a href="/account" className="text-purple hover:underline">
              Or pay later from your account →
            </a>
          </p>
        </div>
      )}
    </form>
  );
}

/** Contact-form-style section header (tag + display title), legal in a <legend>. */
function SectionHeading({ tag, title }: { tag: string; title: string }) {
  return (
    <legend className="grid gap-3 mb-5">
      <span className="tag">{tag}</span>
      <span className="display text-2xl text-ink">{title}</span>
    </legend>
  );
}

/**
 * Optional org-logo upload with live preview + display-consent checkbox. With
 * `keptLogo`, the stash from before the sign-in round trip is previewed from
 * /apply/draft-logo until a new file is picked (apply-draft-logo.ts).
 */
function LogoField({
  hasLogo,
  onPick,
  keptLogo = false,
  consentDefault = false,
  veranaSitesConsentDefault = false,
}: {
  hasLogo: boolean;
  onPick: (has: boolean) => void;
  keptLogo?: boolean;
  consentDefault?: boolean;
  veranaSitesConsentDefault?: boolean;
}) {
  const [preview, setPreview] = useState<string | null>(
    keptLogo ? "/apply/draft-logo" : null,
  );

  // Object URLs hold the file in memory — release the old one on replace/unmount.
  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return (
    <>
      <div className="form-field">
        <label htmlFor="logo">
          Organization logo <span className="opt">(optional)</span>
        </label>
        <input
          id="logo"
          type="file"
          name="logo"
          accept=".svg,.png,.webp,.jpg,.jpeg,image/svg+xml,image/png,image/webp,image/jpeg"
          onChange={(e) => {
            const file = e.target.files?.[0] ?? null;
            // Clearing the picker falls back to the kept logo, if any.
            onPick(!!file || keptLogo);
            setPreview(file ? URL.createObjectURL(file) : keptLogo ? "/apply/draft-logo" : null);
          }}
        />
        <p className="hint">
          SVG, PNG, WebP or JPG, 1 MB at most.
          {keptLogo && " Your earlier pick is kept; choose a file only to replace it."}
        </p>
      </div>
      {preview && (
        <div className="flex items-center gap-3">
          {/* Blob URL preview of the user's own pick — next/image can't help here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt="Logo preview"
            className="h-16 w-16 object-contain rounded border border-rule bg-surface p-1"
          />
          <p className="text-xs text-muted">
            Preview. It is shown at small sizes, so check it stays legible.
          </p>
        </div>
      )}
      {hasLogo && (
        <div className="grid gap-2 mb-2">
          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              name="logoDisplayConsent"
              defaultChecked={consentDefault}
              className="mt-1"
            />
            <span>We may display this logo on veranafoundation.org.</span>
          </label>
          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              name="logoVeranaSitesConsent"
              defaultChecked={veranaSitesConsentDefault}
              className="mt-1"
            />
            <span>We may display this logo on other Verana websites, such as verana.io and veranacouncil.org.</span>
          </label>
        </div>
      )}
    </>
  );
}

/** Required-field asterisk. */
function Req() {
  return (
    <span className="text-purple" aria-hidden="true">
      *
    </span>
  );
}

/** Label wrapper for non-`<input>` controls (selects, CountrySelect). */
function Labeled({
  htmlFor,
  label,
  required,
  children,
}: {
  htmlFor: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="form-field">
      <label htmlFor={htmlFor}>
        {label} {required && <Req />}
      </label>
      {children}
    </div>
  );
}

function Field({
  label,
  name,
  required,
  placeholder,
  defaultValue,
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <div className="form-field">
      <label htmlFor={name}>
        {label} {required && <Req />}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
      />
    </div>
  );
}
