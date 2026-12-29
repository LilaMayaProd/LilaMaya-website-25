import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export default function CalEmbed() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "discover-lilamaya" });
      cal("ui", {
        theme: "dark",
        styles: { branding: { brandColor: "#E5A93C" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <Cal
      namespace="discover-lilamaya"
      calLink="lilamaya/discover-lilamaya"
      calOrigin="https://cal.eu"
      style={{ width: "100%", height: "100%", overflow: "auto" }}
      config={{ layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "dark" }}
    />
  );
}
