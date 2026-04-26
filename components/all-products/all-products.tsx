"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./allproducts.module.css";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/app/[locale]/store/store";
import { getallitems } from "@/app/[locale]/store/itemsSlice";
import { useRouter } from "next/navigation";
import { addToCart } from "@/app/[locale]/store/cartSlice";

export default function AllProducts() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const {
    data: products,
    isLoading,
    error,
  } = useSelector((state: RootState) => state.items);

  const [index, setIndex] = useState(0);
  const [index2, setIndex2] = useState(0);

  useEffect(() => {
    dispatch(getallitems());
  }, [dispatch]);

  const firstRow = products.slice(0, Math.ceil(products.length / 2));
  const secondRow = products.slice(Math.ceil(products.length / 2));

  const visibleProducts = firstRow.slice(index, index + 4);
  const visibleProducts2 = secondRow.slice(index2, index2 + 4);

  function rightArrow() {
    if (index < firstRow.length - 4) setIndex(index + 1);
  }

  function leftArrow() {
    if (index > 0) setIndex(index - 1);
  }

  function rightArrow2() {
    if (index2 < secondRow.length - 4) setIndex2(index2 + 1);
  }

  function leftArrow2() {
    if (index2 > 0) setIndex2(index2 - 1);
  }

  
  function handleAddToCart(e: any, product: any) {
    e.stopPropagation();

    const user = localStorage.getItem("register");

    if (!user) {
      router.push("/authentication"); 
      return;
    }

    dispatch(addToCart(product)); 
  }

  if (isLoading) {
    return <h1 className="text-3xl text-center">Loading...</h1>;
  }

  if (error) {
    return <h1 className="text-3xl text-center">Error: {error}</h1>;
  }

  return (
    <div className="relative">
      <h2 className="text-4xl text-center my-10 text-fuchsia-400">Products</h2>

      <button
        onClick={leftArrow}
        className="absolute left-6 top-60 -translate-y-1/2 bg-gray-200 p-3 rounded-full hover:text-2xl duration-200 hover:bg-fuchsia-300 cursor-pointer"
      >
        <i className="fa-solid fa-chevron-left"></i>
      </button>

      <div className="flex flex-wrap gap-6 overflow-hidden justify-center py-3">
        {visibleProducts.map((product) => (
          <div
            key={product.id}
            className="w-[250px] border  rounded-lg p-4 hover:scale-105 duration-300"
          >
            <Image
              src={product.images?.[0]}
              alt={product.title}
              width={200}
              height={200}
              className="w-full"
            />

            <h2 className="font-bold mt-2">{product.title}</h2>
            <p>${product.price}</p>

            <button
              className="bg-blue-500 text-white px-4 py-2 mt-3 rounded cursor-pointer active:bg-black"
              onClick={(e) => handleAddToCart(e, product)}
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={rightArrow}
        className="absolute right-6 top-60 -translate-y-1/2 bg-gray-200 p-3 rounded-full hover:text-2xl duration-200 hover:bg-fuchsia-300 cursor-pointer"
      >
        <i className="fa-solid fa-chevron-right"></i>
      </button>

      {/* second row */}

      <div className="mt-20 relative">
        <h2 className="text-4xl text-center my-10 text-fuchsia-400">
          Products
        </h2>

        <button
          onClick={leftArrow2}
          className="absolute left-6 top-60 -translate-y-1/2 bg-gray-200 p-3 rounded-full hover:text-2xl duration-200 hover:bg-fuchsia-300 cursor-pointer"
        >
          <i className="fa-solid fa-chevron-left"></i>
        </button>

        <div className="flex flex-wrap gap-6 overflow-hidden justify-center py-3">
          {visibleProducts2.map((product) => (
            <div
              key={product.id}
              className="w-[250px] border rounded-lg p-4 hover:scale-105 duration-300"
            >
              <Image
                src={product.images?.[0]}
                alt={product.title}
                width={200}
                height={200}
                className="w-full"
              />

              <h2 className="font-bold mt-2">{product.title}</h2>
              <p>${product.price}</p>

              <button
                className="bg-blue-500 text-white px-4 py-2 mt-3 rounded cursor-pointer active:bg-black"
                onClick={(e) => handleAddToCart(e, product)}
              >
                Add to cart
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={rightArrow2}
          className="absolute right-6 top-60 -translate-y-1/2 bg-gray-200 p-3 rounded-full hover:text-2xl duration-200 hover:bg-fuchsia-300 cursor-pointer"
        >
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
}