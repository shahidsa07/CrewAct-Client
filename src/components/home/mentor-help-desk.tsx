
"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getAiSuggestions } from "@/app/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, ExternalLink, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  query: z.string().min(10, "Please describe your problem in at least 10 characters."),
});

type Suggestion = {
  title: string;
  url: string;
  description: string;
};

export function MentorHelpDesk() {
  const [suggestions, setSuggestions] = useState<Suggestion[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      query: "",
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof formSchema>> = async (data) => {
    setIsLoading(true);
    setSuggestions(null);
    const result = await getAiSuggestions(data.query);

    if (result.error) {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      });
    } else {
      setSuggestions(result.suggestions);
    }
    setIsLoading(false);
  };

  return (
    <section id="help-desk" className="py-20 md:py-32 bg-secondary/50">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            AI-Powered Mentor Help Desk
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Stuck on a problem? Describe your issue and our AI mentor will suggest relevant articles and tutorials to get you unstuck.
          </p>
        </div>

        <Card className="mt-16 max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle>Ask for Help</CardTitle>
            <CardDescription>
              For example: "How do I center a div in CSS?" or "I'm getting a 'cannot read properties of undefined' error in React."
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="query"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="sr-only">Your question</FormLabel>
                      <FormControl>
                        <Input placeholder="Describe your problem here..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Get Suggestions
                </Button>
              </form>
            </Form>

            {isLoading && (
              <div className="mt-8 text-center">
                <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                <p className="mt-2 text-muted-foreground">Finding the best resources for you...</p>
              </div>
            )}
            
            {suggestions && suggestions.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold flex items-center mb-4">
                  <Lightbulb className="h-5 w-5 mr-2 text-yellow-500" />
                  Here are some suggestions:
                </h3>
                <div className="space-y-4">
                  {suggestions.map((suggestion, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:bg-card/80 transition-colors">
                      <a href={suggestion.url} target="_blank" rel="noopener noreferrer" className="group">
                        <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {suggestion.title}
                          <ExternalLink className="inline-block ml-2 h-4 w-4 opacity-50 group-hover:opacity-100" />
                        </h4>
                      </a>
                      <p className="text-sm text-muted-foreground mt-1">{suggestion.description}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-6 text-center">
                  If you're still stuck, a human mentor will be available to help in the full platform.
                </p>
              </div>
            )}

            {suggestions && suggestions.length === 0 && (
                 <div className="mt-8 text-center text-muted-foreground">
                    <p>We couldn't find any specific articles for your query. Try rephrasing your question.</p>
                 </div>
            )}

          </CardContent>
        </Card>
      </div>
    </section>
  );
}
