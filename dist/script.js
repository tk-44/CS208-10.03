 document.addEventListener("DOMContentLoaded", function () {
    const submitButton = document.querySelector(".submit");
    submitButton.addEventListener("click", myLineUp);

    function myLineUp(event) {
      event.preventDefault();

      const status = document.querySelector('input[name="status"]:checked').value;
      const date = document.getElementById("gameDate").value;

      const selectedPlayers = Array.from(
        document.querySelectorAll('input[name="players"]:checked')
      ).map(player => player.value);

      console.log("Status:", status);
      console.log("Date:", date);
      console.log("Players:", selectedPlayers);

      const lineupString =
        `Status: ${status} ~ Date: ${date} ~ Players: ` +
        (selectedPlayers.length ? selectedPlayers.join(", ") : "None selected");

      document.getElementById("output").textContent = lineupString;
    }
  });