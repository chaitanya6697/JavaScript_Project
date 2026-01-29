let tipCalForm = document.querySelector(".tipCal-form");
tipCalForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const form = e.target;
  const amount = +form.querySelector("#amount").value;
  const tip = +form.querySelector("#tip").value;

  console.log(amount, tip);
  let total = amount + tip;
  console.log("Total:", total);
  let tip_Given = total - amount;
  console.log("Tip Given:", tip_Given);

  form.querySelector("#total").textContent = `${total}`;
  form.querySelector("#tip_Given").textContent = `${tip_Given}`;
});

document.querySelector("#reset").addEventListener("click", function () {
  tipCalForm.querySelector("#amount").value = "";
  tipCalForm.querySelector("#tip").value = "";
});
