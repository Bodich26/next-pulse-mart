"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { SignupFormData, signupSchema } from "./signup-schema";
import { TSignupActionResult } from "./auth-type";

export const useSignupForm = () => {
  const [submitResult, setSubmitResult] = useState<TSignupActionResult | null>(
    null,
  );

  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const handleSignup = async (values: SignupFormData) => {
    setSubmitResult(null);
    // Сюда подключается регистрация через Better Auth или Server Action
    void values;
    setSubmitResult({
      ok: true,
      message: "Operator account created.",
    });
  };

  return {
    form,
    handleSignup,
    submitResult,
  };
};
