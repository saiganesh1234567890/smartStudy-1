import { Navbar } from "@/components/navbar";
import { NotesWorkbench } from "@/components/notes/notes-workbench";

export default function GenerateNotesPage() {
  return (
    <main className="app-shell">
      <Navbar />
      <NotesWorkbench mode="notes" />
    </main>
  );
}
