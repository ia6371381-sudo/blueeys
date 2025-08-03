import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MessageSquarePlus, Search } from "lucide-react";

const forumThreads = [
    { id: 1, title: "Tips for overcoming fear of speaking?", author: "Anna L.", replies: 24, lastReply: "2h ago", avatar: "https://placehold.co/100x100.png" },
    { id: 2, title: "Best resources for learning Spanish grammar", author: "Carlos G.", replies: 15, lastReply: "5h ago", avatar: "https://placehold.co/100x100.png" },
    { id: 3, title: "Share your favorite French movies!", author: "Sophie B.", replies: 42, lastReply: "1d ago", avatar: "https://placehold.co/100x100.png" },
    { id: 4, title: "Looking for a Japanese practice partner (Beginner)", author: "Yuki T.", replies: 8, lastReply: "2d ago", avatar: "https://placehold.co/100x100.png" },
    { id: 5, title: "How to stay motivated when learning gets tough", author: "David P.", replies: 31, lastReply: "3d ago", avatar: "https://placehold.co/100x100.png" },
];

export default function CommunityPage() {
    return (
        <div className="flex flex-col w-full">
            <PageHeader title="Community Forum" description="Ask questions, share resources, and connect with learners.">
                <Button>
                    <MessageSquarePlus className="mr-2 h-4 w-4"/> New Post
                </Button>
            </PageHeader>
            <main className="flex-1 p-6">
                 <Card>
                    <CardHeader>
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div>
                                <CardTitle>Discussions</CardTitle>
                                <CardDescription>Browse the latest topics from the community.</CardDescription>
                            </div>
                             <div className="relative w-full md:w-64">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Search topics..." className="pl-8" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[60%]">Topic</TableHead>
                                    <TableHead className="text-center hidden md:table-cell">Replies</TableHead>
                                    <TableHead className="text-right">Last Reply</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {forumThreads.map(thread => (
                                    <TableRow key={thread.id} className="cursor-pointer hover:bg-muted/50">
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="hidden sm:flex">
                                                    <AvatarImage src={thread.avatar} data-ai-hint="user avatar" />
                                                    <AvatarFallback>{thread.author.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium">{thread.title}</p>
                                                    <p className="text-sm text-muted-foreground">by {thread.author}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center hidden md:table-cell">{thread.replies}</TableCell>
                                        <TableCell className="text-right">{thread.lastReply}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
