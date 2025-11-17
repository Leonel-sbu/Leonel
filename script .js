
  
    document.getElementById("application-form").addEventListener("submit", function(event) {
      event.preventDefault();

      const firstName = document.getElementById('first-name').value.trim();
      const lastName = document.getElementById('last-name').value.trim();
      const address = document.getElementById('address').value.trim();
      const age = document.getElementById('age').value.trim();
      const gender = document.getElementById('gender').value;
      const responseMessage = document.getElementById('responseMessage');

      if (!firstName || !lastName || !address || !age || !gender) {
        responseMessage.textContent = "Please fill in all fields.";
        responseMessage.className = "error";
        return;
      }

      if (parseInt(age) < 4) {
        responseMessage.textContent = "Age must be at least 4.";
        responseMessage.className = "error";
        return;
      }

      responseMessage.textContent = "Thank YOU! Your form has been submitted.";
      responseMessage.className = "success";

      this.reset();
    });
