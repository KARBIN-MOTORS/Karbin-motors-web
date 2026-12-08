import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/modules/shared/constants/site.const";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: SITE_NAME,
		short_name: "Karbin Motors",
		description: "Repuestos para vehículos de trabajo en Ate, Lima.",
		start_url: "/",
		display: "standalone",
		background_color: "#ffffff",
		theme_color: "#dc2626",
		icons: [
			{
				src: "/karbin/karbin-logo.png",
				sizes: "any",
				type: "image/png",
			},
		],
	};
}
