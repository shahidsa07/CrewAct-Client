
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GitPullRequest, CheckCircle } from "lucide-react";

export function CodeReviewSim() {
  return (
    <section id="code-review" className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Master the Art of Code Review
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Learn how to give and receive constructive feedback on code. Our simulated pull requests help you build empathy and improve your coding standards.
          </p>
        </div>

        <Card className="mt-16 max-w-4xl mx-auto">
          <CardHeader>
            <div className="flex items-center gap-4">
              <GitPullRequest className="h-8 w-8 text-green-600" />
              <div>
                <CardTitle>feat: Add user authentication flow</CardTitle>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-green-600">Open</span> by <span className="font-semibold">alex-dev</span> wants to merge 3 commits into <code className="bg-muted px-1 rounded-sm">main</code> from <code className="bg-muted px-1 rounded-sm">feat/auth</code>
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 border-t pt-6">
            <div className="flex gap-4">
              <Avatar>
                <AvatarImage src="https://picsum.photos/seed/avatar1/40/40" alt="Mentor avatar" />
                <AvatarFallback>CM</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="border rounded-lg">
                  <div className="bg-muted px-4 py-2 border-b">
                    <p className="text-sm font-semibold">carla-mentor left a comment</p>
                  </div>
                  <div className="p-4 space-y-2">
                    <p>Great work on the overall structure, Alex! One suggestion: let's move the JWT signing logic into a separate utility function to keep the controller clean. It will also make it easier to test.</p>
                    <p>What do you think?</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
               <Avatar>
                <AvatarImage src="https://picsum.photos/seed/avatar2/40/40" alt="Student avatar" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="border rounded-lg">
                  <div className="bg-muted px-4 py-2 border-b">
                    <p className="text-sm font-semibold">alex-dev replied</p>
                  </div>
                  <div className="p-4">
                    <p>That's a great point, Carla! I've refactored it into `utils/auth.ts`. It does look much cleaner now. Thanks for the feedback!</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-green-600 border-t pt-6">
                <CheckCircle className="h-8 w-8"/>
                <div>
                    <h3 className="font-semibold">Merge checks passed</h3>
                    <p className="text-sm text-muted-foreground">All checks have passed. Ready to merge.</p>
                </div>
            </div>

          </CardContent>
        </Card>
      </div>
    </section>
  );
}
