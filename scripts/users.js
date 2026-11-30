function handleResponse(response) {
  return response.json();
}
const handleData = (data) => {
  let tableLines = "";
  let gridCards = "";
  for (let index = 0; index < data.length; index++) {
    const user = data[index];
    //creer une line dans un tableau pour afficher les user
    const tableLine = `
    
    <tr>
      <td>${user.name}</td>
      <td>${user.phone}</td>
      <td>${user.email}</td>
    </tr>
    `;
    tableLines = tableLines + tableLine;

    const gridLine = `
    <div class="col-md-6">
        <div class="user-card">
            <h5>${user.name}</h5>
            <p>📞 ${user.phone}</p>
            <p>✉️ ${user.email}</p>
        </div>
    </div>
`;

    gridCards = gridCards + gridLine;
  }

  document.getElementById("users-body").innerHTML = tableLines;
  document.getElementById("users-grid").innerHTML = gridCards;
};
function fetchUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => handleResponse(response))
    .then((data) => handleData(data));
}

// Recupération des élements HTML

const btnTable = document.getElementById("btn-table");
const btnGrid = document.getElementById("btn-grid");

const userTable = document.getElementById("users-table");
const userGrid = document.getElementById("users-grid");

// ajouter les Evenements.

//Quand on clique sur Tableau :

btnTable.addEventListener("click", () => {
  userTable.classList.remove("hidden");
  userGrid.classList.add("hidden");
});

// Quand on clique sur la Grille :

btnGrid.addEventListener("click", () => {
  userTable.classList.add("hidden");
  userGrid.classList.remove("hidden");
});
