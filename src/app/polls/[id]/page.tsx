import { PollView } from "@/components/polls/poll-view";
import { notFound } from "next/navigation";

interface PollPageProps {
  params: {
    id: string;
  };
}

export default function PollPage({ params }: PollPageProps) {
  // TODO: Fetch poll data by ID
  // For now, we'll show a placeholder
  if (!params.id) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <PollView pollId={params.id} />
      </div>
    </div>
  );
}
