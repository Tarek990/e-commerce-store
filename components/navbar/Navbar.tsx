"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./navbar.module.css";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "../languageselector";
import { useSelector } from "react-redux";
import type { RootState } from "@reduxjs/toolkit/query";

export default function Navbar() {
  const t = useTranslations("navbar");
  const cartItems = useSelector((state: any) => state.Cart.items);

  const count = cartItems.reduce(
    (acc: number, item: any) => acc + item.quantity,
    0,
  );

  const [open, setOpen] = useState(false);

  return (
    <div className={styles.navbar}>
      <div>
        <h1 className="text-3xl text-fuchsia-400">
          Stor<span className="underline text-blue-700 ">e</span>
        </h1>
      </div>

      {/* زرار المينيو */}
      <div className={styles.menuIcon} onClick={() => setOpen(!open)}>
        ☰
      </div>

      <div className={`${styles.links} ${open ? styles.active : ""}`}>
        <ul className="flex gap-6">
          <li className="text-xl">
            <Link href={"/"}>{t("home")}</Link>
          </li>
          <li className="text-xl mx-3">
            <Link href={"/AboutUs"}>{t("About")}</Link>
          </li>
          <li className="text-xl mx-3">
            <Link href={"/Reviews"}>{t("Review")}</Link>
          </li>
          <li className="text-xl">
            <Link href={"/Services"}>{t("Services")}</Link>
          </li>
        </ul>
      </div>

      <div className="flex justify-center items-center gap-7 bg-blue-500 text-white px-3.5 py-3 rounded  shadow-xl shadow-black">
        <Link href="/en/authentication">
          <i className="fa-solid fa-user"></i>
        </Link>
        <div className="mb-1.5">
          <div className={styles.circle}>{count}</div>
          <Link href="/en/cart">
            <i className="fa-solid fa-cart-shopping"></i>
          </Link>
        </div>
        <LanguageSwitcher />
        <div>
          <i className="fa-solid fa-circle-half-stroke"></i>
          <input type="checkbox" />
        </div>
      </div>
    </div>
  );
}
