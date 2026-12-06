"use client";

import "@ant-design/v5-patch-for-react-19";
import dynamic from "next/dynamic";

// Next.js 16 requires ssr:false imports to live inside a Client Component.
export const WhatsAppFloatingButton = dynamic(
  () => import("./FloatingActionCluster"),
  { ssr: false },
);

export const ClientDownNavbar = dynamic(() => import("./DownNavbar"), {
  ssr: false,
});
export const ClientFooter = dynamic(() => import("./footer"), { ssr: false });
export const ClientSeasonalPopup = dynamic(() => import("./SeasonalPopup"), {
  ssr: false,
});
export const ClientToaster = dynamic(
  () => import("react-hot-toast").then((mod) => mod.Toaster),
  { ssr: false },
);
