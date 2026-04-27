import { AuthForm } from "../AuthForm";

export const metadata = {
  title: "Sign in · Paymetopost",
  description: "Sign in to your Paymetopost creator dashboard.",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
