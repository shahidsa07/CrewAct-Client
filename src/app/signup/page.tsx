
import { SignupForm } from "@/components/auth/signup-form";
import { getTechStack } from "@/app/actions";

export default async function SignupPage() {
  const technologies = await getTechStack();
  return <SignupForm technologies={technologies} />;
}
