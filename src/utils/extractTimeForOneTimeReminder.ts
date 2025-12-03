export const extractTimeFromOneTimeReminder = (text: string): string | null => {
  const lower = text.toLowerCase().trim();

  const monthMap: { [key: string]: number } = {
    jan: 1, january: 1,
    feb: 2, february: 2,
    mar: 3, march: 3,
    apr: 4, april: 4,
    may: 5,
    jun: 6, june: 6,
    jul: 7, july: 7,
    aug: 8, august: 8,
    sep: 9, sept: 9, september: 9,
    oct: 10, october: 10,
    nov: 11, november: 11,
    dec: 12, december: 12
  };


const naturalMatch = lower.match(
  /(today|tomorrow|day\s*after\s*tomorrow|next\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday))\s+(?:at\s*)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)/
);

if (naturalMatch) {
    let baseDate = new Date();
    const keyword = naturalMatch[1];

    if (keyword === "today") {
        // no change
    }
    else if (keyword === "tomorrow") {
        baseDate.setDate(baseDate.getDate() + 1);
    }
    else if (/day\s*after\s*tomorrow/.test(keyword)) {
        baseDate.setDate(baseDate.getDate() + 2);
    }
    else if (keyword.startsWith("next")) {
        const targetDay = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"]
            .indexOf(naturalMatch[2]);
        let diff = (targetDay - baseDate.getDay() + 7) % 7;
        if (diff === 0) diff = 7;
        baseDate.setDate(baseDate.getDate() + diff);
    }

    let hour = parseInt(naturalMatch[3]);
    const minute = naturalMatch[4] ? parseInt(naturalMatch[4]) : 0;
    const ampm = naturalMatch[5];

    if (ampm === "pm" && hour < 12) hour += 12;
    if (ampm === "am" && hour === 12) hour = 0;

    return `${minute} ${hour} ${baseDate.getDate()} ${baseDate.getMonth() + 1} *`;
}


 
  const textualMatch = lower.match(
    /(\d{1,2})\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\s*(?:at\s*)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)/
  );

  if (textualMatch) {
    const day = parseInt(textualMatch[1]);
    const month = monthMap[textualMatch[2]];
    let hour = parseInt(textualMatch[3]);
    const minute = textualMatch[4] ? parseInt(textualMatch[4]) : 0;
    const ampm = textualMatch[5];

    if (ampm === "pm" && hour < 12) hour += 12;
    if (ampm === "am" && hour === 12) hour = 0;

    return `${minute} ${hour} ${day} ${month} *`;
  }

  
  const dateTimeMatch = lower.match(
    /(\d{4})[-/](\d{1,2})[-/](\d{1,2})\s+(\d{1,2})(?::(\d{2}))?|(\d{1,2})[-/](\d{1,2})[-/](\d{4})\s+(\d{1,2})(?::(\d{2}))?/
  );

  if (dateTimeMatch) {
    let day, month, hour, minute;

    if (dateTimeMatch[1]) {

      day = parseInt(dateTimeMatch[3]);
      month = parseInt(dateTimeMatch[2]);
      hour = parseInt(dateTimeMatch[4]);
      minute = dateTimeMatch[5] ? parseInt(dateTimeMatch[5]) : 0;
    } else {

      day = parseInt(dateTimeMatch[6]);
      month = parseInt(dateTimeMatch[7]);
      hour = parseInt(dateTimeMatch[9]);
      minute = dateTimeMatch[10] ? parseInt(dateTimeMatch[10]) : 0;
    }

    return `${minute} ${hour} ${day} ${month} *`;
  }

  return null;
};
