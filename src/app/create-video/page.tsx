"use client";

import * as React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Clapperboard, Film } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { generateVideo } from "@/ai/flows/ai-generate-video";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  prompt: z.string().min(10, "Please enter a prompt of at least 10 characters."),
});

export default function CreateVideoPage() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [videoUri, setVideoUri] = React.useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setVideoUri(null);
    try {
      const response = await generateVideo(values);
      setVideoUri(response.videoDataUri);
    } catch (error) {
      console.error("Failed to generate video:", error);
      toast({
        variant: "destructive",
        title: "Video Generation Error",
        description: "Failed to generate video. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="Create a Video"
        description="Generate a short video from a text prompt using AI."
      />
      <main className="flex-1 p-6 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4 lg:col-span-3">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Video Prompt</CardTitle>
              <CardDescription>Describe the video you want to create.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="prompt"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Prompt</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="e.g., A majestic dragon soaring over a mystical forest at dawn."
                            className="min-h-[120px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Clapperboard className="mr-2 h-4 w-4" />}
                    Generate Video
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-8 lg:col-span-9">
            <Card>
                <CardHeader>
                    <CardTitle>Generated Video</CardTitle>
                    <CardDescription>Your generated video will appear below. Generation can take up to a minute.</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center aspect-video bg-muted/50 rounded-lg">
                    {isLoading && (
                        <div className="flex flex-col items-center gap-4 text-muted-foreground">
                            <Loader2 className="h-10 w-10 animate-spin" />
                            <p>Generating your masterpiece...</p>
                        </div>
                    )}
                    {!isLoading && videoUri && (
                         <video controls autoPlay className="w-full h-full rounded-md">
                            <source src={videoUri} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    )}
                    {!isLoading && !videoUri && (
                        <div className="text-center text-muted-foreground">
                            <Film className="mx-auto h-12 w-12 mb-4" />
                            <h3 className="font-headline text-xl">Your video awaits</h3>
                            <p>Enter a prompt and click generate.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
