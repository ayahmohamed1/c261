// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// Each key is the URL slug: /gift/aya → id = "aya"
// ============================================================

export interface GiftData {
  name: string;           // Shown in the intro "Make a wish, [name]!"
  senderName?: string;    // Signature at the bottom of the letter (e.g., "Aya ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main birthday card image
  message: string;        // The birthday message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #38bdf8)
}

// ============================================================
// CUSTOMER DATA
// ============================================================
const defaultGift: GiftData = {
  name: "Habiby",                                     // اسم مستلم الهدية
  senderName: "your love",                            // التوقيع في آخر الرسالة (اختياري)
  envelopeImage: "/images/envelope-aya.png",          // صورة الظرف
  birthdayImage: "/images/birthday-aya.png",          // صورة الهدية النهائية
  accentColor: "#38bdf8",                             // اللون الأزرق الفاتح المتوافق مع التصميم الجديد
  musicUrl: "",                                       // رابط الموسيقى هنا
  message: `Happy Birthday, My Hamoudi ♡

Birthday Message ♡

كل سنة وانت طيب وبخير يا حبيبي 🥹♥️

العمر كله وانت محقق كل اللي نفسك فيه، وأشوفك دايمًا أحسن وأسعد واحد في الدنيا كلها، وبتوصل لكل حاجة نفسك فيها 🤍✨

بتمنالك كل النجاح والسعادة اللي في الدنيا، تستاهل كل حاجة حلوة شبه قلبك 🫶🏻♥️

مش متخيلة حياتي من غيرك، محدش هياخد مكانك في قلبي أبدًا 🥹❤️

العمر كله وأنا محظوظة بيك 🥺♥️

بحبك أوي ❤️
كل سنه وانت الاطيب والأقرب والاحن ♥️`,
};

const giftData: Record<string, GiftData> = {
  ahmed: defaultGift,
  aya: defaultGift,
};

export default giftData;