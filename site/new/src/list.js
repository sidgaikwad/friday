// The four tasks to pick from: one on the Mac, one from the iPhone to the Mac, one from the Mac to the iPhone, and one on the iPhone alone. What happens in them is in acts.js, which is only loaded after the page is there.
export const tasks = [
  { title: "Plan our France vacation", way: ["laptop"], on: "On your Mac", short: "France", steps: 28, note: "28 steps", apps: ["browser", "calendar", "notes", "whatsapp"] },
  { title: "Book the dentist", way: ["phone", "to", "laptop"], on: "iPhone to Mac", short: "Dentist", steps: 24, note: "24 steps", apps: ["browser", "calendar", "maps", "whatsapp"] },
  { title: "Let Claude Code work", way: ["laptop", "to", "phone"], on: "Mac to iPhone", short: "Claude Code", steps: 24, note: "24 steps", apps: ["terminal", "code", "browser"] },
  { title: "Order Pipeline Punch", way: ["phone"], on: "Only on your iPhone", short: "Order", steps: 12, note: "12 steps", apps: ["zepto", "upi"] },
];
