# Calendar Component Documentation

## Overview

A reusable, type-safe React calendar component built with TypeScript and styled with TailwindCSS. The component displays a monthly calendar view with proper date alignment and highlights a specific date.

## Features

- ✅ **Date Prop-Driven**: Takes a `date` prop to determine which month/year to display and which date to highlight
- ✅ **Proper Alignment**: Calendar dates are correctly aligned with day-of-week headers
- ✅ **Month/Year Header**: First row displays the current month and year
- ✅ **Day Headers**: Second row shows abbreviated day names (Sun-Sat)
- ✅ **Date Highlighting**: The specified date is visually highlighted
- ✅ **Previous/Next Month Days**: Displays grayed-out dates from adjacent months for complete weeks
- ✅ **Fully Tested**: Comprehensive test suite with 21+ test cases
- ✅ **TypeScript**: Strongly typed with clear interfaces
- ✅ **Responsive Design**: Clean, modern UI with TailwindCSS

## Installation

The component requires the following dependencies:

```bash
npm install react react-dom
npm install tailwindcss
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest jsdom
```

## Usage

### Basic Usage

```tsx
import Cal from './component/Cal';

function App() {
  const today = new Date();
  
  return (
    <div>
      <Cal date={today} />
    </div>
  );
}
```

### Interactive Example

```tsx
import Cal from './component/Cal';
import { useState } from 'react';

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleDateChange = (newDate: Date) => {
    setSelectedDate(newDate);
  };

  return (
    <div>
      <Cal date={selectedDate} />
      <button onClick={() => handleDateChange(new Date(2024, 5, 15))}>
        Show June 15, 2024
      </button>
    </div>
  );
}
```

## Component API

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `date` | `Date` | Yes | The date to display in the calendar. Determines the month/year shown and which date is highlighted. |

### TypeScript Interface

```typescript
export interface CalendarProps {
  date: Date;
}
```

## Component Architecture

### File Structure

```
src/
  component/
    Cal.tsx          # Main calendar component
    Cal.test.tsx     # Comprehensive test suite
```

### Key Functions

#### `getDaysInMonth(year: number, month: number): number`
Returns the number of days in a given month, accounting for leap years.

#### `getFirstDayOfMonth(year: number, month: number): number`
Returns the day of the week (0-6) for the first day of the month.

#### `generateCalendarDays(targetDate: Date): CalendarDay[]`
Generates the complete calendar grid data including:
- Days from the previous month to fill the first week
- All days in the current month
- Days from the next month to complete a 6x7 grid

### Data Types

```typescript
interface CalendarDay {
  date: number;           // The day number (1-31)
  isCurrentMonth: boolean; // Whether this day belongs to the displayed month
  isHighlighted: boolean;  // Whether this is the selected date
}
```

## Styling

The component uses TailwindCSS for styling with the following key features:

- **Highlighted Date**: Blue background (`bg-blue-500`), white text, bold font
- **Current Month Days**: Dark gray text (`text-gray-900`)
- **Other Month Days**: Light gray text (`text-gray-300`)
- **Hover Effects**: Subtle gray background on hover
- **Container**: White background with rounded corners and shadow

### Customization

You can modify the styling by editing the className strings in `Cal.tsx`:

```tsx
// Change highlighted date color
className="bg-blue-500 text-white font-bold"
// Change to:
className="bg-purple-500 text-white font-bold"
```

## Testing

The component includes comprehensive tests covering:

### Test Categories

1. **Month and Year Display** (3 tests)
   - Correct month/year rendering
   - Edge cases (December, leap year February)

2. **Days of Week Header** (2 tests)
   - All seven days displayed
   - Correct order (Sun-Sat)

3. **Calendar Grid and Date Alignment** (5 tests)
   - Correct number of cells (42)
   - Proper alignment with day headers
   - Leap year handling
   - Different month start days

4. **Date Highlighting** (5 tests)
   - Correct date highlighted
   - Only one date highlighted
   - Proper styling applied

5. **Different Months and Edge Cases** (5 tests)
   - Various months and years
   - Year transitions
   - Date prop updates
   - Past and future dates

6. **Visual Distinction** (1 test)
   - Current vs. adjacent month days

### Running Tests

```bash
# Run tests once
npm test -- --run

# Run tests in watch mode
npm test

# Run tests with UI
npm run test:ui
```

## Example Test

```typescript
it('should highlight the correct date based on the date prop', () => {
  const date = new Date(2024, 0, 15); // January 15, 2024
  const { container } = render(<Cal date={date} />);
  
  const highlightedElement = container.querySelector('.bg-blue-500');
  expect(highlightedElement?.textContent).toBe('15');
});
```

## Functional Programming Techniques

The component uses several functional programming principles:

1. **Pure Functions**: `getDaysInMonth`, `getFirstDayOfMonth`, and `generateCalendarDays` are pure functions with no side effects
2. **Immutability**: All data transformations create new objects/arrays
3. **Array Methods**: Uses `map`, `filter`, and functional iteration
4. **Type Safety**: Strong TypeScript typing prevents runtime errors
5. **Separation of Concerns**: Logic separated from presentation

## Browser Compatibility

The component uses standard JavaScript Date APIs and should work in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Performance Considerations

- The calendar grid is generated on each render, which is negligible for a 42-cell grid
- No external API calls or heavy computations
- Memoization could be added if needed, but isn't necessary for this use case

## Future Enhancements

Potential improvements could include:

- [ ] Click handlers for date selection
- [ ] Month/year navigation controls
- [ ] Multi-date selection
- [ ] Date range selection
- [ ] Custom styling props
- [ ] Internationalization (i18n) support
- [ ] Accessibility improvements (ARIA labels)
- [ ] Keyboard navigation

## License

This component is part of the cal project.
