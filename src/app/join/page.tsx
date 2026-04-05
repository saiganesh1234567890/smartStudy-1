import { JoinRoomForm } from "@/components/join-room-form";
import { Navbar } from "@/components/navbar";

export default function JoinPage() {
  return (
    <main className="app-shell">
      <Navbar />
      <JoinRoomForm />
    </main>
  );
}
