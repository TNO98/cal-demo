import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Cal from './Cal';

describe('Cal Component', () => {
  describe('Month and Year Display', () => {
    it('should display the correct month and year for the given date', () => {
      const date = new Date(2024, 0, 15);
      render(<Cal date={date} />);
      
      const header = screen.getByTestId('calendar-header');
      expect(header.textContent).toBe('January 2024');
    });

    it('should display correct month and year for December', () => {
      const date = new Date(2023, 11, 25); 
      render(<Cal date={date} />);
      
      const header = screen.getByTestId('calendar-header');
      expect(header.textContent).toBe('December 2023');
    });

    it('should display correct month and year for leap year February', () => {
      const date = new Date(2024, 1, 29);
      render(<Cal date={date} />);
      
      const header = screen.getByTestId('calendar-header');
      expect(header.textContent).toBe('February 2024');
    });
  });

  describe('Days of Week Header', () => {
    it('should display all seven days of the week', () => {
      const date = new Date(2024, 0, 1);
      render(<Cal date={date} />);
      
      const daysOfWeek = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
      
      daysOfWeek.forEach((day) => {
        const dayHeader = screen.getByTestId(`day-header-${day}`);
        expect(dayHeader).toBeDefined();
      });
    });

    it('should display days in correct order starting with Sunday', () => {
      const date = new Date(2024, 0, 1);
      const { container } = render(<Cal date={date} />);
      
      const dayHeaders = container.querySelectorAll('[data-testid^="day-header-"]');
      const dayTexts = Array.from(dayHeaders).map(el => el.textContent);
      
      expect(dayTexts).toEqual(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']);
    });
  });

  describe('Calendar Grid and Date Alignment', () => {
    it('should render the correct number of days for January 2024 (31 days)', () => {
      const date = new Date(2024, 0, 15);
      const { container } = render(<Cal date={date} />);
      
      const dayElements = container.querySelectorAll('[data-testid^="calendar-day-"]');
      expect(dayElements.length).toBe(42);
    });

    it('should align dates correctly with day headers for January 2024', () => {
      const date = new Date(2024, 0, 1);
      const { container } = render(<Cal date={date} />);
      
      const dayElements = container.querySelectorAll('[data-testid^="calendar-day-"]');
      
      expect(dayElements[0].textContent).toBe('31'); 
      
     
      expect(dayElements[1].textContent).toBe('1');
      
     
      const mondayIndex = 1;
      expect(dayElements[mondayIndex].textContent).toBe('1');
    });

    it('should align dates correctly for February 2024 starting on Thursday', () => {
    
      const date = new Date(2024, 1, 1);
      const { container } = render(<Cal date={date} />);
      
      const dayElements = container.querySelectorAll('[data-testid^="calendar-day-"]');
      
      expect(dayElements[0].textContent).toBe('28'); 
      expect(dayElements[1].textContent).toBe('29'); 
      expect(dayElements[2].textContent).toBe('30'); 
      expect(dayElements[3].textContent).toBe('31'); 
      
      expect(dayElements[4].textContent).toBe('1');
    });

    it('should display correct number of days for February in a leap year', () => {
      const date = new Date(2024, 1, 15); 
      const { container } = render(<Cal date={date} />);
      
      const dayElements = container.querySelectorAll('[data-testid^="calendar-day-"]');
      
      const day29Exists = Array.from(dayElements).some(
        el => el.textContent === '29' && el.classList.contains('text-gray-900')
      );
      expect(day29Exists).toBe(true);
    });

    it('should display correct number of days for February in a non-leap year', () => {
      const date = new Date(2023, 1, 15); // February 2023 (non-leap year)
      const { container } = render(<Cal date={date} />);
      
      const dayElements = container.querySelectorAll('[data-testid^="calendar-day-"]');
      
      // Count current month days (should be 28)
      const currentMonthDays = Array.from(dayElements).filter(
        el => el.classList.contains('text-gray-900')
      );
      expect(currentMonthDays.length).toBe(28);
    });
  });

  describe('Date Highlighting', () => {
    it('should highlight the correct date based on the date prop', () => {
      const date = new Date(2024, 0, 15); 
      const { container } = render(<Cal date={date} />);
      
      const dayElements = container.querySelectorAll('[data-testid^="calendar-day-"]');
      
      const highlightedElement = Array.from(dayElements).find(
        el => el.classList.contains('bg-blue-500')
      );
      
      expect(highlightedElement).toBeDefined();
      expect(highlightedElement?.textContent).toBe('15');
    });

    it('should highlight the first day of the month', () => {
      const date = new Date(2024, 0, 1); 
      const { container } = render(<Cal date={date} />);
      
      const dayElements = container.querySelectorAll('[data-testid^="calendar-day-"]');
      
      const highlightedElement = Array.from(dayElements).find(
        el => el.classList.contains('bg-blue-500')
      );
      
      expect(highlightedElement).toBeDefined();
      expect(highlightedElement?.textContent).toBe('1');
    });

    it('should highlight the last day of the month', () => {
      const date = new Date(2024, 0, 31); 
      const { container } = render(<Cal date={date} />);
      
      const dayElements = container.querySelectorAll('[data-testid^="calendar-day-"]');
      
      const highlightedElement = Array.from(dayElements).find(
        el => el.classList.contains('bg-blue-500')
      );
      
      expect(highlightedElement).toBeDefined();
      expect(highlightedElement?.textContent).toBe('31');
    });

    it('should only highlight one date', () => {
      const date = new Date(2024, 5, 15); 
      const { container } = render(<Cal date={date} />);
      
      const dayElements = container.querySelectorAll('[data-testid^="calendar-day-"]');
      
      const highlightedElements = Array.from(dayElements).filter(
        el => el.classList.contains('bg-blue-500')
      );
      
      expect(highlightedElements.length).toBe(1);
    });

    it('should apply correct styling to highlighted date', () => {
      const date = new Date(2024, 0, 15);
      const { container } = render(<Cal date={date} />);
      
      const dayElements = container.querySelectorAll('[data-testid^="calendar-day-"]');
      
      const highlightedElement = Array.from(dayElements).find(
        el => el.classList.contains('bg-blue-500')
      );
      
      expect(highlightedElement?.classList.contains('text-white')).toBe(true);
      expect(highlightedElement?.classList.contains('font-bold')).toBe(true);
    });
  });

  describe('Different Months and Edge Cases', () => {
    it('should correctly render March 2024', () => {
      const date = new Date(2024, 2, 10);
      render(<Cal date={date} />);
      
      const header = screen.getByTestId('calendar-header');
      expect(header.textContent).toBe('March 2024');
    });

    it('should handle year transitions correctly', () => {
      const date = new Date(2024, 11, 31); 
      render(<Cal date={date} />);
      
      const header = screen.getByTestId('calendar-header');
      expect(header.textContent).toBe('December 2024');
    });

    it('should update when date prop changes', () => {
      const date1 = new Date(2024, 0, 15);
      const { rerender, container } = render(<Cal date={date1} />);
      
      let highlightedElement = Array.from(
        container.querySelectorAll('[data-testid^="calendar-day-"]')
      ).find(el => el.classList.contains('bg-blue-500'));
      
      expect(highlightedElement?.textContent).toBe('15');
      
      const date2 = new Date(2024, 0, 20);
      rerender(<Cal date={date2} />);
      
      highlightedElement = Array.from(
        container.querySelectorAll('[data-testid^="calendar-day-"]')
      ).find(el => el.classList.contains('bg-blue-500'));
      
      expect(highlightedElement?.textContent).toBe('20');
    });

    it('should work with dates far in the future', () => {
      const date = new Date(2050, 5, 15);
      render(<Cal date={date} />);
      
      const header = screen.getByTestId('calendar-header');
      expect(header.textContent).toBe('June 2050');
    });

    it('should work with dates far in the past', () => {
      const date = new Date(1990, 3, 10);
      render(<Cal date={date} />);
      
      const header = screen.getByTestId('calendar-header');
      expect(header.textContent).toBe('April 1990');
    });
  });

  describe('Visual Distinction', () => {
    it('should visually distinguish current month days from other month days', () => {
      const date = new Date(2024, 0, 15);
      const { container } = render(<Cal date={date} />);
      
      const dayElements = container.querySelectorAll('[data-testid^="calendar-day-"]');
      
      const currentMonthDays = Array.from(dayElements).filter(
        el => el.classList.contains('text-gray-900')
      );
      
      const otherMonthDays = Array.from(dayElements).filter(
        el => el.classList.contains('text-gray-300')
      );
      
      expect(currentMonthDays.length).toBe(31);
      
      expect(otherMonthDays.length).toBe(11);
    });
  });
});
