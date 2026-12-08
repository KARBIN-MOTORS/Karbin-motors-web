import { WHATSAPP_HREF } from "@/modules/shared/constants/networks.const.";
import { WhatsAppIcon } from "@/modules/shared/icons";

export function FloatingWhatsAppButton() {
	return (
		<aside aria-label="Contacto rápido">
			<a
				href={WHATSAPP_HREF}
				target="_blank"
				rel="noreferrer"
				aria-label="WhatsApp de Karbin Motors"
				className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-emerald-600 text-white shadow-2xl shadow-emerald-600/30 transition hover:bg-emerald-700"
			>
				<WhatsAppIcon className="h-6 w-6" />
			</a>
		</aside>
	);
}
