import { useTranslations } from "next-intl";

export default function About() {
  const t = useTranslations("AboutUs");
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-3xl p-3">{t("WelcomeStore")} 👋</h1>

        <p className="text-xl p-3 leading-relaxed">{t("contentWelcome")}</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl text-center p-3">{t("OurMission")}🌟</h2>

        <p className="text-xl p-3 text-center leading-relaxed">
          {t("contentMission")}
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl text-center p-3">{t("offers")} 🛍️</h2>

        <p className="text-xl p-3 text-center">{t("contentOffers")}:</p>

        <ul className="space-y-2 px-6">
          <li className="p-3">{t("li1-offers")} 💄</li>
          <li className="p-3">{t("li2-offers")} 🥩</li>
          <li className="p-3">{t("li3-offers")}</li>
          <li className="p-3">{t("li4-offers")}</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl text-center p-3">{t("WhyChooseUs")} 🚀</h2>

        <ul className="space-y-2 px-6">
          <li className="p-3">✔ {t("li1-Why")}</li>
          <li className="p-3">✔ {t("li2-Why")}</li>
          <li className="p-3">✔ {t("li3-Why")}</li>
          <li className="p-3">✔{t("li4-Why")}</li>
        </ul>

        <p className="p-3 text-lg font-medium text-center">
          {t("p-why")}
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl text-center p-3">{t("OurVision")} ❤️</h2>

        <p className="text-xl p-3 text-center leading-relaxed">
          {t("p-Vision")}
        </p>
      </div>

      <div className="space-y-4 text-center">
        <h2 className="text-2xl p-3">🤝 {t("ThankYou")}</h2>

        <p className="text-xl p-3 leading-relaxed">
          {t("p-Thankyou")}
        </p>
      </div>
    </div>
  );
}
