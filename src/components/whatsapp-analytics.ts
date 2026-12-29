type AnalyticsWindow = Window & {
  gtag?: (type: "event", name: string, fields: Record<string, string>) => void;
};

// A click opens a chat. It does not confirm that a message was sent.
export function trackWhatsApp(placement: string, service?: string) {
  (window as AnalyticsWindow).gtag?.("event", "whatsapp_click", {
    placement,
    ...(service ? { service } : {}),
  });
}

export function trackWhatsAppLink(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!link || !["wa.me", "api.whatsapp.com"].includes(link.hostname)) return;
  trackWhatsApp(link.dataset.waPlacement || (link.closest("footer") ? "footer" : "page"), link.dataset.service);
}
