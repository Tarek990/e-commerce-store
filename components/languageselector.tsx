"use client";

import { usePathname, useRouter } from "@/src/i18n/navigation";
import { useLocale } from "next-intl";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value;

    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div>
      <i className="fa-solid fa-globe"></i>
      <select onChange={handleChange} value={locale} className="p-1 cursor-pointer ">
        <option value="en" className="text-black">English</option>
        <option value="ar" className="text-black">arabic</option>
      </select>
    </div>
  );
}
