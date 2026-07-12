const REGISTRATION_KEY = "pawpromise-registration";

type RegistrationProfile = {
  registered: true;
  firstName?: string;
  lastName?: string;
};

export function isRegistered(): boolean {
  try {
    const raw = localStorage.getItem(REGISTRATION_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as boolean | RegistrationProfile | { adopter?: boolean; provider?: boolean };
    if (typeof parsed === "boolean") return parsed;
    if ("registered" in parsed && parsed.registered) return true;
    if ("adopter" in parsed || "provider" in parsed) {
      return Boolean(parsed.adopter || parsed.provider);
    }
    return false;
  } catch {
    return false;
  }
}

export function markRegistered(profile?: { firstName: string; lastName: string }) {
  const payload: RegistrationProfile = {
    registered: true,
    firstName: profile?.firstName,
    lastName: profile?.lastName,
  };
  localStorage.setItem(REGISTRATION_KEY, JSON.stringify(payload));
}

export function getRegisteredDisplayName(locale: "en" | "zh"): string | null {
  try {
    const raw = localStorage.getItem(REGISTRATION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RegistrationProfile;
    if (!parsed.firstName && !parsed.lastName) return null;
    if (locale === "zh") {
      return [parsed.lastName, parsed.firstName].filter(Boolean).join("");
    }
    return [parsed.firstName, parsed.lastName].filter(Boolean).join(" ");
  } catch {
    return null;
  }
}

export function clearRegistration() {
  localStorage.removeItem(REGISTRATION_KEY);
}
