// Opening hours
const openingHours = [
  '09:00-13:00', // Sunday
  'Closed',      // Monday
  '10:00-16:00', // Tuesday
  '10:00-16:00', // Wednesday
  '10:00-16:00', // Thursday
  '10:00-19:00', // Friday
  '09:00-16:00'  // Saturday
];

const currentDate = new Date();
const currentHour = currentDate.getHours();
const currentDay = currentDate.getDay();
const today = openingHours[currentDay];

const openingTime = document.getElementById("openingTime");

// Checking openingHours
if (today === "Closed") {
  openingTime.textContent = "Closed";
  openingTime.classList.add('closed')
} else {
  const [open, close] = today.split("-");
  // checking current hour
  if (currentHour >= parseInt(open) && currentHour < parseInt(close)) {
    openingTime.textContent = today;
    openingTime.classList.add('open')
  } else {
    openingTime.textContent = "Closed";
    openingTime.classList.add('closed')
  }
}
