document
  .getElementById("contactForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    console.log("Submit clicked");

    const data = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value
    };

    console.log(data);

    try {
      const response = await fetch(
        "http://localhost:5000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(data)
        }
      );

      console.log("Response status:", response.status);

      const result = await response.json();

      console.log(result);

      alert(result.message);

    } catch (error) {
      console.error("Fetch error:", error);
      alert("Failed to connect to server");
    }
  });
  const roles = [
    "Full Stack Developer",
    "Java Developer",
    
];

let roleIndex = 0;

setInterval(() => {

    document.getElementById("typing-text")
    .textContent = roles[roleIndex];

    roleIndex++;

    if(roleIndex >= roles.length){
        roleIndex = 0;
    }

},2000);


// Dark Mode

document
.getElementById("themeBtn")
.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

});
