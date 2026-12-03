"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RegisterRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/login?mode=register");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#FBFBFD] flex items-center justify-center text-[#6E6E73] text-xs">
      <span>Redirecting to Student Registration Portal...</span>
    </div>
  );
}
