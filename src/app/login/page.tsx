import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import LoginForm from "@/components/LoginForm";
import { SESSION_COOKIE, authSecret, isValidSessionToken } from "@/lib/auth";

export default async function LoginPage() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (await isValidSessionToken(token, authSecret())) redirect("/");
  return <LoginForm />;
}
