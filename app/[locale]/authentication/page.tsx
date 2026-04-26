"use client";
import { useTranslations, useLocale } from "next-intl";
import { useForm, SubmitHandler } from "react-hook-form";
import styles from "./authentication.module.css";
import { useRouter } from "next/navigation";

enum GenderEnum {
  female = "female",
  male = "male",
  other = "other",
}

interface IFormInput {
  firstName: string;
  lastName: string;
  password: string | number;
  gender: GenderEnum;
}

export default function Authentication() {
  const router = useRouter();
  const t = useTranslations("Authentication");
  const locale = useLocale();

  const isArabic = locale === "ar";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormInput>();

  const onSubmit: SubmitHandler<IFormInput> = (data) => {
    localStorage.setItem("register", JSON.stringify(data));
    console.log(data);

    router.push("/");
  };

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className={`${styles.container} flex items-center justify-center min-h-screen p-4`}
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-6 border border-black rounded-xl shadow-md w-full max-w-md"
      >
        <div className="mx-auto rounded p-3 w-full space-y-3">
          {/* First Name */}
          <label
            className={`block my-2 p-1 font-medium ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            {t("firstname")}
          </label>
          <input
            {...register("firstName", { required: "First name is required" })}
            className={`block border border-black mx-auto w-full p-2 rounded ${
              isArabic ? "text-right" : "text-left"
            }`}
          />
          {errors.firstName && (
            <p className="text-red-500 text-sm text-right">
              {errors.firstName.message}
            </p>
          )}

          {/* Last Name */}
          <label
            className={`block my-2 p-1 font-medium ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            {t("Lastname")}
          </label>
          <input
            {...register("lastName", { required: "Last name is required" })}
            className={`block border border-black mx-auto w-full p-2 rounded ${
              isArabic ? "text-right" : "text-left"
            }`}
          />
          {errors.lastName && (
            <p className="text-red-500 text-sm text-right">
              {errors.lastName.message}
            </p>
          )}

          {/* Password */}
          <label
            className={`block my-2 p-1 font-medium ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            {t("Password")}
          </label>
          <input
            type="password"
            {...register("password", { required: "Password is required" })}
            className={`block border border-black mx-auto w-full p-2 rounded ${
              isArabic ? "text-right" : "text-left"
            }`}
          />
          {errors.password && (
            <p className="text-red-500 text-sm text-right">
              {errors.password.message}
            </p>
          )}

          {/* Gender */}
          <label
            className={`block my-2 font-medium ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            {t("GenderSelection")}
          </label>
          <select
            {...register("gender", { required: "Please select gender" })}
            className={`block my-3 border border-black cursor-pointer p-2 w-full rounded ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            <option value="" hidden>
              Select...
            </option>
            <option value="male">{t("Male")}</option>
            <option value="female">{t("Female")}</option>
            <option value="other">{t("Other")}</option>
          </select>
          {errors.gender && (
            <p className="text-red-500 text-sm text-right">
              {errors.gender.message}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            className="border border-black mt-6 w-full p-2 cursor-pointer rounded-xl transition duration-200 hover:bg-blue-700"
          >
            {t("submit")}
          </button>
        </div>
      </form>
    </div>
  );
}
