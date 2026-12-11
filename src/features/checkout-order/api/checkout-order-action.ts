// "use server";

// import {
//   subscriptionSchema,
//   type subscriptionFormData,
// } from "../model/subscription-schema";
// import { TSubscribeActionResult } from "../model/subscription-type";

// export async function subscribeAction(
//   rawValues: subscriptionFormData,
// ): Promise<TSubscribeActionResult> {
//   const parsed = subscriptionSchema.safeParse(rawValues);

//   if (!parsed.success) {
//     const emailIssue = parsed.error.issues.find(
//       (issue) => issue.path[0] === "email",
//     );

//     return {
//       ok: false,
//       message: emailIssue?.message ?? "Invalid email address",
//       field: "email",
//     };
//   }

//   // Здесь вызов сервиса / репозитория / Prisma с parsed.data.email
//   // Например: проверка дубликата или запись подписчика в БД
//   const normalizedEmail = parsed.data.email.trim().toLowerCase();

//   if (normalizedEmail === "taken@domain.com") {
//     return {
//       ok: false,
//       message: "This email is already subscribed",
//       field: "email",
//     };
//   }

//   return {
//     ok: true,
//     message: "Subscribed. Check your inbox for confirmation.",
//   };
// }
