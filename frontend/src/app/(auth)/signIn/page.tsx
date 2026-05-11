// app/sign-in/page.tsx  (Server Component — no "use client")
import SignInForm from "./SignInForm";
export const metadata = {
    title: "Sign In · LET'S GO!",
};

export default function SignInPage() {
    return <SignInForm />;
}
