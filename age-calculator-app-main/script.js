document.getElementById("calculate").addEventListener("click", function() {
    const day = parseInt(document.getElementById("day").value);
    const month = parseInt(document.getElementById("month").value);
    const year = parseInt(document.getElementById("year").value);
    console.log(day, month, year);


const birthDate = new Date(year, month - 1, day);
const today = new Date();

if (
  birthDate.getDate() !== day ||
  birthDate.getMonth() !== month - 1 ||
  birthDate.getFullYear() !== year
) {
  alert ("❌ Invalid date entered.");
  return;
}
if (birthDate > today) {
  alert ("❌ Date cannot be in the future.");
  return;
}
let ageYears = today.getFullYear() - year;
  let ageMonths = today.getMonth() - (month - 1);
  let ageDays = today.getDate() - day;

  // If days are negative, borrow days from previous month
  if (ageDays < 0) {
    ageMonths -= 1;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    ageDays += prevMonth.getDate();
  }

  // If months are negative, borrow months from previous year
  if (ageMonths < 0) {
    ageYears -= 1;
    ageMonths += 12;
  }

  // Update UI
  document.getElementById("years-output").textContent = ageYears;
  document.getElementById("months-output").textContent = ageMonths;
  document.getElementById("days-output").textContent = ageDays;
});
