const seatAvailable = document.getElementById("seatAvailable");
const ageAbove50 = document.getElementById("ageAbove50");
const hasAadhar = document.getElementById("hasAadhar");
const checkButton = document.getElementById("checkStatus");
const passengerStatus = document.getElementById("status");

checkButton.addEventListener("click", function () {
  let isSeatAvailable = seatAvailable.checked;
  let isAgeAbove50 = ageAbove50.checked;
  let hasAadharCard = hasAadhar.checked;

  //console.log(isSeatAvailable, isAgeAbove50, hasAadharCard);

  let feedback;
  if (isSeatAvailable) {
    console.log("Seat is available");
    feedback = "Seat is available";
    if (isAgeAbove50) {
      console.log("Age is above 50");
      feedback = feedback + ", Age is above 50";
      if (hasAadharCard) {
        console.log("Has Aadhar Card");
        feedback = feedback + ", Has Aadhar Card";
        let confirmMsg = confirm("Are you sure do you want to come inside?");

        console.log("confirming message:", confirmMsg);
        {
          if (confirmMsg == true) {
            alert("please come inside the bus");
          } else {
            alert("You have cancelled the booking.");
          }
        }
      } else {
        console.log("you don't have Aadhar Card.");
        feedback = feedback + ", you don't have Aadhar Card.";
      }
    } else {
      console.log("your age is not above 50.");
      feedback = feedback + ", your age is not above 50.";
    }
  } else {
    console.log("Seat is not available");
    feedback = "Seat is not available";
  }

  passengerStatus.textContent = feedback;
});
