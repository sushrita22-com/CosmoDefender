// GET request
fetch("http://127.0.0.1:8000/hello")
  .then(response => response.json())
  .then(data => {
    console.log(data);
    document.getElementById("output").innerText = data.message;
  })
  .catch(error => console.error(error));

// POST request example
fetch("http://127.0.0.1:8000/data", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Sushrita" })
})
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
