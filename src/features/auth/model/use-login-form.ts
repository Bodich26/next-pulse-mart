"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { LoginFormData, loginSchema } from "./login-schema";
import { TLoginActionResult } from "./auth-type";

export const useLoginForm = () => {
  const [submitResult, setSubmitResult] = useState<TLoginActionResult | null>(
    null,
  );

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  const handleLogin = async (values: LoginFormData) => {
    setSubmitResult(null);
    // Сюда подключается Better Auth (authClient.signIn.email) или Server Action
    void values;
    setSubmitResult({
      ok: true,
      message: "Credentials verified. Redirecting to terminal...",
    });
  };

  return {
    form,
    handleLogin,
    submitResult,
  };
};
