function calculateAge() {
  let day = parseInt(document.getElementById("day").value);
  let month = parseInt(document.getElementById("month").value) - 1; // months are 0-based
  let year = parseInt(document.getElementById("year").value);

  if (!day || !month && month !== 0 || !year) {
    document.getElementById("result").innerHTML = "⚠️ Please enter a valid date of birth.";
    return;
  }

  let today = new Date();
  let birthDate = new Date(year, month, day);

  if (birthDate > today) {
    document.getElementById("result").innerHTML = "⚠️ Future date not allowed.";
    return;
  }

  let ageYear = today.getFullYear() - birthDate.getFullYear();
  let ageMonth = today.getMonth() - birthDate.getMonth();
  let ageDay = today.getDate() - birthDate.getDate();

  // Adjust for negative days
  if (ageDay < 0) {
    ageMonth--;
    let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    ageDay += prevMonth;
  }

  // Adjust for negative months
  if (ageMonth < 0) {
    ageYear--;
    ageMonth += 12;
  }

  document.getElementById("result").innerHTML =
    `🎉 You are <br><span style="color:#4facfe;">${ageYear}</span> Years, 
     <span style="color:#4facfe;">${ageMonth}</span> Months, 
     <span style="color:#4facfe;">${ageDay}</span> Days old.`;
}
