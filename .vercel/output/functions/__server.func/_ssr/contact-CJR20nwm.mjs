// node_modules/.nitro/vite/services/ssr/assets/contact-CJR20nwm.js
/**
* ISS VisionHub official contact channels.
* Sourced from https://issvisionhub.online/contact.
*/
var CONTACT = {
	whatsappNumber: "+923719069998",
	whatsappDigits: "923719069998",
	phone: "+923719069998",
	email: "issvisionhub@gmail.com",
	website: "https://issvisionhub.online",
	instagram: "https://www.instagram.com/iss.visionhub",
	facebook: "https://www.facebook.com/share/1DeHr9J5F1/",
	hours: "Mon — Sat, 9 AM — 9 PM (PKT)",
	responseTime: "Under 5 minutes"
};
/** Normalize any WhatsApp phone entry to the pure digits `wa.me` expects. */
function waDigits(raw) {
	if (!raw) return null;
	const d = raw.replace(/\D/g, "");
	return d.length >= 8 ? d : null;
}
/** Build a wa.me deep link with an optional pre-filled message. */
function waLink(raw, message) {
	const d = waDigits(raw);
	if (!d) return null;
	const base = `https://wa.me/${d}`;
	return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
/** Default WhatsApp link to ISS VisionHub support. */
function supportWaLink(message) {
	return waLink(CONTACT.whatsappDigits, message ?? "Hi ISS VisionHub! I need help with my hosting.");
}
function mailtoLink(subject, body) {
	const params = new URLSearchParams();
	if (subject) params.set("subject", subject);
	if (body) params.set("body", body);
	const q = params.toString();
	return `mailto:${CONTACT.email}${q ? `?${q}` : ""}`;
}
export { waLink as i, mailtoLink as n, supportWaLink as r, CONTACT as t };
