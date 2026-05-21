export function parseDuration(durationStr: string): number {
    const regex = /^(\d+)(ms|s|m|h)$/;
    const match = durationStr.match(regex);
    if (!match) throw new Error('Invalid duration format. Expected format: <number><unit>, where unit is ms, s, m, or h and number is a positive integer.');
    const [_, value, unit] = match
    const numValue = Number(value);
    let ms;
    if (unit === 'ms') ms = numValue
    if (unit === 's') ms = numValue * 1000
    if (unit === 'm') ms = numValue * 60000
    if (unit === 'h') ms = numValue * 3600000
    return ms!
}

//console.log(parseDuration('30s'))