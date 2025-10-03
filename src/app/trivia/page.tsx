"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { answerTrivia, type AnswerTriviaOutput } from "@/ai/flows/ai-powered-trivia";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Bot, Loader, Sparkles, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const triviaFormSchema = z.object({
  question: z.string().min(10, {
    message: "Your question must be at least 10 characters.",
  }),
});

export default function TriviaPage() {
  const [aiResponse, setAiResponse] = useState<AnswerTriviaOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof triviaFormSchema>>({
    resolver: zodResolver(triviaFormSchema),
    defaultValues: {
      question: "",
    },
  });

  async function onSubmit(values: z.infer<typeof triviaFormSchema>) {
    setIsLoading(true);
    setAiResponse(null);
    try {
      const response = await answerTrivia(values);
      setAiResponse(response);
    } catch (error) {
      console.error("Error fetching trivia answer:", error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to get an answer from the AI. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <Wand2 className="mx-auto h-12 w-12 text-accent mb-4" />
        <h1 className="text-4xl md:text-5xl font-headline font-bold">AI-Powered Trivia</h1>
        <p className="mt-2 text-muted-foreground md:text-lg">
          Have a question about the Iron Man universe? Ask our specialized AI, powered by Stark-level intelligence.
        </p>
      </div>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline">Ask a Question</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="question"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="e.g., What material is the Mark I armor made of?"
                        {...field}
                        disabled={isLoading}
                        className="text-base"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full font-bold bg-accent text-accent-foreground hover:bg-accent/90">
                {isLoading ? (
                  <>
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                    Thinking...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get Answer
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
         <div className="grid md:grid-cols-2 gap-6 mt-8 max-w-5xl mx-auto animate-pulse">
            <Card>
                <CardHeader>
                    <div className="h-6 w-1/3 bg-muted rounded"></div>
                </CardHeader>
                <CardContent className="space-y-2">
                    <div className="h-4 bg-muted rounded"></div>
                    <div className="h-4 w-5/6 bg-muted rounded"></div>
                    <div className="h-4 w-4/6 bg-muted rounded"></div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <div className="h-6 w-1/3 bg-muted rounded"></div>
                </CardHeader>
                <CardContent className="space-y-2">
                    <div className="h-4 bg-muted rounded"></div>
                    <div className="h-4 w-5/6 bg-muted rounded"></div>
                </CardContent>
            </Card>
        </div>
      )}

      {aiResponse && (
        <div className="mt-8 max-w-5xl mx-auto animate-in fade-in duration-500">
          <h2 className="text-2xl font-headline font-bold text-center mb-6">AI Response</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-green-500/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-green-400">
                  <Bot />
                  Answer
                </CardTitle>
              </CardHeader>
              <CardContent className="text-lg">
                <p>{aiResponse.answer}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                  Reasoning
                </CardTitle>
              </CardHeader>
              <CardContent className="prose prose-invert prose-p:text-muted-foreground">
                <p>{aiResponse.reasoning}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
