fetch("contador.php")
  .then(response => response.text())
  .then(num => {
    document.getElementById("profile-views").textContent = num;
  })
  .catch(err => console.error("Erro ao carregar visitas:", err));
