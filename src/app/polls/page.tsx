import { PollsList } from "@/components/polls/polls-list";
import { CreatePollButton } from "@/components/polls/create-poll-button";

export default function PollsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Polls</h1>
        <CreatePollButton />
      </div>
      <PollsList />
    </div>
  );
}
