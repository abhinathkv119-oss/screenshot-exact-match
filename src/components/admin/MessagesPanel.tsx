import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Inbox, Mail, MailOpen, Phone } from "lucide-react";
import { toast } from "sonner";

import { Chip } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { ContactMessage } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { ConfirmDelete, errorMessage, Panel } from "./shared";

const messagesQuery = {
  queryKey: ["admin", "messages"],
  queryFn: async (): Promise<ContactMessage[]> => {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    return data;
  },
};

export function MessagesPanel() {
  const { data: messages } = useSuspenseQuery(messagesQuery);
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["admin", "messages"] });

  const setRead = useMutation({
    mutationFn: async ({ id, read }: { id: string; read: boolean }) => {
      const { error } = await supabase.from("contact_messages").update({ is_read: read }).eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: refresh,
    onError: (error) => toast.error(errorMessage(error)),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("contact_messages").delete().eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: async () => {
      await refresh();
      toast.success("Message deleted.");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  const unread = messages.filter((message) => !message.is_read && !message.flagged_spam).length;

  return (
    <Panel
      title="Messages"
      description={
        messages.length === 0
          ? "Messages sent from your contact form appear here, newest first."
          : `${messages.length} ${messages.length === 1 ? "message" : "messages"}, ${unread} unread. Showing the latest 200.`
      }
    >
      {messages.length === 0 ? (
        <div className="grid place-items-center gap-3 rounded-xl border border-dashed border-border py-14 text-center">
          <Inbox aria-hidden="true" className="size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No messages yet.</p>
        </div>
      ) : (
        <ul className="grid gap-4">
          {messages.map((message) => (
            <li
              key={message.id}
              className={cn(
                "rounded-xl border p-5",
                message.is_read ? "border-border bg-background/40" : "border-primary/40 bg-primary/5",
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="mr-auto min-w-0 text-base font-bold">{message.subject}</h3>
                {message.flagged_spam ? <Chip tone="highlight">Possible spam</Chip> : null}
                {!message.is_read ? <Chip tone="cyan">New</Chip> : null}
              </div>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-soft">
                <span className="font-semibold">{message.full_name}</span>
                <a href={`mailto:${message.email}`} className="inline-flex items-center gap-1.5 underline underline-offset-4">
                  <Mail aria-hidden="true" className="size-3.5" />
                  {message.email}
                </a>
                {message.phone ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Phone aria-hidden="true" className="size-3.5" />
                    {message.phone}
                  </span>
                ) : null}
                <time dateTime={message.created_at} className="text-muted-foreground">
                  {new Date(message.created_at).toLocaleString()}
                </time>
              </p>
              <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-soft">
                {message.message}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="glass"
                  size="sm"
                  disabled={setRead.isPending}
                  onClick={() => setRead.mutate({ id: message.id, read: !message.is_read })}
                >
                  <MailOpen />
                  {message.is_read ? "Mark as unread" : "Mark as read"}
                </Button>
                <ConfirmDelete
                  label="Delete"
                  title="Delete this message?"
                  description={`The message from ${message.full_name} will be removed for good.`}
                  disabled={remove.isPending}
                  onConfirm={() => remove.mutate(message.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
