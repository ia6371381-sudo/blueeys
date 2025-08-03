import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Award, Medal, Swords, Target } from "lucide-react";

const challenges = [
    { id: 1, title: "The 7-Day Streak", description: "Practice for 7 days in a row.", progress: 71, icon: <Medal className="text-yellow-500" /> },
    { id: 2, title: "Partner Up", description: "Have your first video call with a new partner.", progress: 100, icon: <Swords className="text-blue-500" /> },
    { id: 3, title: "30-Minute Conversation", description: "Hold a conversation for 30 minutes in your target language.", progress: 45, icon: <Target className="text-green-500" /> },
    { id: 4, title: "Community Helper", description: "Reply to 5 posts in the community forum.", progress: 20, icon: <Award className="text-red-500" /> },
];

const leaderboard = [
    { rank: 1, user: "Elena V.", points: 2450, avatar: "https://placehold.co/100x100.png" },
    { rank: 2, user: "John D.", points: 2310, avatar: "https://placehold.co/100x100.png" },
    { rank: 3, user: "Aisha K.", points: 2180, avatar: "https://placehold.co/100x100.png" },
    { rank: 4, user: "You", points: 1950, avatar: "https://placehold.co/100x100.png" },
    { rank: 5, user: "Liam C.", points: 1890, avatar: "https://placehold.co/100x100.png" },
    { rank: 6, user: "Sofia P.", points: 1760, avatar: "https://placehold.co/100x100.png" },
];

export default function ChallengesPage() {
    return (
        <div className="flex flex-col w-full">
            <PageHeader
                title="Challenges & Leaderboard"
                description="Stay motivated, earn badges, and climb the ranks!"
            />
            <main className="flex-1 p-6">
                <Tabs defaultValue="challenges">
                    <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
                        <TabsTrigger value="challenges"><Target className="mr-2 h-4 w-4" />Challenges</TabsTrigger>
                        <TabsTrigger value="leaderboard"><Award className="mr-2 h-4 w-4" />Leaderboard</TabsTrigger>
                    </TabsList>

                    <TabsContent value="challenges" className="mt-6">
                        <div className="grid gap-6 md:grid-cols-2">
                            {challenges.map(challenge => (
                                <Card key={challenge.id} className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                    <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                                        <div className="p-3 bg-muted rounded-full">{challenge.icon}</div>
                                        <div>
                                            <CardTitle>{challenge.title}</CardTitle>
                                            <CardDescription>{challenge.description}</CardDescription>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <Progress value={challenge.progress} className="h-2" />
                                    </CardContent>
                                    <CardFooter>
                                        <p className="text-sm text-muted-foreground">{challenge.progress}% complete</p>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>
                    <TabsContent value="leaderboard" className="mt-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Weekly Leaderboard</CardTitle>
                                <CardDescription>See who's at the top this week.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[50px]">Rank</TableHead>
                                            <TableHead>User</TableHead>
                                            <TableHead className="text-right">Points</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {leaderboard.map(entry => (
                                            <TableRow key={entry.rank} className={entry.user === "You" ? "bg-accent/50" : ""}>
                                                <TableCell className="font-bold text-lg">{entry.rank}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-3">
                                                        <Avatar>
                                                            <AvatarImage src={entry.avatar} data-ai-hint="user avatar" />
                                                            <AvatarFallback>{entry.user.charAt(0)}</AvatarFallback>
                                                        </Avatar>
                                                        <span className="font-medium">{entry.user}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-right font-semibold">{entry.points}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
}
