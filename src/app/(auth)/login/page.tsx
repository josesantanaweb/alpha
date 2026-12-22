import { Login } from "@/modules/auth/components";
import { GuestGuard } from "@/modules/auth/components/guest-guard";

export default function LoginPage() {
  return (
    <GuestGuard>
      <Login />
    </GuestGuard>
  );
}
