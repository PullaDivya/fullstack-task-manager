async function register() {
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const msg = document.getElementById("msg");

  msg.innerText = "";

  if (!email || !password) {
    msg.innerText = "All fields required";
    msg.style.color = "red";
    return;
  }

  const res = await fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  msg.innerText = data.message;

  if (data.message === "Registration successful") {
    msg.style.color = "green";

    setTimeout(() => {
      window.location.href = "index.html"; 
    }, 1500);
  } else {
    msg.style.color = "red";
  }
}
