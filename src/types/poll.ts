export interface Poll {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  totalVotes: number;
  createdBy?: string;
  options: PollOption[];
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
  percentage: number;
}

export interface CreatePollData {
  title: string;
  description?: string;
  options: string[];
}

export interface VoteData {
  pollId: string;
  optionId: string;
}
