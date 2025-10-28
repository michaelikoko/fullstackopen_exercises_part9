import type { DiaryEntry } from "../types"

interface DiaryEntriesComponent {
  diaryEntries: DiaryEntry[]
}

const DiaryEntriesComponent = ({ diaryEntries }: DiaryEntriesComponent) => {
  return (
    <div>
      <h1>Diary Entries</h1>
      {
        diaryEntries?.map((entry) => (
          <div key={entry.id} className="entry">
            <strong>{entry.date}</strong>
            <div>visibility: {entry.visibility}</div>
            <div>weather: {entry.weather}</div>
            {entry.comment && <div>comment: {entry.comment}</div>}
          </div>
        ))
      }
    </div>
  )

}

export default DiaryEntriesComponent