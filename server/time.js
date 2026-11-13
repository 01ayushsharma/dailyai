// Calendar helpers. The business runs on India Standard Time (UTC+5:30, no daylight saving), so "a day" is an IST day.
const DAY = 86_400_000;
const HOUR = 3_600_000;
const IST_OFFSET = 5.5 * HOUR;

const istDay = (ts) => new Date(ts + IST_OFFSET).toISOString().slice(0, 10); // 'YYYY-MM-DD'
const startOfIstDay = (ts) => Date.parse(`${istDay(ts)}T00:00:00+05:30`);

module.exports = { DAY, HOUR, IST_OFFSET, istDay, startOfIstDay };
