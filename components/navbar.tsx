"use client";
import { LogoPNG } from "@/assets";
import { navItems } from "@/constants";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";

export function Navbar() {
  const { isSignedIn, user } = useUser();
  const pathName = usePathname();
  return (
    <header className="fixed z-50 w-full bg-(--bg-primary)">
      <div className="wrapper navbar-height flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-0.5">
          <Image src={LogoPNG} alt="Bookfied" width={42} height={26} />
          <span className="logo-text">ThesisTalk</span>
        </Link>

        <nav className="flex w-fit items-center gap-7.5">
          {navItems.map(({ label, href }) => {
            const isActive = pathName === href || (href !== "/" && pathName.startsWith(href));

            return (
              <Link
                href={href}
                key={label}
                className={cn(
                  "nav-link-base",
                  isActive ? "nav-link-active" : "text-black hover:opacity-70",
                )}
              >
                {label}
              </Link>
            );
          })}

          <div className="flex items-center gap-7.5">
            {isSignedIn ? (
              <div className="nav-user-link">
                <UserButton />
                {user?.firstName && (
                  <Link href="/subscriptions" className="nav-user-name">
                    {user.firstName}
                  </Link>
                )}
              </div>
            ) : (
              <SignInButton mode="modal" />
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
