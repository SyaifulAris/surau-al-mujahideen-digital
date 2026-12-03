import { Copy, MessageCircle, Share2 } from 'lucide-react';
import { copyText, nativeShare, shareWhatsApp } from '../utils/share';
import { useToast } from './Feedback';

export function ShareRow({ text, title }: { text: string; title?: string }) {
  const toast = useToast();
  return (
    <div className="flex flex-wrap gap-2">
      <button className="btn3d sm" style={{ ['--b' as string]: '#25D366', ['--bs' as string]: '#128C7E' }} onClick={() => shareWhatsApp(text)}>
        <MessageCircle size={18} /> WhatsApp
      </button>
      <button
        className="btn3d ghost sm"
        onClick={async () => {
          if (!(await nativeShare({ title, text }))) {
            await copyText(text);
            toast('Teks disalin. Tampal di aplikasi pilihan anda.');
          }
        }}
      >
        <Share2 size={18} /> Kongsi
      </button>
      <button
        className="btn3d ghost sm"
        onClick={async () => {
          await copyText(text);
          toast('Disalin ke papan klip.');
        }}
      >
        <Copy size={18} /> Salin
      </button>
    </div>
  );
}
