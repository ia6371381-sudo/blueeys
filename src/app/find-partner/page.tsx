"use client";

import * as React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Star, UserCheck, Languages, BrainCircuit } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { suggestLanguagePartners, LanguagePartnerMatchOutput } from "@/ai/flows/ai-language-partner-match";

const formSchema = z.object({
  userLanguage: z.string().min(1, "Please select a language."),
  userProficiency: z.string().min(1, "Please select your proficiency."),
  userInterests: z.string().min(2, "Please enter at least one interest."),
  userExperience: z.string().min(10, "Please describe your experience briefly."),
});

type Partner = LanguagePartnerMatchOutput['suggestedPartners'][0];

export default function FindPartnerPage() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [results, setResults] = React.useState<LanguagePartnerMatchOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userLanguage: "",
      userProficiency: "",
      userInterests: "",
      userExperience: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResults(null);
    try {
      const response = await suggestLanguagePartners(values);
      setResults(response);
    } catch (error) {
      console.error("Failed to find partners:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="Find a Language Partner"
        description="Our AI will match you with the best partners based on your profile."
      />
      <main className="flex-1 p-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4 xl:col-span-3">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Matching Criteria</CardTitle>
              <CardDescription>Fill out your preferences below.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="userLanguage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Language I'm Learning</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select a language" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Spanish">Spanish</SelectItem>
                            <SelectItem value="French">French</SelectItem>
                            <SelectItem value="German">German</SelectItem>
                            <SelectItem value="Japanese">Japanese</SelectItem>
                            <SelectItem value="Mandarin Chinese">Mandarin Chinese</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="userProficiency"
                    render={({ field }) => (
                       <FormItem>
                        <FormLabel>My Proficiency</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select a level" /></SelectTrigger>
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
                    name="userInterests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>My Interests</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., travel, cooking, tech" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="userExperience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>My Experience</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Describe your language learning journey..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserCheck className="mr-2 h-4 w-4" />}
                    Find My Match
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-8 xl:col-span-9">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {isLoading && Array.from({ length: 6 }).map((_, i) => <PartnerCardSkeleton key={i} />)}
            {results?.suggestedPartners.map((partner) => <PartnerCard key={partner.partnerId} partner={partner} />)}
            {!isLoading && !results && (
                <div className="md:col-span-2 xl:col-span-3 text-center text-muted-foreground py-20">
                    <Languages className="mx-auto h-12 w-12 mb-4" />
                    <h3 className="font-headline text-xl">Your future language partners await!</h3>
                    <p>Fill out the form to get started.</p>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function PartnerCard({ partner }: { partner: Partner }) {
  const interests = partner.partnerInterests.split(',').map(i => i.trim());
  return (
    <Card className="flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="font-headline text-xl">{partner.partnerId}</CardTitle>
            <CardDescription>{partner.partnerLanguage} ({partner.partnerProficiency})</CardDescription>
          </div>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
            {partner.matchScore.toFixed(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div>
          <h4 className="font-semibold text-sm mb-2">Reason for match:</h4>
          <p className="text-sm text-muted-foreground flex items-start gap-2">
            <BrainCircuit className="h-4 w-4 mt-1 shrink-0 text-primary" />
            <span>{partner.reason}</span>
          </p>
        </div>
        <div>
            <h4 className="font-semibold text-sm mb-2">Interests:</h4>
            <div className="flex flex-wrap gap-2">
                {interests.map(interest => <Badge key={interest} variant="outline">{interest}</Badge>)}
            </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Connect</Button>
      </CardFooter>
    </Card>
  );
}

function PartnerCardSkeleton() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <Skeleton className="h-6 w-24 mb-2" />
            <Skeleton className="h-4 w-32" />
          </div>
          <Skeleton className="h-6 w-12" />
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
         <div>
          <Skeleton className="h-4 w-20 mb-2" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div>
            <Skeleton className="h-4 w-20 mb-2" />
            <div className="flex flex-wrap gap-2">
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-12" />
            </div>
        </div>
      </CardContent>
      <CardFooter>
        <Skeleton className="h-10 w-full" />
      </CardFooter>
    </Card>
  );
}
