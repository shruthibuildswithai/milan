import { DEMO_OTP_CODE, DEMO_WRONG_PASSWORD } from '../../auth/mockAuthService'

/** Visible only in this front-end prototype so every state can be tried without a backend. */
export function PrototypeTips() {
  return (
    <details className="rounded-xl bg-marigold-100 px-4 py-3 text-sm text-ink-900">
      <summary className="min-h-6 cursor-pointer font-semibold">Prototype tips</summary>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>Any email and password works. Sign up with an email containing "taken" to see the "already has an account" error.</li>
        <li>Log in with the password "{DEMO_WRONG_PASSWORD}" to see the wrong-password error.</li>
        <li>Phone code is {DEMO_OTP_CODE}. The number 99999 99999 shows the "couldn't send" error.</li>
      </ul>
    </details>
  )
}
