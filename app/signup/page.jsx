import AuthView from "@/components/auth/AuthView";

export const metadata = {
  title: "Sign Up — FreshCart",
};

export default function SignupPage() {
  return <AuthView initialMode="signup" />;
}
