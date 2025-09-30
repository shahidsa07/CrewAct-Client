
import Link from "next/link";
import { Logo } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { getSession } from "@/lib/session";
import { UserNav } from "@/components/layout/user-nav";

export async function Header() {
  const session = await getSession();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">
              SkillSprint
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/projects" className="text-muted-foreground transition-colors hover:text-foreground">Projects</Link>
            <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">Cohorts</Link>
            <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">Community</Link>
            <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">Resources</Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end">
           <nav className="flex items-center gap-2">
            {session ? (
              <UserNav user={session.user} />
            ) : (
              <>
                <Button variant="outline" asChild>
                  <Link href="/login">Join Waitlist</Link>
                </Button>
              </>
            )}
            {
              session && <UserNav user={session.user} />
            }
          </nav>
        </div>
      </div>
    </header>
  );
}
