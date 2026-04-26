"use client";

import Link from "next/link";
import styles from "./cart.module.css";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { increaseQty, decreaseQty, removeFromCart } from "../store/cartSlice";
import { useTranslations } from "next-intl";
import AllProducts from "@/components/all-products/all-products";

export default function Cart() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const cartItems = useSelector((state: RootState) => state.Cart.items);

  const subtotal = cartItems.reduce(
    (acc: any, item: any) => acc + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.02;
  const total = subtotal + tax;
  const t = useTranslations("cartpage");

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>{t("CartEmpty")}</h2>

        <Link href="/" className={styles.ContinueShopping}>
          <i className="fa-solid fa-arrow-left"></i>
          {t("ContinueShopping")}
        </Link>
      </div>
    );
  }
  return (
    <div className="">
      <div className={styles.container}>
        <div className={styles.itemsincart}>
          <div className={styles.titlecart}>
            <h2 className={styles.yourcart}>
              Your <span>order</span>
            </h2>

            <p>
              {cartItems.length} {t("item")}
            </p>
          </div>

          <hr />

          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.firsttd}>{t("ProductDetails")}</th>
                <th>{t("Price")}</th>
                <th>{t("Quantity")}</th>
                <th>{t("Subtotal")}</th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map((item) => {
                const subtotalItem = item.price * item.quantity;

                return (
                  <tr key={item.id} className={styles.secondrow}>
                    <td className={styles.secondtd}>
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        width={80}
                        height={100}
                      />

                      <div className="mx-3">
                        <p>{item.title}</p>

                        <button
                          onClick={() => dispatch(removeFromCart(item.id))}
                          className={styles.btnremove}
                        >
                          {t("remove")}
                        </button>
                      </div>
                    </td>

                    <td>${item.price.toFixed(2)}</td>

                    <td className={styles.quantity}>
                      <button onClick={() => dispatch(decreaseQty(item.id))}>
                        ◀
                      </button>

                      <span style={{ margin: "0 10px" }}>{item.quantity}</span>

                      <button onClick={() => dispatch(increaseQty(item.id))}>
                        ▶
                      </button>
                    </td>

                    <td>${subtotalItem.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* <Link href={"/"}>
            <i className="fa-solid fa-arrow-left"></i>
            {t("ContinueShopping")}
          </Link> */}
        </div>

        <div className={styles.ordersummery}>
          <h2 className={styles.titleorder}>order summary</h2>

          <hr />

          <p>{t("SelectAddress")}</p>

          <select
            className="border rounded"
            onChange={(e) => {
              const value = e.target.value;
              if (value) router.push(value);
            }}
          >
            <option value="" disabled hidden>
              Select Address
            </option>

            <option value="/addaddres">add a new address</option>
          </select>

          <p>promo code</p>

          <input
            type="text"
            placeholder="Enter a promo code"
            className="border p-1 rounded"
          />

          <button className={styles.btn}>{t("apply")}</button>

          <hr />

          <div className={styles.div3order}>
            <p>{t("Price")}</p>
            <p>${subtotal.toFixed(2)}</p>
          </div>

          <div className={styles.div3order}>
            <p>{t("ShippingFee")}</p>
            <p>{t("free")}</p>
          </div>

          <div className={styles.div3order}>
            <p>{t("Tax")} (2%)</p>
            <p>${tax.toFixed(2)}</p>
          </div>

          <hr />

          <div className={styles.div4order}>
            <p>{t("Total")}</p>

            <p className={styles.totalprice}>${total.toFixed(2)}</p>
          </div>

          <button className={styles.btnorder}>{t("PlaceOrder")}</button>
        </div>
      </div>
      <AllProducts />
    </div>
  );
}
