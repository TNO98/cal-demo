import React from 'react';

export type CalendarProps = {
  date: Date;
}

type CalendarDay = {
  date: number;
  isCurrentMonth: boolean;
  isHighlighted: boolean;
}

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
] as const;

const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate();
};


const getFirstDayOfMonth = (year: number, month: number): number => {
  return new Date(year, month, 1).getDay();
};


const generateCalendarDays = (targetDate: Date): CalendarDay[] => {
  const year = targetDate.getFullYear();
  const month = targetDate.getMonth();
  const highlightedDate = targetDate.getDate();
  
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfWeek = getFirstDayOfMonth(year, month);
  const daysInPrevMonth = getDaysInMonth(year, month - 1);
  
  const calendarDays: CalendarDay[] = [];
  

  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    calendarDays.push({
      date: daysInPrevMonth - i,
      isCurrentMonth: false,
      isHighlighted: false,
    });
  }
  

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      date: day,
      isCurrentMonth: true,
      isHighlighted: day === highlightedDate,
    });
  }
  
  const remainingCells = 42 - calendarDays.length;
  for (let day = 1; day <= remainingCells; day++) {
    calendarDays.push({
      date: day,
      isCurrentMonth: false,
      isHighlighted: false,
    });
  }
  
  return calendarDays;
};


const Cal: React.FC<CalendarProps> = ({ date }) => {
  const month = date.getMonth();
  const year = date.getFullYear();
  const calendarDays = generateCalendarDays(date);
  
  return (
    <div 
      className="inline-block p-4 bg-white rounded-lg shadow-lg"
      data-testid="calendar"
    >

      <div 
        className="text-center mb-4 text-xl font-bold text-gray-800"
        data-testid="calendar-header"
      >
        {MONTHS[month]} {year}
      </div>
      
      <div className="grid grid-cols-7 gap-1">
       
        {DAYS_OF_WEEK.map((day) => (
          <div
            key={day}
            className="text-center font-semibold text-sm text-gray-600 py-2 w-10"
            data-testid={`day-header-${day.toLowerCase()}`}
          >
            {day}
          </div>
        ))}
        
    
        {calendarDays.map((calendarDay, index) => (
          <div
            key={index}
            data-testid={`calendar-day-${index}`}
            className={`
              text-center py-2 w-10 h-10 flex items-center justify-center rounded
              ${calendarDay.isCurrentMonth 
                ? 'text-gray-900' 
                : 'text-gray-300'
              }
              ${calendarDay.isHighlighted
                ? 'bg-blue-500 text-white font-bold'
                : 'hover:bg-gray-100'
              }
            `}
          >
            {calendarDay.date}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cal;