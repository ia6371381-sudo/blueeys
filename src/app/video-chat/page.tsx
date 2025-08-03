import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarPlus, Video, History } from "lucide-react";
import Image from "next/image";

const upcomingChats = [
    { id: 1, partner: "Maria S.", language: "Spanish", time: "Tomorrow at 3:00 PM", avatar: "https://placehold.co/100x100.png" },
    { id: 2, partner: "Kenji T.", language: "Japanese", time: "Friday at 10:00 AM", avatar: "https://placehold.co/100x100.png" },
];

const pastRecordings = [
    { id: 1, partner: "Maria S.", language: "Spanish", date: "June 15, 2024", duration: "32min", thumbnail: "https://placehold.co/600x400.png", thumbnailHint: "video call" },
    { id: 2, partner: "Jean-Pierre", language: "French", date: "June 12, 2024", duration: "45min", thumbnail: "https://placehold.co/600x400.png", thumbnailHint: "video call" },
    { id: 3, partner: "Kenji T.", language: "Japanese", date: "June 10, 2024", duration: "28min", thumbnail: "https://placehold.co/600x400.png", thumbnailHint: "video call" },
];

export default function VideoChatPage() {
    return (
        <div className="flex flex-col w-full">
            <PageHeader title="Video Chat">
                <Button>
                    <Video className="mr-2 h-4 w-4" /> Start Instant Call
                </Button>
            </PageHeader>
            <main className="flex-1 p-6">
                <Tabs defaultValue="upcoming">
                    <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
                        <TabsTrigger value="upcoming"><History className="mr-2 h-4 w-4" />Upcoming</TabsTrigger>
                        <TabsTrigger value="schedule"><CalendarPlus className="mr-2 h-4 w-4"/>Schedule</TabsTrigger>
                        <TabsTrigger value="recordings"><Video className="mr-2 h-4 w-4"/>Recordings</TabsTrigger>
                    </TabsList>
                    <TabsContent value="upcoming" className="mt-6">
                         <Card>
                            <CardHeader>
                                <CardTitle>Upcoming Sessions</CardTitle>
                                <CardDescription>Here are your scheduled video chats.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {upcomingChats.map(chat => (
                                    <div key={chat.id} className="flex items-center justify-between p-4 rounded-lg border bg-background">
                                        <div className="flex items-center gap-4">
                                             <Image src={chat.avatar} alt={chat.partner} width={40} height={40} className="rounded-full" data-ai-hint="user avatar" />
                                            <div>
                                                <p className="font-semibold">{chat.partner}</p>
                                                <p className="text-sm text-muted-foreground">{chat.language} Practice</p>
                                            </div>
                                        </div>
                                         <div className="text-right">
                                            <p className="font-medium">{chat.time}</p>
                                            <Button variant="link" className="p-0 h-auto">Join Call</Button>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="schedule" className="mt-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Schedule a New Session</CardTitle>
                                <CardDescription>Pick a date and time that works for you and your partner.</CardDescription>
                            </CardHeader>
                            <CardContent className="flex justify-center">
                                <Calendar
                                    mode="single"
                                    className="rounded-md border"
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="recordings" className="mt-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Past Recordings</CardTitle>
                                <CardDescription>Review your past sessions and AI-generated transcripts.</CardDescription>
                            </CardHeader>
                            <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {pastRecordings.map(rec => (
                                    <Card key={rec.id} className="overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                        <Image src={rec.thumbnail} alt={`Recording with ${rec.partner}`} width={600} height={400} className="object-cover" data-ai-hint={rec.thumbnailHint} />
                                        <CardHeader>
                                            <CardTitle className="font-headline text-lg">With {rec.partner}</CardTitle>
                                            <CardDescription>{rec.date} &middot; {rec.duration}</CardDescription>
                                        </CardHeader>
                                        <CardFooter>
                                            <Button variant="outline" className="w-full">Review & Transcript</Button>
                                        </CardFooter>
                                    </Card>
                                ))}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
}
