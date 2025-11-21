/**
 * Timezone Utility Functions
 * Handles conversion between UTC and hotel local time
 */

import { TimezoneConversion } from '../types/safety';

/**
 * Convert UTC date to hotel local time
 */
export function convertToHotelTime(
  utcDate: Date,
  hotelTimezone: string
): Date {
  // Create a date string in the target timezone
  const options: Intl.DateTimeFormatOptions = {
    timeZone: hotelTimezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  };

  const formatter = new Intl.DateTimeFormat('en-US', options);
  const parts = formatter.formatToParts(utcDate);

  const dateParts: Record<string, string> = {};
  parts.forEach((part) => {
    if (part.type !== 'literal') {
      dateParts[part.type] = part.value;
    }
  });

  // Create local date
  const localDate = new Date(
    parseInt(dateParts.year ?? '0'),
    parseInt(dateParts.month ?? '1') - 1,
    parseInt(dateParts.day ?? '1'),
    parseInt(dateParts.hour ?? '0'),
    parseInt(dateParts.minute ?? '0'),
    parseInt(dateParts.second ?? '0')
  );

  return localDate;
}

/**
 * Convert hotel local time to UTC
 */
export function convertToUTC(
  localDate: Date,
  hotelTimezone: string
): Date {
  // Get the local time string
  const localString = localDate.toLocaleString('en-US', { timeZone: hotelTimezone });
  
  // Parse and create UTC date
  const utcDate = new Date(localString + ' UTC');
  
  return utcDate;
}

/**
 * Get timezone offset in minutes
 */
export function getTimezoneOffset(timezone: string, date: Date = new Date()): number {
  // Get offset by comparing UTC and local time
  const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
  const tzDate = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
  
  const offset = (tzDate.getTime() - utcDate.getTime()) / (1000 * 60);
  return Math.round(offset);
}

/**
 * Format date in hotel timezone
 */
export function formatInHotelTimezone(
  date: Date,
  hotelTimezone: string,
  options?: Intl.DateTimeFormatOptions
): string {
  const defaultOptions: Intl.DateTimeFormatOptions = {
    timeZone: hotelTimezone,
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    ...options,
  };

  return new Intl.DateTimeFormat('en-US', defaultOptions).format(date);
}

/**
 * Get current time in hotel timezone
 */
export function getCurrentHotelTime(hotelTimezone: string): Date {
  return convertToHotelTime(new Date(), hotelTimezone);
}

/**
 * Check if a date is within hotel's business day
 * (Assumes business day is 00:00 to 23:59 in hotel's timezone)
 */
export function isWithinHotelBusinessDay(
  date: Date,
  hotelTimezone: string,
  businessDayStart: Date
): boolean {
  const hotelTime = convertToHotelTime(date, hotelTimezone);
  const businessDayStartInHotelTz = convertToHotelTime(businessDayStart, hotelTimezone);

  hotelTime.setHours(0, 0, 0, 0);
  businessDayStartInHotelTz.setHours(0, 0, 0, 0);

  return hotelTime.getTime() === businessDayStartInHotelTz.getTime();
}

/**
 * Get timezone display name
 */
export function getTimezoneDisplayName(timezone: string): string {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    timeZoneName: 'long',
  });

  const parts = formatter.formatToParts(now);
  const timeZonePart = parts.find((part) => part.type === 'timeZoneName');

  return timeZonePart?.value || timezone;
}

/**
 * Calculate time difference between two timezones
 */
export function getTimezoneDifference(timezone1: string, timezone2: string): number {
  const now = new Date();
  const offset1 = getTimezoneOffset(timezone1, now);
  const offset2 = getTimezoneOffset(timezone2, now);
  
  return offset1 - offset2;
}

/**
 * Create a TimezoneConversion object
 */
export function createTimezoneConversion(
  utcTime: Date,
  timezone: string
): TimezoneConversion {
  const localTime = convertToHotelTime(utcTime, timezone);
  const offset = getTimezoneOffset(timezone, utcTime);

  return {
    utcTime,
    localTime,
    timezone,
    offset,
  };
}

/**
 * Validate timezone string (IANA format)
 */
export function isValidTimezone(timezone: string): boolean {
  try {
    Intl.DateTimeFormat('en-US', { timeZone: timezone });
    return true;
  } catch (error) {
    return false;
  }
}

/**
 * Get hotel's check-in time in UTC
 * @param checkInHour - Hour in hotel's local time (e.g., 15 for 3 PM)
 * @param date - The date for check-in
 * @param hotelTimezone - Hotel's timezone
 */
export function getCheckInTimeUTC(
  checkInHour: number,
  date: Date,
  hotelTimezone: string
): Date {
  // Create local check-in time
  const localCheckIn = new Date(date);
  localCheckIn.setHours(checkInHour, 0, 0, 0);

  // Convert to UTC
  return convertToUTC(localCheckIn, hotelTimezone);
}

/**
 * Get hotel's check-out time in UTC
 */
export function getCheckOutTimeUTC(
  checkOutHour: number,
  date: Date,
  hotelTimezone: string
): Date {
  const localCheckOut = new Date(date);
  localCheckOut.setHours(checkOutHour, 0, 0, 0);

  return convertToUTC(localCheckOut, hotelTimezone);
}

/**
 * Format a date range in hotel timezone
 */
export function formatDateRangeInHotelTimezone(
  startDate: Date,
  endDate: Date,
  hotelTimezone: string
): string {
  const start = formatInHotelTimezone(startDate, hotelTimezone, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const end = formatInHotelTimezone(endDate, hotelTimezone, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return `${start} - ${end}`;
}

/**
 * Get timezone abbreviation (e.g., PST, EST)
 */
export function getTimezoneAbbreviation(timezone: string, date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    timeZoneName: 'short',
  });

  const parts = formatter.formatToParts(date);
  const timeZonePart = parts.find((part) => part.type === 'timeZoneName');

  return timeZonePart?.value || '';
}

/**
 * Convert multiple dates to hotel timezone
 */
export function convertDatesToHotelTimezone(
  dates: Date[],
  hotelTimezone: string
): Date[] {
  return dates.map((date) => convertToHotelTime(date, hotelTimezone));
}

/**
 * Check if it's currently daytime in hotel timezone (6 AM - 10 PM)
 */
export function isDaytimeInHotel(hotelTimezone: string): boolean {
  const hotelTime = getCurrentHotelTime(hotelTimezone);
  const hour = hotelTime.getHours();
  
  return hour >= 6 && hour < 22;
}

/**
 * Get start of day in hotel timezone (as UTC)
 */
export function getStartOfDayUTC(date: Date, hotelTimezone: string): Date {
  const localDate = convertToHotelTime(date, hotelTimezone);
  localDate.setHours(0, 0, 0, 0);
  
  return convertToUTC(localDate, hotelTimezone);
}

/**
 * Get end of day in hotel timezone (as UTC)
 */
export function getEndOfDayUTC(date: Date, hotelTimezone: string): Date {
  const localDate = convertToHotelTime(date, hotelTimezone);
  localDate.setHours(23, 59, 59, 999);
  
  return convertToUTC(localDate, hotelTimezone);
}
