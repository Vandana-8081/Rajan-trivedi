"use client";

import PageHero from "@/components/ui/PageHero";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <div>
      <PageHero
        breadcrumb={isEn ? "Privacy Policy" : "गोपनीयता नीति"}
        title={isEn ? "Privacy & Data Protection Policy" : "गोपनीयता एवं डेटा सुरक्षा नीति"}
        subtitle={
          isEn
            ? "Protecting the information you share on Team Rajan Trivedi and the Contact page is our priority."
            : "टीम राजन त्रिवेदी और संपर्क पेज पर साझा की गई आपकी जानकारी की सुरक्षा हमारी प्राथमिकता है।"
        }
      />

      <section className="surface-ivory py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl border border-line p-6 sm:p-10 space-y-6 text-ink-soft text-sm sm:text-base leading-relaxed">
          <div>
            <h2 className="font-serif text-2xl text-ink mb-2">
              {isEn ? "1. Use of Information" : "1. जानकारी का उपयोग"}
            </h2>
            <p>
              {isEn
                ? "Information submitted in the Team Rajan Trivedi form is used solely for organizational work and outreach. Information submitted in the Contact form is used only to respond to your enquiry or resolve your issue."
                : "टीम राजन त्रिवेदी सदस्यता फ़ॉर्म में दी गई जानकारी का उपयोग केवल संगठन के कार्य और संपर्क के लिए किया जाता है। संपर्क फ़ॉर्म में दी गई जानकारी का उपयोग केवल आपकी समस्या के समाधान या संवाद के लिए किया जाता है।"}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-ink mb-2">
              {isEn ? "2. Do Not Share Sensitive Details" : "2. संवेदनशील जानकारी न दें"}
            </h2>
            <p>
              {isEn
                ? "We never ask for Aadhaar numbers, bank account details, OTPs, or personal caste/religion details on this website. Please do not enter OTP or banking details in any form."
                : "हम इस वेबसाइट पर कभी भी आधार संख्या, बैंक खाता विवरण, या जाति/धर्म से जुड़ी व्यक्तिगत जानकारी नहीं माँगते। कृपया फ़ॉर्म में OTP या बैंकिंग जानकारी न लिखें।"}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-ink mb-2">
              {isEn ? "3. Confidentiality Guarantee" : "3. आपकी निजता का भरोसा"}
            </h2>
            <p>
              {isEn
                ? "Your grievance or suggestion will never be made public without your permission. You can request removal of your information at any time."
                : "आपकी शिकायत या सुझाव आपकी अनुमति के बिना कभी भी सार्वजनिक नहीं किया जाएगा। आप कभी भी अपनी जानकारी हटवाने का अनुरोध कर सकते हैं।"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
