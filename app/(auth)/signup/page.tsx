import { AuthForm } from "../AuthForm";

export const metadata = {
  title: "Create account · Paymetopost",
  description: "Sign up for the Paymetopost creator beta.",
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
