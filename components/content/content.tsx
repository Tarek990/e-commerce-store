import Image from "next/image";
import Styles from "./content.module.css";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

export default async function Content() {
  const t = await getTranslations("Homepage");
  return (
    <div className="flex justify-between p-4  w-full  h-lvh">
      <div className="w-1/2 mt-35">
        <div className="flex items-center justify-center ">
          <h1 className="text-4xl font-bold italic text-fuchsia-500 mt-32" id={Styles.title}>
            {t("title")}
          </h1>
        </div>
        <div>
          <p className={Styles.content}>{t("content")}</p>
        </div>
        <div className="m-auto text-center">
          <button className={Styles.btn}>
            <Link href={"/authentication"}>{t("btn")}</Link>
            <div className={Styles.arrowwrapper}>
              <div className={Styles.arrow}></div>
            </div>
          </button>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div>
          <Image src="/meat.png" alt="shoes" width={600} height={600} className={Styles.img}/>
        </div>
        <div className="flex flex-col items-center justify-center gap-6 text-2xl  ">
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600"
          >
            <i className="fa-brands fa-facebook-f"></i>
          </a>
          <a
            href="https://www.twitter.com"
            target="_blank"
            className="hover:text-blue-600"
          >
            <i className="fa-brands fa-twitter"></i>
          </a>
          <a
            href="https://www.instgram.com"
            target="_blank"
            className="hover:text-red-600"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            className="hover:text-blue-600"
          >
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
