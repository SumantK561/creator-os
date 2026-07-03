"use client";

import { loginWithGoogle } from "@/firebase/auth";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <Button
        onClick={async () => {
          await loginWithGoogle();
        }}
      >
        Continue with Google
      </Button>
    </main>
  );
}