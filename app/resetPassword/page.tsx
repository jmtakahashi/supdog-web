export const metadata = {
  title: "Reset Password",
};

import PasswordResetForm from "@/app/components/PasswordResetForm";

export default function ResetPassword() {
  return (
    <main>
      <PasswordResetForm />
    </main>
  );
}
