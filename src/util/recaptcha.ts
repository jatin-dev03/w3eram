const RECAPTCHA_SITE_KEY = "6Ld9Q7kqAAAAACUZQAsyTE39c4sKSsf66u5um8MX";
const RECAPTCHA_SCRIPT_ID = "google-recaptcha-v3";

type Grecaptcha = {
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
  ready: (callback: () => void) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

let recaptchaLoader: Promise<Grecaptcha> | null = null;

const waitForRecaptcha = () =>
  new Promise<Grecaptcha>((resolve, reject) => {
    if (!window.grecaptcha) {
      reject(new Error("reCAPTCHA is unavailable."));
      return;
    }

    window.grecaptcha.ready(() => resolve(window.grecaptcha as Grecaptcha));
  });

export const preloadRecaptcha = () => {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("reCAPTCHA can only load in the browser."));
  }

  if (window.grecaptcha?.execute) {
    return waitForRecaptcha();
  }

  if (recaptchaLoader) {
    return recaptchaLoader;
  }

  recaptchaLoader = new Promise<Grecaptcha>((resolve, reject) => {
    const handleLoad = () => {
      waitForRecaptcha().then(resolve).catch(reject);
    };

    const handleError = () => {
      recaptchaLoader = null;
      reject(new Error("Failed to load reCAPTCHA."));
    };

    const existingScript = document.getElementById(
      RECAPTCHA_SCRIPT_ID
    ) as HTMLScriptElement | null;

    if (existingScript) {
      existingScript.addEventListener("load", handleLoad, { once: true });
      existingScript.addEventListener("error", handleError, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = RECAPTCHA_SCRIPT_ID;
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
    script.async = true;
    script.defer = true;
    script.addEventListener("load", handleLoad, { once: true });
    script.addEventListener("error", handleError, { once: true });
    document.head.appendChild(script);
  });

  return recaptchaLoader;
};

export const warmRecaptcha = () => {
  void preloadRecaptcha().catch(() => {});
};

export const getRecaptchaToken = async (action = "submit") => {
  const grecaptcha = await preloadRecaptcha();
  return grecaptcha.execute(RECAPTCHA_SITE_KEY, { action });
};
