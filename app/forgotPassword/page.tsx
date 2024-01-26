export const metadata = {
  title: "Forgot Password",
};

import SendLoginLinkEmailForm from "@/app/components/SendLoginLinkEmailForm";

export default function ForgotPassword() {
  return (
    <main>
      <SendLoginLinkEmailForm />
    </main>
  );
}
