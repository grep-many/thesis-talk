"use client";
import { LogoPNG } from "@/assets";
import { navItems } from "@/constants";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";

export function Navbar() {
  const user = {
    firstName: "Adi",
  };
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
            <Show when="signed-out">
              <SignInButton mode="modal" />
            </Show>
            <Show when="signed-in">
              <div className="nav-user-link">
                <UserButton />
                {user?.firstName && (
                  <Link href="/subscriptions" className="nav-user-name">
                    {user.firstName}
                  </Link>
                )}
              </div>
            </Show>
          </div>
        </nav>
      </div>
    </header>
  );
}
