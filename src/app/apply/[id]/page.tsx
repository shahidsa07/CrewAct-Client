
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function ApplyPage({ params }: { params: { id: string } }) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  // Here you would fetch project details and handle payment logic
  const projectId = params.id;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-12 md:py-20">
        <div className="container">
          <Card className="mx-auto max-w-lg">
            <CardHeader>
              <CardTitle>Application for Project {projectId}</CardTitle>
              <CardDescription>
                Complete your payment to join the project.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="mb-6">This is where the payment form or Stripe integration would go.</p>
              <Button size="lg">Proceed to Payment</Button>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
