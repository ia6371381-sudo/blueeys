"use client";

import * as React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Sparkles, BookCopy, MessageSquareQuote, Volume2, Play } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { generatePracticePrompts, GeneratePracticePromptsOutput } from "@/ai/flows/ai-generate-practice-prompts";
import { textToSpeech } from "@/ai/flows/ai-text-to-speech";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  language: z.string().min(1, "Please select a language."),
  skillLevel: z.string().min(1, "Please select your skill level."),
  interests: z.string().min(2, "Please enter at least one interest to personalize your prompts."),
});

export default function PracticePage() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [results, setResults] = React.useState<GeneratePracticePromptsOutput | null>(null);
  const [audioStates, setAudioStates] = React.useState<Record<string, {loading: boolean, audio?: HTMLAudioElement}>>({});
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      language: "",
      skillLevel: "",
      interests: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResults(null);
    try {
      const response = await generatePracticePrompts(values);
      setResults(response);
    } catch (error) {
      console.error("Failed to generate prompts:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate practice materials. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handlePlayAudio = async (text: string, index: number) => {
    const key = `prompt-${index}`;
    // Stop any currently playing audio
    Object.values(audioStates).forEach(state => state.audio?.pause());

    setAudioStates(prev => ({...prev, [key]: { loading: true }}));
    try {
        const { media } = await textToSpeech(text);
        const audio = new Audio(media);
        setAudioStates(prev => ({...prev, [key]: { loading: false, audio }}));
        audio.play();
        audio.onended = () => {
             setAudioStates(prev => ({...prev, [key]: { loading: false, audio: undefined }}));
        }
    } catch (error) {
        console.error("Failed to play audio:", error);
        setAudioStates(prev => ({...prev, [key]: { loading: false }}));
        toast({
          variant: "destructive",
          title: "Audio Error",
          description: "Could not play the audio for this prompt.",
        });
    }
  };
  
  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="Personalized Practice"
        description="Generate custom prompts and exercises based on your interests."
      />
      <main className="flex-1 p-6 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4 lg:col-span-3">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Generator</CardTitle>
              <CardDescription>Customize your practice session.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Language</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select a language" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Spanish">Spanish</SelectItem>
                            <SelectItem value="French">French</SelectItem>
                            <SelectItem value="German">German</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="skillLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Skill Level</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select your level" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Beginner">Beginner</SelectItem>
                            <SelectItem value="Intermediate">Intermediate</SelectItem>
                            <SelectItem value="Advanced">Advanced</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="interests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Topics of Interest</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., technology, history" {...field} />
                        </FormControl>
                         <FormDescription>Separate topics with a comma.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Generate
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-8 lg:col-span-9">
            {isLoading && <ResultsSkeleton />}
            {results && (
                <div className="space-y-8">
                     <Card>
                        <CardHeader>
                           <CardTitle className="flex items-center gap-2"><MessageSquareQuote /> Conversation Prompts</CardTitle>
                           <CardDescription>Use these topics to start a conversation with your partner. Click the speaker to hear the prompt.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Accordion type="single" collapsible className="w-full">
                                {results.prompts.map((prompt, index) => {
                                    const key = `prompt-${index}`;
                                    const state = audioStates[key] || { loading: false };
                                    return (
                                        <AccordionItem value={`item-${index}`} key={index}>
                                            <div className="flex items-center w-full">
                                                <AccordionTrigger className="flex-1">Prompt {index + 1}</AccordionTrigger>
                                                <Button 
                                                    variant="ghost" 
                                                    size="icon" 
                                                    onClick={() => handlePlayAudio(prompt, index)} 
                                                    disabled={state.loading}
                                                    className="ml-2"
                                                >
                                                    {state.loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Volume2 className="h-4 w-4" />}
                                                    <span className="sr-only">Listen to prompt</span>
                                                </Button>
                                            </div>
                                            <AccordionContent className="text-base">
                                                {prompt}
                                            </AccordionContent>
                                        </AccordionItem>
                                    )
                                })}
                            </Accordion>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                           <CardTitle className="flex items-center gap-2"><BookCopy /> Exercises</CardTitle>
                           <CardDescription>Practice your skills with these exercises.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-4">
                                {results.exercises.map((exercise, index) => (
                                     <li key={index} className="p-4 bg-background rounded-lg border">
                                        <p>{exercise}</p>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            )}
             {!isLoading && !results && (
                <div className="text-center text-muted-foreground py-20 flex flex-col items-center justify-center h-full">
                    <Sparkles className="mx-auto h-12 w-12 mb-4" />
                    <h3 className="font-headline text-xl">Ready to practice?</h3>
                    <p>Fill out the form to generate your custom materials.</p>
                </div>
            )}
        </div>
      </main>
    </div>
  );
}

function ResultsSkeleton() {
    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-4 w-64" />
                </CardHeader>
                <CardContent className="space-y-2">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-4 w-56" />
                </CardHeader>
                <CardContent className="space-y-2">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                </CardContent>
            </Card>
        </div>
    )
}
