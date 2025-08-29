"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Calendar, Users, Vote, CheckCircle } from "lucide-react";

interface PollViewProps {
  pollId: string;
}

// Mock data - replace with actual data fetching
const mockPoll = {
  id: "1",
  title: "What's your favorite programming language?",
  description: "A poll to determine the most popular programming language among developers",
  createdAt: "2024-01-15",
  totalVotes: 156,
  isActive: true,
  options: [
    { id: "1", text: "JavaScript", votes: 45, percentage: 28.8 },
    { id: "2", text: "Python", votes: 38, percentage: 24.4 },
    { id: "3", text: "TypeScript", votes: 32, percentage: 20.5 },
    { id: "4", text: "Rust", votes: 25, percentage: 16.0 },
    { id: "5", text: "Go", votes: 16, percentage: 10.3 },
  ],
};

export function PollView({ pollId }: PollViewProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);

  const handleVote = () => {
    if (selectedOption) {
      setHasVoted(true);
      // TODO: Submit vote to backend
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl mb-2">{mockPoll.title}</CardTitle>
              <CardDescription className="text-lg">
                {mockPoll.description}
              </CardDescription>
            </div>
            <Badge variant={mockPoll.isActive ? "default" : "secondary"}>
              {mockPoll.isActive ? "Active" : "Closed"}
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(mockPoll.createdAt).toLocaleDateString()}
            </div>
            <div className="flex items-center gap-1">
              <Vote className="h-4 w-4" />
              {mockPoll.totalVotes} votes
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {!hasVoted && mockPoll.isActive ? (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Select your answer:</h3>
              <div className="space-y-2">
                {mockPoll.options.map((option) => (
                  <div
                    key={option.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedOption === option.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedOption(option.id)}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option.text}</span>
                      {selectedOption === option.id && (
                        <CheckCircle className="h-5 w-5 text-primary" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <Button
                onClick={handleVote}
                disabled={!selectedOption}
                className="w-full"
              >
                Submit Vote
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Results:</h3>
              <div className="space-y-3">
                {mockPoll.options.map((option) => (
                  <div key={option.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{option.text}</span>
                      <span className="text-sm text-muted-foreground">
                        {option.votes} votes ({option.percentage}%)
                      </span>
                    </div>
                    <Progress value={option.percentage} className="h-2" />
                  </div>
                ))}
              </div>
              {hasVoted && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-medium">
                    Thank you for voting!
                  </p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
