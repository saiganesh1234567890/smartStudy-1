import { Navbar } from "@/components/navbar";
import { SavedQuestionsPage } from "@/components/saved-questions-page";

export default function SavedPage() {
  return (
    <main className="app-shell">
      <Navbar />
      <SavedQuestionsPage />
    </main>
  );
}
