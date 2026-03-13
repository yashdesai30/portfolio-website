import ConversationEngine from "@/components/ConversationEngine";

export const metadata = {
  title: "Yash Desai | Interactive Portfolio",
  description: "Software Engineer portfolio resembling a modern chat application.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <ConversationEngine />
    </main>
  );
}
