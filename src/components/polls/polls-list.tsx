"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Vote } from "lucide-react";
import Link from "next/link";

// Mock data - replace with actual data fetching
const mockPolls = [
  {
    id: "1",
    title: "What's your favorite programming language?",
    description: "A poll to determine the most popular programming language among developers",
    createdAt: "2024-01-15",
    totalVotes: 156,
    isActive: true,
  },
  {
    id: "2",
    title: "Best framework for web development",
    description: "Which framework do you prefer for building modern web applications?",
    createdAt: "2024-01-14",
    totalVotes: 89,
    isActive: true,
  },
  {
    id: "3",
    title: "Preferred database system",
    description: "What database system do you use most often?",
    createdAt: "2024-01-13",
    totalVotes: 234,
    isActive: false,
  },
];

export function PollsList() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {mockPolls.map((poll) => (
        <Card key={poll.id} className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex justify-between items-start">
              <CardTitle className="line-clamp-2">{poll.title}</CardTitle>
              <Badge variant={poll.isActive ? "default" : "secondary"}>
                {poll.isActive ? "Active" : "Closed"}
              </Badge>
            </div>
            <CardDescription className="line-clamp-2">
              {poll.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(poll.createdAt).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-1">
                <Vote className="h-4 w-4" />
                {poll.totalVotes} votes
              </div>
            </div>
            <Link href={`/polls/${poll.id}`}>
              <Button className="w-full">
                {poll.isActive ? "Vote Now" : "View Results"}
              </Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
