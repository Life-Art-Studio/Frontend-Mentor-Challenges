const btn = document.querySelector(".advice-button");

btn.addEventListener("click", () => {
  async function getAdvice() {
    document.querySelector(".container").classList.add("loading");
    btn.disabled = true; // Disable the button while fetching the advice
    const res = await fetch("https://api.adviceslip.com/advice");

    const data = await res.json();
    document.querySelector(".container").classList.remove("loading");
    btn.disabled = false; // Re-enable the button after fetching the advice
    const advice = data.slip.advice;
    const adviceId = data.slip.id;
    document.querySelector(".advice-id span").innerHTML = adviceId;
    document.querySelector("#advice-text").innerHTML = `"${advice}"`;
  }
  getAdvice();
});
