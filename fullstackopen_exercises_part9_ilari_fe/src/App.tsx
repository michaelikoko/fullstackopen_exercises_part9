import React, { useEffect, useState } from "react"
import { type NewDiaryEntry, type DiaryEntry, type Visibility, type Weather, visibilityTypes, weatherTypes } from "./types"
import { createNewDiary, getAllDiaries } from "./diaryService"
import DiaryEntriesComponent from "./components/DiaryEntriesComponent"
import { isAxiosError } from "axios"


const App = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([])
  const [date, setDate] = useState('')
  const [visibility, setVisibility] = useState<Visibility>('great')
  const [weather, setWeather] = useState<Weather>('sunny')
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')

  function isVisibilityType(value: string): value is Visibility {
    return (visibilityTypes as readonly string[]).includes(value)
  }

  function isWeatherType(value: string): value is Weather {
    return (weatherTypes as readonly string[]).includes(value)
  }

  const handleVisibilityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    if (isVisibilityType(value)) {
      setVisibility(value);
    }

  }

  const handleWeatherChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    if (isWeatherType(value)) {
      setWeather(value);
    }
  }

  useEffect(() => {
    getAllDiaries().then(data => {
      setDiaries(data)
    })
  })

  const createDiary = (event: React.SyntheticEvent) => {
    event.preventDefault()
    const diaryToAdd: NewDiaryEntry = {
      date: date,
      visibility: visibility,
      weather: weather,
      comment: comment
    }
    console.log(diaryToAdd);
    createNewDiary(diaryToAdd).then(data => {
      setError('')
      setDiaries(prevDiaries => {
        return {
          ...prevDiaries,
          data
        }
      })
    }).catch(error => {
      if (isAxiosError(error)) {
        // console.log(error.response.data.error[0].message)
        setError('Invalid input field')
      }
    })
  }

  return (
    <div>
      <h1>Add new entry</h1>
      {
        error && (
          <div className="error">{error}</div>
        )
      }
      <form onSubmit={createDiary}>
        <p>
          <label htmlFor="date">Date:</label>
          <input id="date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </p>
        <div>
          <fieldset>
            <legend>Visibility: </legend>
            {
              visibilityTypes.map((visibilityType) => {
                return (
                  <div key={visibilityType}>
                    <input type="radio" id={visibilityType} value={visibilityType} onChange={handleVisibilityChange} checked={visibility === visibilityType} />
                    <label htmlFor={visibilityType}>{visibilityType}</label>
                  </div>
                )
              })
            }
          </fieldset>
        </div>
        <div>
          <fieldset>
            <legend>Weather: </legend>
            {
              weatherTypes.map((weatherType) => {
                return (
                  <div key={weatherType}>
                    <input type="radio" id={weatherType} value={weatherType} onChange={handleWeatherChange} checked={weather === weatherType} />
                    <label htmlFor={weatherType}>{weatherType}</label>
                  </div>
                )
              })
            }
          </fieldset>
        </div>

        <p>
          <label htmlFor="comments" >Comments:</label>
          <input id="comments" type="text" value={comment} onChange={(event) => setComment(event.target.value)} />
        </p>

        <button type="submit">Add Diary</button>
      </form>
      <DiaryEntriesComponent diaryEntries={diaries} />
    </div>
  )
}

export default App
