export type SignInMethod = 'email' | 'google' | 'phone'

/** Who is signed in. In Phase B this comes from the server session, never from the client alone. */
export interface SignedInUser {
  readonly id: string
  readonly displayName: string
  readonly signInMethod: SignInMethod
  /** True when this account was just created, so onboarding (avatar) comes next. */
  readonly isNewAccount: boolean
}

export type AuthMode = 'signup' | 'login'

export type AuthResult =
  | { readonly isSuccess: true; readonly user: SignedInUser }
  | { readonly isSuccess: false; readonly message: string }

export type SendCodeResult =
  | { readonly isSuccess: true; readonly maskedPhoneNumber: string }
  | { readonly isSuccess: false; readonly message: string }
