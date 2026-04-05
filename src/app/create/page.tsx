import { Navbar } from "@/components/navbar";
import { CreateRoomForm } from "@/components/create-room-form";

export default function CreateDuelPage() {
  return (
    <main className="app-shell">
      <Navbar />
      <CreateRoomForm />
    </main>
  );
}
