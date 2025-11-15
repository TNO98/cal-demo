import './App.css'
import Cal from './component/Cal'
import { useState } from 'react'

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleTodayClick = () => {
    setSelectedDate(new Date());
  };

  const handleNextMonth = () => {
    const nextMonth = new Date(selectedDate);
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    setSelectedDate(nextMonth);
  };

  const handlePrevMonth = () => {
    const prevMonth = new Date(selectedDate);
    prevMonth.setMonth(prevMonth.getMonth() - 1);
    setSelectedDate(prevMonth);
  };

  return (
    <div className="min-h-screen  bg-gray-100 flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Calendar Component Demo</h1>
      
      <div className="mb-6 flex gap-4">
        <button
          onClick={handlePrevMonth}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Previous Month
        </button>
        <button
          onClick={handleTodayClick}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
        >
          Today
        </button>
        <button
          onClick={handleNextMonth}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Next Month
        </button>
      </div>

      <Cal date={selectedDate} />

      <div className="mt-6 text-gray-600 text-sm">
        Selected Date: {selectedDate.toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}
      </div>
    </div>
  )
}

export default App

