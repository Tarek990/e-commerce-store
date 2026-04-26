"use client";
import { useTranslations } from "next-intl";

export default function Services() {
  const t = useTranslations("Services");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-16">

      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl p-3">
          {t("title")}
        </h1>

        <p className="text-xl p-3 leading-relaxed">
          {t("description")}
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 gap-8">

        <div className="border border-black rounded-xl p-6 space-y-3">
          <h2 className="text-2xl p-2">{t("fastDeliveryTitle")}</h2>
          <p className="text-xl p-2 leading-relaxed">
            {t("fastDeliveryDesc")}
          </p>
        </div>

        <div className="border border-black rounded-xl p-6 space-y-3">
          <h2 className="text-2xl p-2">{t("secureTitle")}</h2>
          <p className="text-xl p-2 leading-relaxed">
            {t("secureDesc")}
          </p>
        </div>

        <div className="border border-black rounded-xl p-6 space-y-3">
          <h2 className="text-2xl p-2">{t("supportTitle")}</h2>
          <p className="text-xl p-2 leading-relaxed">
            {t("supportDesc")}
          </p>
        </div>

        <div className="border border-black rounded-xl p-6 space-y-3">
          <h2 className="text-2xl p-2">{t("qualityTitle")}</h2>
          <p className="text-xl p-2 leading-relaxed">
            {t("qualityDesc")}
          </p>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="text-center space-y-4 mt-10">
        <h2 className="text-2xl p-3">{t("moreTitle")}</h2>
        <p className="text-xl p-3 leading-relaxed">
          {t("moreDesc")}
        </p>
      </div>

    </div>
  );
}