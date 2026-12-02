import AuthView from "@/components/auth/AuthView";

export const metadata = {
  title: "Login — FreshCart",
};

export default function LoginPage() {
  return <AuthView initialMode="login" />;
}
