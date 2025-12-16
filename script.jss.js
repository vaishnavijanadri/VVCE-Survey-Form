let ratings = JSON.parse(localStorage.getItem("vvceRatings")) || [];

function submitSurvey() {
  const entry = {
    teaching: +teaching.value,
    facilities: +facilities.value,
    ragging: +ragging.value,
    support: +support.value,
    overall: +overall.value
  };

  if (Object.values(entry).some(v => v < 1 || v > 5)) {
    alert("All ratings must be between 1 and 5");
    return;
  }

  ratings.push(entry);
  localStorage.setItem("vvceRatings", JSON.stringify(ratings));
  showAverages();
}

function showAverages() {
  if (ratings.length === 0) return;

  let sum = { teaching:0, facilities:0, ragging:0, support:0, overall:0 };

  ratings.forEach(r => {
    for (let key in sum) sum[key] += r[key];
  });

  document.getElementById("result").innerHTML = `
    Teaching: ${(sum.teaching/ratings.length).toFixed(1)} ⭐<br>
    Facilities: ${(sum.facilities/ratings.length).toFixed(1)} ⭐<br>
    Ragging-Free: ${(sum.ragging/ratings.length).toFixed(1)} ⭐<br>
    Support System: ${(sum.support/ratings.length).toFixed(1)} ⭐<br>
    <strong>Overall College Rating: ${(sum.overall/ratings.length).toFixed(1)} ⭐</strong>
  `;
}

showAverages();
