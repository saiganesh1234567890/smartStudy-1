import { Navbar } from "@/components/navbar";
import { NotesWorkbench } from "@/components/notes/notes-workbench";

export default function PracticeFromNotesPage() {
  return (
    <main className="app-shell">
      <Navbar />
      <NotesWorkbench mode="practice" />
    </main>
  );
}
