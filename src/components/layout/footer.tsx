
import Link from "next/link";
import { Logo } from "@/components/icons";
import { Facebook, Twitter, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t" style={{ backgroundColor: '#0F1D24' }}>
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <h1 className="max-w-lg text-xl font-semibold tracking-tight text-foreground xl:text-2xl">
              SkillSprint
            </h1>
            <p className="mt-4 text-sm text-muted-foreground">
              © {new Date().getFullYear()} SkillSprint. All rights reserved.
            </p>
          </div>

          <div>
            <p className="font-semibold text-foreground">Navigation</p>
            <div className="mt-5 flex flex-col items-start space-y-2">
              <Link href="#" className="text-muted-foreground transition-colors duration-300 hover:text-foreground">About</Link>
              <Link href="#" className="text-muted-foreground transition-colors duration-300 hover:text-foreground">Contact</Link>
              <Link href="#" className="text-muted-foreground transition-colors duration-300 hover:text-foreground">Privacy Policy</Link>
              <Link href="#" className="text-muted-foreground transition-colors duration-300 hover:text-foreground">Terms of Service</Link>
            </div>
          </div>

          <div>
            <p className="font-semibold text-foreground">Follow Us</p>
            <div className="mt-5 flex items-start space-x-4">
              <Link href="#" className="text-muted-foreground transition-colors duration-300 hover:text-foreground">
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-muted-foreground transition-colors duration-300 hover:text-foreground">
                <Twitter className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-muted-foreground transition-colors duration-300 hover:text-foreground">
                <Github className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
