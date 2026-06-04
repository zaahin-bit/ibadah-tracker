const checks = document.querySelectorAll(".prayer-check");
const progressText = document.getElementById("progressText");

checks.forEach(check => {
  check.addEventListener("change", updateProgress);
});

function updateProgress(){

  let completed = 0;

  checks.forEach(check => {
    if(check.checked){
      completed++;
    }
  });

  progressText.innerText = `${completed}/7`;

}
let totalPages = 0;
const maxPages = 604;

const quranProgress = document.getElementById("quranProgress");
const pagesInput = document.getElementById("pagesInput");

function addPages(){
  let pages = Number(pagesInput.value);

  if(pages <= 0){
    alert("Please enter a valid number of pages");
    return;
  }

  totalPages = totalPages + pages;

  if(totalPages > maxPages){
    totalPages = maxPages;
  }

  quranProgress.innerText = `${totalPages}/${maxPages} pages`;
  pagesInput.value = "";
}