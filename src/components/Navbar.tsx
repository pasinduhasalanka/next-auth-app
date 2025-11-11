"use client";

import Link from "next/link";
import AuthButton from "./AuthButton";

export default function Navbar() {
  return (
    <nav className="flex justify-between p-4 bg-gray-100">
      <div>
        <Link href="/">Home</Link>
        <Link href="/dashboard" className="ml-4">Dashboard</Link>
      </div>
      <AuthButton />
    </nav>
  );
}
