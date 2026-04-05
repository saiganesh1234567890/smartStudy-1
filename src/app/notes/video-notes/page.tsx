import { Navbar } from "@/components/navbar";
import { NotesWorkbench } from "@/components/notes/notes-workbench";

export default function VideoNotesPage() {
  return (
    <main className="app-shell">
      <Navbar />
      <NotesWorkbench mode="video" />
    </main>
  );
}
