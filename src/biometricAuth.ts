export interface BiometricUser {
  dni: string;
  name: string;
}

export interface StoredBiometricCredential {
  credentialId: string;
  dni: string;
  name: string;
  createdAt: string;
}

export interface BiometricSupport {
  isSecureContext: boolean;
  webAuthnSupported: boolean;
  platformAvailable: boolean;
}

export type BiometricAuthResult =
  | {
      status: "authenticated";
      method: "webauthn" | "webauthn_enrolled";
      credential: StoredBiometricCredential;
    }
  | {
      status: "cancelled";
    }
  | {
      status: "fallback_required";
      reason: "insecure_context" | "unsupported" | "error";
      message?: string;
    };

const CREDENTIAL_STORAGE_KEY = "hst-biometric-cred";

function bufferToBase64Url(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBuffer(base64Url: string): ArrayBuffer {
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function createChallenge(): ArrayBuffer {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return bytes.buffer;
}

export function getStoredBiometricCredential(): StoredBiometricCredential | null {
  try {
    const raw = localStorage.getItem(CREDENTIAL_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredBiometricCredential;
    if (!parsed?.credentialId || !parsed?.dni) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearStoredBiometricCredential(): void {
  localStorage.removeItem(CREDENTIAL_STORAGE_KEY);
}

/**
 * Checks whether the current browser context can invoke a real device
 * platform authenticator (e.g., phone fingerprint sensor or Face ID).
 */
export async function getBiometricSupport(): Promise<BiometricSupport> {
  const isSecureContext = Boolean(window.isSecureContext);
  const webAuthnSupported =
    typeof window.PublicKeyCredential !== "undefined" &&
    typeof navigator !== "undefined" &&
    Boolean(navigator.credentials);

  if (!isSecureContext || !webAuthnSupported) {
    return {
      isSecureContext,
      webAuthnSupported,
      platformAvailable: false,
    };
  }

  try {
    const platformAvailable =
      await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    return {
      isSecureContext,
      webAuthnSupported,
      platformAvailable,
    };
  } catch {
    return {
      isSecureContext,
      webAuthnSupported,
      platformAvailable: false,
    };
  }
}

/**
 * Registers a platform WebAuthn credential on the user's phone and stores its
 * credential ID locally so future sign-ins trigger native biometric verification.
 */
export async function enrollBiometric(user: BiometricUser): Promise<StoredBiometricCredential> {
  const userId = new TextEncoder().encode(`hst-${user.dni}`);
  const credential = (await navigator.credentials.create({
    publicKey: {
      challenge: createChallenge(),
      rp: {
        name: "Hospital Santa Teresita",
      },
      user: {
        id: userId,
        name: user.dni,
        displayName: user.name,
      },
      pubKeyCredParams: [
        { type: "public-key", alg: -7 },
        { type: "public-key", alg: -257 },
      ],
      authenticatorSelection: {
        authenticatorAttachment: "platform",
        userVerification: "required",
        residentKey: "preferred",
      },
      timeout: 60000,
      attestation: "none",
    },
  })) as PublicKeyCredential | null;

  if (!credential) {
    throw new Error("No se pudo crear la credencial biométrica.");
  }

  const stored: StoredBiometricCredential = {
    credentialId: bufferToBase64Url(credential.rawId),
    dni: user.dni,
    name: user.name,
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem(CREDENTIAL_STORAGE_KEY, JSON.stringify(stored));
  return stored;
}

/**
 * Verifies an existing platform WebAuthn credential using the device sensor.
 */
export async function verifyBiometric(credentialId: string): Promise<void> {
  const assertion = await navigator.credentials.get({
    publicKey: {
      challenge: createChallenge(),
      allowCredentials: [
        {
          id: base64UrlToBuffer(credentialId),
          type: "public-key",
          transports: ["internal", "hybrid"],
        },
      ],
      userVerification: "required",
      timeout: 60000,
    },
  });

  if (!assertion) {
    throw new Error("No se recibió confirmación biométrica.");
  }
}

/**
 * Attempts real WebAuthn fingerprint authentication on the device.
 * Enrolls automatically on first use if no credential is saved on this browser.
 */
export async function signInWithPhoneBiometrics(user: BiometricUser): Promise<BiometricAuthResult> {
  const support = await getBiometricSupport();

  if (!support.isSecureContext) {
    return { status: "fallback_required", reason: "insecure_context" };
  }

  if (!support.webAuthnSupported || !support.platformAvailable) {
    return { status: "fallback_required", reason: "unsupported" };
  }

  const existing = getStoredBiometricCredential();
  if (existing) {
    try {
      await verifyBiometric(existing.credentialId);
      return {
        status: "authenticated",
        method: "webauthn",
        credential: existing,
      };
    } catch (error) {
      const domError = error as DOMException | undefined;
      if (domError?.name === "NotAllowedError") {
        return { status: "cancelled" };
      }
      if (domError?.name !== "InvalidStateError" && domError?.name !== "NotFoundError") {
        return {
          status: "fallback_required",
          reason: "error",
          message: domError?.message,
        };
      }
      // Stale passkey on device: clear it and enroll a fresh one below.
      clearStoredBiometricCredential();
    }
  }

  try {
    const enrolled = await enrollBiometric(user);
    return {
      status: "authenticated",
      method: "webauthn_enrolled",
      credential: enrolled,
    };
  } catch (error) {
    const domError = error as DOMException | undefined;
    if (domError?.name === "NotAllowedError") {
      return { status: "cancelled" };
    }
    return {
      status: "fallback_required",
      reason: "error",
      message: domError?.message,
    };
  }
}
