// Datos de ejemplo
const users = [
    {
        nombre: "Omar",
        apellidos: "Ballesteros",
        telefono: "666999857",
        email: "correo@gmail.com",
        sexo: "M"
    },
    {
        nombre: "Santiago",
        apellidos: "Rojas",
        telefono: "888545987",
        email: "correo2@gmail.com",
        sexo: "M"
    },
    {
        nombre: "Natalia",
        apellidos: "Hernandez",
        telefono: "654123987",
        email: "laura@mail.com",
        sexo: "F"
    }
];

// Referencias DOM
const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("search");

// Renderizar tabla
function renderTable(data) {
    tableBody.innerHTML = "";

    data.forEach(user => {
        const row = document.createElement("tr");
        row.className = "border-t border-slate-600";

        row.innerHTML = `
      <td class="p-4">${user.nombre}</td>
      <td class="p-4">${user.apellidos}</td>
      <td class="p-4">${user.telefono}</td>
      <td class="p-4">${user.email}</td>
      <td class="p-4 text-center">
        <span class="bg-cyan-600 px-2 py-1 rounded text-sm">
          ${user.sexo}
        </span>
      </td>
      <td class="p-4">
        <div class="flex justify-center gap-2">
          <button class="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded">
            Editar
          </button>
          <button class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded">
            Borrar
          </button>
        </div>
      </td>
    `;

        tableBody.appendChild(row);
    });
}

// Render inicial
renderTable(users);

// Buscador
if (searchInput) {
    searchInput.addEventListener("input", (e) => {
        const value = e.target.value.toLowerCase();

        const filteredUsers = users.filter(user =>
            user.nombre.toLowerCase().includes(value) ||
            user.apellidos.toLowerCase().includes(value)
        );

        renderTable(filteredUsers);
    });
}
