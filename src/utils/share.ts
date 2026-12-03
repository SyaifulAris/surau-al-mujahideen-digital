export function whatsappUrl(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function shareWhatsApp(text: string) {
  window.open(whatsappUrl(text), '_blank', 'noopener');
}

export async function nativeShare(data: { title?: string; text?: string; url?: string; files?: File[] }) {
  try {
    if (navigator.share && (!data.files || navigator.canShare?.({ files: data.files }))) {
      await navigator.share(data);
      return true;
    }
  } catch {
    /* pengguna membatalkan */
  }
  return false;
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

export const APP_URL = () => `${window.location.origin}${import.meta.env.BASE_URL}`;
