document.getElementById("travelForm").addEventListener("submit", function(e) {
e.preventDefault();


const name = document.getElementById("name").value;
const destination = document.getElementById("destination").value;
const date = document.getElementById("date").value;


if (name && destination && date) {
document.getElementById("message").textContent =
`Thank you ${name}! Your trip to ${destination} on ${date} is booked.`;
this.reset();
}
});