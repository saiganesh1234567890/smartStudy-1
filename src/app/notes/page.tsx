import { Navbar } from "@/components/navbar";
import { NotesWorkbench } from "@/components/notes/notes-workbench";

export default function NotesPage() {
  return (
    <main className="app-shell">
      <Navbar />
      <NotesWorkbench mode="notes" />
    </main>
  );
}
