import { getAdminChatSessions } from "@/actions/message.actions";
import { MessageSquare } from "lucide-react";
import { AdminChatView } from "./AdminChatView";

export default async function MessagesPage() {
  const sessions = await getAdminChatSessions();

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <MessageSquare className="text-brand w-8 h-8" />
          Live Inbox Connections
        </h1>
      </div>

      <AdminChatView initialSessions={sessions} />
    </div>
  );
}
