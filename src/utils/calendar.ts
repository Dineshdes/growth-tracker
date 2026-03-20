export function generateICSFile(
    title: string,
    description: string,
    startDate: Date,
    durationMinutes: number = 60
): string {
    const endDate = new Date(startDate.getTime() + durationMinutes * 60000);

    const formatDate = (date: Date) => {
        return date.toISOString().replace(/-|:|\.\d\d\d/g, "").slice(0, 15) + "Z";
    };

    const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Growth Tracker//EN",
        "BEGIN:VEVENT",
        `UID:${Date.now()}@growthtracker`,
        `DTSTAMP:${formatDate(new Date())}`,
        `DTSTART:${formatDate(startDate)}`,
        `DTEND:${formatDate(endDate)}`,
        `SUMMARY:${title}`,
        `DESCRIPTION:${description}`,
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    return icsContent;
}

export function downloadICS(filename: string, content: string) {
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
