import { FloatingWhatsAppButton } from "@/modules/shared/components/FloatingWhatsAppButton/FloatingButton";
import { Footer } from "@/modules/shared/components/Footer/Footer";
import { Navbar } from "@/modules/shared/components/Navbar/Navbar";

const PublicLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className="flex min-h-screen flex-col bg-white font-body text-neutral-800">
			<a
				href="#main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-neutral-950 focus:px-4 focus:py-3 focus:text-xs focus:font-black focus:uppercase focus:tracking-widest focus:text-white focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-red-600"
			>
				Saltar al contenido principal
			</a>
			<Navbar />
			<main
				id="main-content"
				tabIndex={-1}
				className="min-w-0 flex-1 focus:outline-none"
			>
				{children}
			</main>
			<FloatingWhatsAppButton />
			<Footer />
		</div>
	);
};

export default PublicLayout;
