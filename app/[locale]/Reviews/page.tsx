"use client";
import axios from "axios";
import { log } from "console";
import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./review.module.css";
export default function Reviews() {
  interface typereviews {
    id: number;
    name: string;
    imageurl: string;
    review: string;
    rating: number;
  }

  const [reviews, setreviews] = useState<typereviews[]>([
    {
      id: 1,
      name: "Tarek Eltohamy",
      imageurl: "/user.jpg",
      review:
        "Great quality products, really impressed with the materials and finishing. The website is smooth and easy to navigate.",
      rating: 5,
    },
    {
      id: 2,
      name: "Ahmed Hassan",
      imageurl: "/user.jpg",
      review:
        "Fast delivery and very professional packaging. The product was exactly as described and worth the price.",
      rating: 4,
    },
    {
      id: 3,
      name: "Sara Ali",
      imageurl: "/user.jpg",
      review:
        "Loved the variety of products available. Everything is well organized and easy to find.",
      rating: 5,
    },
    {
      id: 4,
      name: "Mona Khaled",
      imageurl: "/user.jpg",
      review:
        "Customer service was very responsive and helpful. They solved my issue quickly.",
      rating: 4,
    },
    {
      id: 5,
      name: "Youssef Adel",
      imageurl: "/user.jpg",
      review:
        "Prices are reasonable compared to other stores. Good value for money overall.",
      rating: 3,
    },
    {
      id: 6,
      name: "Nour Ahmed",
      imageurl: "/user.jpg",
      review:
        "تجربة ممتازة جدًا! الموقع سهل الاستخدام والطلب وصل بسرعة وبجودة عالية.",
      rating: 5,
    },
    {
      id: 7,
      name: "Omar Mohamed",
      imageurl: "/user.jpg",
      review:
        "The UI is clean and modern. I enjoyed browsing the products and the checkout process was بسيطة جدًا.",
      rating: 4,
    },
    {
      id: 8,
      name: "Laila Mostafa",
      imageurl: "/user.jpg",
      review:
        "Product quality is good but shipping took a bit longer than expected.",
      rating: 3,
    },
    {
      id: 9,
      name: "Hassan Ali",
      imageurl: "/user.jpg",
      review:
        "Everything was perfect from ordering to delivery. Highly recommended!",
      rating: 5,
    },
    {
      id: 10,
      name: "Salma Nabil",
      imageurl: "/user.jpg",
      review:
        "Nice experience overall, but I hope to see more product options in the future.",
      rating: 4,
    },
    {
      id: 11,
      name: "Karim Essam",
      imageurl: "/user.jpg",
      review:
        "The website performance is fast and responsive. Products look exactly like the images.",
      rating: 5,
    },
    {
      id: 12,
      name: "Dina Magdy",
      imageurl: "/user.jpg",
      review:
        "كويس جدًا بس محتاج تحسين بسيط في خدمة العملاء. باقي التجربة كانت ممتازة.",
      rating: 3,
    },
  ]);

  return (
    <div>
      <div
        className="grid grid-cols-3 columns-3
      
      gap-10 w-11/12 mx-auto mt-16"
        id={styles.container}
      >
        {reviews.map((item) => (
          <div key={item.id} className=" shadow shadow-gray-950 p-3 border-0">
            <div className="flex  items-center gap-2.5">
              <Image
                src={item.imageurl}
                alt="user"
                width={50}
                height={50}
                className=""
              />
              <h3>{item.name}</h3>
            </div>
            <div className="flex my-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star}>
                  {star <= item.rating ? (
                    <i className="fa-solid fa-star text-orange-400"></i>
                  ) : (
                    <i className="fa-regular fa-star"></i>
                  )}
                </span>
              ))}
            </div>

            <p>{item.review}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
