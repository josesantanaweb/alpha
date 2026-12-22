import { Register } from "@/modules/auth/components";
import { GuestGuard } from "@/modules/auth/components/guest-guard";

export default function RegisterPage() {
  return (
    <GuestGuard>
      <Register />
    </GuestGuard>
  );
}
