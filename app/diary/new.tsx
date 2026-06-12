import { DiaryForm } from "@/components/DiaryForm";
import { createDiaryEntry } from "@/lib/dreamDiary";

export default function NewDiaryScreen() {
  return (
    <DiaryForm
      onSave={async (input) => {
        await createDiaryEntry(input);
      }}
    />
  );
}
