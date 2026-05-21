export function parseTimeStamp(timestamp: string): Date | null{
    const date = new Date(timestamp)
    if (Number.isNaN(date.getTime())) {
        return null
    }
    return date
}

//console.log(parseTimeStamp('Thu, 21 May 2026 14:44:43 +0000'))