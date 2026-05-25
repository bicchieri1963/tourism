import { BRAND_NAME, WHATSAPP_NUMBER } from "./constants";

export type BookingPayload = {
  date: string;
  adults: number;
  children: number;
  infants: number;
  name: string;
  phone: string;
  notes: string;
  total: number;
  locale: string;
};

export function buildWhatsAppUrl(payload: BookingPayload): string {
  const lines = [
    `🎣 ${BRAND_NAME}`,
    "",
    payload.locale === "it"
      ? "Richiesta prenotazione Lamparata"
      : payload.locale === "es"
        ? "Solicitud de reserva Lamparata"
        : "Lamparata booking request",
    "",
    `📅 ${payload.date}`,
    `👤 ${payload.name}`,
    `📞 ${payload.phone}`,
    `👥 ${payload.adults} adulti / adults | ${payload.children} bambini / children | ${payload.infants} 0-4`,
    `💶 €${payload.total}`,
    payload.notes ? `📝 ${payload.notes}` : "",
  ].filter(Boolean);

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function contactWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message ?? BRAND_NAME);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
