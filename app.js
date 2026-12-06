/* =========================================================
   CONFIGURACIÓN GENERAL
========================================================= */

const PROFILE_STORAGE_KEY =
  "restaurant_profiles_v1";

const TABLES_STORAGE_KEY =
  "restaurant_tables_v1";

const ORDERS_STORAGE_KEY =
  "restaurant_orders_v1";

const ADMIN_PASSWORD =
  "123456";


/* =========================================================
   PERFILES INICIALES
========================================================= */

const defaultProfiles = [
  {
    id: "mozo",
    name: "Mozo",
    role: "mozo",
    password: "1234"
  },

  {
    id: "encargado",
    name: "Encargado",
    role: "encargado",
    password: "1234"
  },

  {
    id: "cocina",
    name: "Cocina",
    role: "cocina",
    password: "1234"
  }
];


/* =========================================================
   MESAS INICIALES
========================================================= */

const defaultTables =
  Array.from(
    { length: 8 },

    (_, index) => ({
      id: `table-${index + 1}`,

      members: [
        index + 1
      ],

      occupied: false,

      orderId: null
    })
  );


/* =========================================================
   MENÚ DE PRUEBA

   Después podemos pasar esto a un JSON o
   administrarlo desde el perfil Encargado.
========================================================= */

const menuData = {

  "Cafetería": {

    "Café": [
      "Espresso",
      "Americano",
      "Cortado",
      "Café con leche",
      "Capuccino",
      "Latte"
    ],

    "Infusiones": [
      "Té",
      "Té con leche",
      "Té verde",
      "Mate cocido"
    ],

    "Fríos": [
      "Café frío",
      "Iced latte",
      "Limonada"
    ]

  },


  "Cócteles": {

    "Aperitivos": [
      "Aperol Spritz",
      "Campari",
      "Vermouth"
    ],

    "Clásicos": [
      "Gin Tonic",
      "Mojito",
      "Negroni",
      "Caipirinha"
    ],

    "Sin alcohol": [
      "Limonada",
      "Pomelada",
      "Mojito sin alcohol"
    ]

  },


  "Pizzería": {

    "Clásicas": [
      "Muzzarella",
      "Napolitana",
      "Fugazzeta",
      "Jamón y morrones"
    ],

    "Especiales": [
      "Cuatro quesos",
      "Rúcula y crudo",
      "Provolone"
    ]

  },


  "Cocina": {

    "Entradas": [
      "Papas fritas",
      "Provoleta",
      "Empanadas",
      "Tabla de quesos"
    ],

    "Principales": [
      "Milanesa",
      "Hamburguesa",
      "Pasta",
      "Ensalada"
    ],

    "Postres": [
      "Flan",
      "Helado",
      "Brownie",
      "Cheesecake"
    ]

  }

};


/* =========================================================
   ELEMENTOS DOM
========================================================= */

const loginView =
  document.getElementById(
    "loginView"
  );

const roleApp =
  document.getElementById(
    "roleApp"
  );

const profilesContainer =
  document.getElementById(
    "profiles"
  );

const adminButton =
  document.getElementById(
    "adminButton"
  );

const modalOverlay =
  document.getElementById(
    "modalOverlay"
  );

const modalCard =
  document.getElementById(
    "modalCard"
  );

const modalContent =
  document.getElementById(
    "modalContent"
  );

const closeModalButton =
  document.getElementById(
    "closeModal"
  );

const toastElement =
  document.getElementById(
    "toast"
  );


/* =========================================================
   ESTADO
========================================================= */

let profiles =
  loadProfiles();

let tables =
  loadTables();

let orders =
  loadOrders();

let currentUser =
  null;

let currentWaiterTab =
  "inicio";

let currentManagerTab =
  "pedidos";

let currentStatsMonth =
  monthKey(
    new Date()
  );

let draggedTableId =
  null;

let toastTimeout =
  null;


/* =========================================================
   STORAGE
========================================================= */

function deepClone(value) {

  return JSON.parse(
    JSON.stringify(value)
  );

}


function loadJSON(
  key,
  fallback
) {

  const stored =
    localStorage.getItem(key);


  if (!stored) {

    localStorage.setItem(
      key,
      JSON.stringify(
        fallback
      )
    );

    return deepClone(
      fallback
    );

  }


  try {

    return JSON.parse(
      stored
    );

  }

  catch {

    return deepClone(
      fallback
    );

  }

}


function loadProfiles() {

  return loadJSON(
    PROFILE_STORAGE_KEY,
    defaultProfiles
  );

}


function loadTables() {

  return loadJSON(
    TABLES_STORAGE_KEY,
    defaultTables
  );

}


function loadOrders() {

  return loadJSON(
    ORDERS_STORAGE_KEY,
    []
  );

}


function saveProfiles() {

  localStorage.setItem(
    PROFILE_STORAGE_KEY,
    JSON.stringify(
      profiles
    )
  );

}


function saveTables() {

  localStorage.setItem(
    TABLES_STORAGE_KEY,
    JSON.stringify(
      tables
    )
  );

}


function saveOrders() {

  localStorage.setItem(
    ORDERS_STORAGE_KEY,
    JSON.stringify(
      orders
    )
  );

}


/* =========================================================
   UTILIDADES
========================================================= */

function escapeHTML(value) {

  return String(value)

    .replaceAll(
      "&",
      "&amp;"
    )

    .replaceAll(
      "<",
      "&lt;"
    )

    .replaceAll(
      ">",
      "&gt;"
    )

    .replaceAll(
      '"',
      "&quot;"
    )

    .replaceAll(
      "'",
      "&#039;"
    );

}


function generateId(prefix) {

  if (
    window.crypto &&
    crypto.randomUUID
  ) {

    return (
      prefix +
      "-" +
      crypto.randomUUID()
    );

  }


  return (
    prefix +
    "-" +
    Date.now() +
    "-" +
    Math.random()
      .toString(16)
      .slice(2)
  );

}


function roleLabel(role) {

  const labels = {
    mozo: "Mozo",
    cocina: "Cocina",
    encargado: "Encargado"
  };


  return (
    labels[role] ||
    role
  );

}


function localDateKey(date) {

  const year =
    date.getFullYear();

  const month =
    String(
      date.getMonth() + 1
    ).padStart(
      2,
      "0"
    );

  const day =
    String(
      date.getDate()
    ).padStart(
      2,
      "0"
    );


  return (
    `${year}-${month}-${day}`
  );

}


function monthKey(date) {

  const year =
    date.getFullYear();

  const month =
    String(
      date.getMonth() + 1
    ).padStart(
      2,
      "0"
    );


  return (
    `${year}-${month}`
  );

}


function formatTime(value) {

  if (!value) {
    return "";
  }


  return new Date(
    value
  ).toLocaleTimeString(
    "es-AR",
    {
      hour: "2-digit",
      minute: "2-digit"
    }
  );

}


function formatDate(value) {

  if (!value) {
    return "";
  }


  return new Date(
    value
  ).toLocaleDateString(
    "es-AR"
  );

}


function tableNumbers(table) {

  return [
    ...table.members
  ].sort(
    (a, b) =>
      a - b
  );

}


function tableLabel(table) {

  const numbers =
    tableNumbers(table);


  if (
    numbers.length === 1
  ) {

    return (
      `Mesa ${numbers[0]}`
    );

  }


  return (
    `Mesa ${numbers[0]} (Mesa ${numbers.join("+")})`
  );

}


function getTableById(id) {

  return tables.find(
    table =>
      table.id === id
  );

}


function getOrderById(id) {

  return orders.find(
    order =>
      order.id === id
  );

}


function sortTables() {

  tables.sort(
    (a, b) =>

      Math.min(
        ...a.members
      )

      -

      Math.min(
        ...b.members
      )
  );

}


function showToast(message) {

  clearTimeout(
    toastTimeout
  );


  toastElement.textContent =
    message;


  toastElement.classList.add(
    "show"
  );


  toastTimeout =
    setTimeout(
      () => {

        toastElement.classList.remove(
          "show"
        );

      },
      2600
    );

}


/* =========================================================
   ICONOS
========================================================= */

function profileIcon(role) {

  if (
    role === "cocina"
  ) {

    return `
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
      >

        <path d="M6 13.5h12"></path>
        <path d="M8 13.5V20"></path>
        <path d="M16 13.5V20"></path>
        <path d="M5 20h14"></path>

        <path
          d="
            M7.5 13.5
            C5.5 13.5 4 12 4 10
            C4 8.3 5.1 6.9 6.7 6.5
            C7 4.5 8.8 3 11 3
            C13 3 14.6 4.1 15.3 5.8
            C17.9 5.6 20 7.5 20 10
            C20 12 18.5 13.5 16.5 13.5
          "
        ></path>

      </svg>
    `;

  }


  return `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
    >

      <circle
        cx="12"
        cy="8"
        r="3.5"
      ></circle>

      <path
        d="
          M5.5 20
          C5.5 16.5 8.4 14 12 14
          C15.6 14 18.5 16.5 18.5 20
        "
      ></path>

    </svg>
  `;

}


/* =========================================================
   LOGIN
========================================================= */

function renderProfiles() {

  profilesContainer.innerHTML =
    "";


  profiles.forEach(
    (
      profile,
      index
    ) => {

      const button =
        document.createElement(
          "button"
        );


      button.type =
        "button";

      button.className =
        "profile-card";

      button.style.setProperty(
        "--delay",
        index
      );


      button.innerHTML = `

        <div
          class="profile-icon"
        >
          ${profileIcon(
            profile.role
          )}
        </div>


        <div>

          <span
            class="profile-name"
          >
            ${escapeHTML(
              profile.name
            )}
          </span>

          <span
            class="profile-role"
          >
            ${escapeHTML(
              roleLabel(
                profile.role
              )
            )}
          </span>

        </div>


        <span
          class="profile-arrow"
        >
          →
        </span>

      `;


      button.addEventListener(
        "click",
        () =>
          openProfileLogin(
            profile.id
          )
      );


      profilesContainer.appendChild(
        button
      );

    }
  );

}


function openProfileLogin(
  profileId
) {

  const profile =
    profiles.find(
      item =>
        item.id ===
        profileId
    );


  if (!profile) {
    return;
  }


  openModal({

    content: `

      <div
        class="modal-icon"
      >
        ${profileIcon(
          profile.role
        )}
      </div>

      <h2
        class="modal-title"
      >
        ${escapeHTML(
          profile.name
        )}
      </h2>

      <p
        class="modal-description"
      >
        Ingresá la contraseña del perfil para continuar.
      </p>


      <form
        id="profileLoginForm"
      >

        <div
          class="form-group"
        >

          <label>
            Contraseña
          </label>

          <input
            id="profilePassword"
            class="form-control"
            type="password"
            autocomplete="current-password"
            placeholder="Ingresá tu contraseña"
          >

          <div
            id="profileError"
            class="error-message"
          ></div>

        </div>


        <button
          class="primary-button"
          type="submit"
        >
          Ingresar
        </button>

      </form>

    `

  });


  const form =
    document.getElementById(
      "profileLoginForm"
    );

  const input =
    document.getElementById(
      "profilePassword"
    );

  const error =
    document.getElementById(
      "profileError"
    );


  setTimeout(
    () =>
      input.focus(),
    120
  );


  form.addEventListener(
    "submit",
    event => {

      event.preventDefault();


      if (
        input.value !==
        profile.password
      ) {

        error.textContent =
          "Contraseña incorrecta.";

        input.select();

        return;

      }


      currentUser =
        profile;


      closeModal();

      enterRoleApp();

    }
  );

}


/* =========================================================
   CAMBIAR VISTA
========================================================= */

function enterRoleApp() {

  loginView.hidden =
    true;

  roleApp.hidden =
    false;


  if (
    currentUser.role ===
    "mozo"
  ) {

    currentWaiterTab =
      "inicio";

  }


  renderCurrentRole();

}


function logout() {

  currentUser =
    null;

  roleApp.hidden =
    true;

  loginView.hidden =
    false;

  renderProfiles();

}


function renderCurrentRole() {

  if (!currentUser) {
    return;
  }


  tables =
    loadTables();

  orders =
    loadOrders();


  if (
    currentUser.role ===
    "mozo"
  ) {

    renderWaiterApp();

    return;

  }


  if (
    currentUser.role ===
    "cocina"
  ) {

    renderKitchenApp();

    return;

  }


  if (
    currentUser.role ===
    "encargado"
  ) {

    renderManagerApp();

  }

}


/* =========================================================
   HEADER DE ROLES
========================================================= */

function roleHeaderHTML(
  actionsHTML = ""
) {

  return `

    <header
      class="role-header"
    >

      <div>

        <div
          class="role-label"
        >
          ${escapeHTML(
            roleLabel(
              currentUser.role
            )
          )}
        </div>

        <h1
          class="role-name"
        >
          ${escapeHTML(
            currentUser.name
          )}
        </h1>

        ${
          actionsHTML
            ? `
              <div
                class="role-actions"
              >
                ${actionsHTML}
              </div>
            `
            : ""
        }

      </div>


      <div
        class="top-right-actions"
      >

        <button
          class="ghost-button"
          id="logoutButton"
          type="button"
        >
          Cerrar sesión
        </button>

      </div>

    </header>

  `;

}


function bindLogout() {

  document
    .getElementById(
      "logoutButton"
    )
    ?.addEventListener(
      "click",
      logout
    );

}


/* =========================================================
   MOZO
========================================================= */

function renderWaiterApp() {

  const waiterActions = `

    <button
      id="newOrderButton"
      class="action-button"
      type="button"
    >
      Tomar pedido
    </button>


    <button
      id="addTableButton"
      class="outline-button"
      type="button"
    >
      + Añadir mesa
    </button>

  `;


  roleApp.innerHTML = `

    ${roleHeaderHTML(
      waiterActions
    )}


    <nav
      class="role-tabs"
    >

      <button
        class="role-tab ${
          currentWaiterTab ===
          "inicio"
            ? "active"
            : ""
        }"
        data-waiter-tab="inicio"
      >
        Inicio
      </button>


      <button
        class="role-tab ${
          currentWaiterTab ===
          "terminados"
            ? "active"
            : ""
        }"
        data-waiter-tab="terminados"
      >
        Pedidos terminados de hoy
      </button>


      <button
        class="role-tab ${
          currentWaiterTab ===
          "estadisticas"
            ? "active"
            : ""
        }"
        data-waiter-tab="estadisticas"
      >
        Estadísticas
      </button>

    </nav>


    <main
      class="role-main"
    >

      ${waiterSectionHTML()}

    </main>

  `;


  bindLogout();

  bindWaiterNavigation();


  document
    .getElementById(
      "newOrderButton"
    )
    .addEventListener(
      "click",
      () =>
        openOrderModal()
    );


  document
    .getElementById(
      "addTableButton"
    )
    .addEventListener(
      "click",
      addTable
    );


  bindWaiterSectionEvents();

}


function bindWaiterNavigation() {

  document
    .querySelectorAll(
      "[data-waiter-tab]"
    )
    .forEach(
      button => {

        button.addEventListener(
          "click",
          () => {

            currentWaiterTab =
              button.dataset
                .waiterTab;

            renderWaiterApp();

          }
        );

      }
    );

}


function waiterSectionHTML() {

  if (
    currentWaiterTab ===
    "terminados"
  ) {

    return completedOrdersHTML();

  }


  if (
    currentWaiterTab ===
    "estadisticas"
  ) {

    return statisticsHTML();

  }


  return waiterHomeHTML();

}


/* =========================================================
   INICIO MOZO
========================================================= */

function waiterHomeHTML() {

  const activeOrders =
    orders
      .filter(
        order =>

          order.waiterId ===
          currentUser.id

          &&

          order.status !==
          "completed"
      )

      .sort(
        (a, b) =>
          new Date(
            b.createdAt
          )
          -
          new Date(
            a.createdAt
          )
      );


  return `

    <section
      class="section-block"
    >

      <div
        class="section-heading"
      >

        <div>

          <h2
            class="section-title"
          >
            Mesas
          </h2>

          <p
            class="section-description"
          >
            Verde = libre · Rojo = ocupada.
            Arrastrá una mesa libre sobre otra
            para unirlas.
          </p>

        </div>

      </div>


      <div
        class="tables-grid"
      >

        ${
          tables
            .slice()
            .sort(
              (a, b) =>
                Math.min(
                  ...a.members
                )
                -
                Math.min(
                  ...b.members
                )
            )
            .map(
              table =>
                waiterTableHTML(
                  table
                )
            )
            .join("")
        }

      </div>

    </section>


    <section
      class="section-block"
    >

      <div
        class="section-heading"
      >

        <div>

          <h2
            class="section-title"
          >
            Pedidos activos
          </h2>

          <p
            class="section-description"
          >
            Pedidos que todavía pertenecen
            a una mesa ocupada.
          </p>

        </div>

      </div>


      ${
        activeOrders.length
          ? `
            <div
              class="orders-grid"
            >
              ${
                activeOrders
                  .map(
                    order =>
                      waiterOrderCardHTML(
                        order
                      )
                  )
                  .join("")
              }
            </div>
          `
          : emptyStateHTML(
              "No hay pedidos activos",
              "Cuando confirmes un pedido aparecerá acá."
            )
      }

    </section>

  `;

}


function waiterTableHTML(
  table
) {

  const order =
    table.orderId
      ? getOrderById(
          table.orderId
        )
      : null;


  const combined =
    table.members.length > 1;


  return `

    <article
      class="
        table-card
        ${
          table.occupied
            ? "occupied"
            : "free"
        }
      "
      data-table-id="${escapeHTML(
        table.id
      )}"
      draggable="${
        table.occupied
          ? "false"
          : "true"
      }"
    >

      <div>

        <div
          class="table-status-row"
        >

          <span
            class="table-status"
          >

            <span
              class="status-dot"
            ></span>

            ${
              table.occupied
                ? "Ocupada"
                : "Libre"
            }

          </span>


          ${
            !table.occupied
              ? `
                <span
                  class="drag-handle"
                  title="Arrastrar mesa"
                >
                  ⋮⋮
                </span>
              `
              : ""
          }

        </div>


        <div
          class="table-name"
        >
          ${escapeHTML(
            tableLabel(
              table
            )
          )}
        </div>


        <div
          class="table-meta"
        >

          ${
            order
              ? `
                ${order.diners}
                comensal${
                  order.diners === 1
                    ? ""
                    : "es"
                }
                · ${formatTime(
                  order.createdAt
                )}
              `
              : (
                  combined
                    ? `${table.members.length} mesas unidas`
                    : "Disponible"
                )
          }

        </div>

      </div>


      <div
        class="table-footer"
      >

        <span
          class="table-hint"
        >
          ${
            table.occupied
              ? "Pedido activo"
              : "Arrastrar para unir"
          }
        </span>


        ${
          combined &&
          !table.occupied
            ? `
              <button
                class="mini-button"
                data-table-action="separate"
                data-table-id="${escapeHTML(
                  table.id
                )}"
                type="button"
              >
                Separar
              </button>
            `
            : ""
        }

      </div>

    </article>

  `;

}


/* =========================================================
   UNIR / SEPARAR MESAS
========================================================= */

function bindTableDragAndDrop() {

  document
    .querySelectorAll(
      '.table-card[draggable="true"]'
    )
    .forEach(
      card => {

        card.addEventListener(
          "dragstart",
          event => {

            draggedTableId =
              card.dataset
                .tableId;

            card.classList.add(
              "dragging"
            );


            event
              .dataTransfer
              .setData(
                "text/plain",
                draggedTableId
              );

          }
        );


        card.addEventListener(
          "dragend",
          () => {

            draggedTableId =
              null;


            document
              .querySelectorAll(
                ".table-card"
              )
              .forEach(
                item => {

                  item.classList.remove(
                    "dragging",
                    "drag-over"
                  );

                }
              );

          }
        );


        card.addEventListener(
          "dragover",
          event => {

            if (
              draggedTableId &&
              draggedTableId !==
              card.dataset.tableId
            ) {

              event.preventDefault();

              card.classList.add(
                "drag-over"
              );

            }

          }
        );


        card.addEventListener(
          "dragleave",
          () => {

            card.classList.remove(
              "drag-over"
            );

          }
        );


        card.addEventListener(
          "drop",
          event => {

            event.preventDefault();


            const targetId =
              card.dataset
                .tableId;


            card.classList.remove(
              "drag-over"
            );


            if (
              draggedTableId &&
              targetId !==
              draggedTableId
            ) {

              mergeTables(
                draggedTableId,
                targetId
              );

            }

          }
        );

      }
    );

}


function mergeTables(
  firstId,
  secondId
) {

  const first =
    getTableById(
      firstId
    );

  const second =
    getTableById(
      secondId
    );


  if (
    !first ||
    !second
  ) {

    return;

  }


  if (
    first.occupied ||
    second.occupied
  ) {

    showToast(
      "Solo se pueden unir mesas libres."
    );

    return;

  }


  const members =
    [
      ...new Set([
        ...first.members,
        ...second.members
      ])
    ]
    .sort(
      (a, b) =>
        a - b
    );


  tables =
    tables.filter(
      table =>

        table.id !==
        firstId

        &&

        table.id !==
        secondId
    );


  tables.push({

    id:
      generateId(
        "group"
      ),

    members,

    occupied:
      false,

    orderId:
      null

  });


  sortTables();

  saveTables();

  showToast(
    `Mesas ${members.join(" + ")} unidas.`
  );

  renderWaiterApp();

}


function separateTable(
  tableId
) {

  const table =
    getTableById(
      tableId
    );


  if (
    !table ||
    table.occupied
  ) {

    return;

  }


  tables =
    tables.filter(
      item =>
        item.id !==
        tableId
    );


  table.members.forEach(
    number => {

      tables.push({

        id:
          generateId(
            `table-${number}`
          ),

        members: [
          number
        ],

        occupied:
          false,

        orderId:
          null

      });

    }
  );


  sortTables();

  saveTables();

  showToast(
    "Las mesas fueron separadas."
  );

  renderWaiterApp();

}


function addTable() {

  const allNumbers =
    tables.flatMap(
      table =>
        table.members
    );


  const nextNumber =
    allNumbers.length
      ? Math.max(
          ...allNumbers
        ) + 1
      : 1;


  tables.push({

    id:
      generateId(
        `table-${nextNumber}`
      ),

    members: [
      nextNumber
    ],

    occupied:
      false,

    orderId:
      null

  });


  sortTables();

  saveTables();

  showToast(
    `Mesa ${nextNumber} añadida.`
  );

  renderWaiterApp();

}


/* =========================================================
   TOMAR PEDIDO
========================================================= */

function openOrderModal(
  orderId = null,
  purpose = "new"
) {

  const existingOrder =
    orderId
      ? getOrderById(
          orderId
        )
      : null;


  const freeTables =
    tables.filter(
      table =>
        !table.occupied
    );


  if (
    !existingOrder &&
    freeTables.length === 0
  ) {

    showToast(
      "No hay mesas libres."
    );

    return;

  }


  let draftItems =
    existingOrder
      ? deepClone(
          existingOrder.items || []
        )
      : [];


  const initialMode =
    existingOrder?.mode ||
    "manual";


  const title =
    purpose === "new"
      ? "Tomar pedido"
      : purpose === "add"
        ? "Agregar al pedido"
        : "Editar pedido";


  openModal({

    wide: true,

    content: `

      <h2
        class="modal-title"
      >
        ${title}
      </h2>


      <p
        class="modal-description"
      >
        ${
          existingOrder
            ? escapeHTML(
                existingOrder.tableLabel
              )
            : "Seleccioná la mesa y registrá el pedido."
        }
      </p>


      <form
        id="orderForm"
      >

        <div
          class="form-grid"
        >

          <div
            class="form-group"
            style="margin-top:0;"
          >

            <label>
              Mesa
            </label>


            ${
              existingOrder
                ? `
                  <input
                    class="form-control"
                    value="${escapeHTML(
                      existingOrder.tableLabel
                    )}"
                    disabled
                  >
                `
                : `
                  <select
                    id="orderTable"
                    class="form-control"
                    required
                  >

                    <option
                      value=""
                    >
                      Elegir mesa
                    </option>

                    ${
                      freeTables
                        .map(
                          table => `
                            <option
                              value="${escapeHTML(
                                table.id
                              )}"
                            >
                              ${escapeHTML(
                                tableLabel(
                                  table
                                )
                              )}
                            </option>
                          `
                        )
                        .join("")
                    }

                  </select>
                `
            }

          </div>


          <div
            class="form-group"
            style="margin-top:0;"
          >

            <label>
              Cantidad de comensales
            </label>

            <input
              id="orderDiners"
              class="form-control"
              type="number"
              min="1"
              inputmode="numeric"
              placeholder="Ej: 4"
              value="${
                existingOrder
                  ? existingOrder.diners
                  : ""
              }"
              required
            >

          </div>

        </div>


        <div
          class="order-mode"
        >

          <button
            type="button"
            class="
              mode-button
              ${
                initialMode ===
                "manual"
                  ? "active"
                  : ""
              }
            "
            data-order-mode="manual"
          >
            Tipear pedido
          </button>


          <button
            type="button"
            class="
              mode-button
              ${
                initialMode ===
                "menu"
                  ? "active"
                  : ""
              }
            "
            data-order-mode="menu"
          >
            Usar desplegables
          </button>

        </div>


        <div
          id="modeSelected"
          class="mode-selected"
        ></div>


        <div
          id="manualPanel"
          class="mode-panel"
        >

          <label
            class="field"
          >
            <span
              style="
                display:block;
                margin-bottom:8px;
                font-size:12px;
                color:#d4c1b3;
              "
            >
              Pedido
            </span>

            <textarea
              id="manualOrder"
              class="form-control"
              placeholder="Ej: 2 milanesas con papas, una sin sal..."
            >${
              existingOrder
                ? escapeHTML(
                    existingOrder.manualText || ""
                  )
                : ""
            }</textarea>

          </label>

        </div>


        <div
          id="menuPanel"
          class="mode-panel"
          hidden
        >

          <div
            class="menu-selector-grid"
          >

            <select
              id="categorySelect"
              class="form-control"
            >
              <option value="">
                Categoría
              </option>
            </select>


            <select
              id="subcategorySelect"
              class="form-control"
              disabled
            >
              <option value="">
                Subcategoría
              </option>
            </select>


            <select
              id="productSelect"
              class="form-control"
              disabled
            >
              <option value="">
                Producto
              </option>
            </select>

          </div>


          <div
            id="selectedPath"
            class="selected-path"
          >
            Seleccioná una categoría.
          </div>


          <div
            class="add-menu-row"
          >

            <input
              id="productQty"
              class="form-control"
              type="number"
              min="1"
              value="1"
            >


            <button
              id="addProductButton"
              class="secondary-button"
              type="button"
            >
              + Agregar producto
            </button>

          </div>


          <div
            id="draftItems"
            class="draft-items"
          ></div>

        </div>


        <div
          id="orderError"
          class="error-message"
        ></div>


        <button
          class="primary-button"
          type="submit"
        >
          Confirmar pedido
        </button>

      </form>

    `

  });


  let currentMode =
    initialMode;


  const manualPanel =
    document.getElementById(
      "manualPanel"
    );

  const menuPanel =
    document.getElementById(
      "menuPanel"
    );

  const modeSelected =
    document.getElementById(
      "modeSelected"
    );


  function setMode(mode) {

    currentMode =
      mode;


    document
      .querySelectorAll(
        "[data-order-mode]"
      )
      .forEach(
        button => {

          button.classList.toggle(
            "active",
            button.dataset
              .orderMode ===
              mode
          );

        }
      );


    manualPanel.hidden =
      mode !==
      "manual";

    menuPanel.hidden =
      mode !==
      "menu";


    modeSelected.textContent =
      mode ===
      "manual"
        ? "Opción elegida: pedido tipeado"
        : "Opción elegida: desplegables del menú";

  }


  document
    .querySelectorAll(
      "[data-order-mode]"
    )
    .forEach(
      button => {

        button.addEventListener(
          "click",
          () =>
            setMode(
              button.dataset
                .orderMode
            )
        );

      }
    );


  setMode(
    initialMode
  );


  const categorySelect =
    document.getElementById(
      "categorySelect"
    );

  const subcategorySelect =
    document.getElementById(
      "subcategorySelect"
    );

  const productSelect =
    document.getElementById(
      "productSelect"
    );

  const selectedPath =
    document.getElementById(
      "selectedPath"
    );


  Object.keys(
    menuData
  )
  .forEach(
    category => {

      const option =
        document.createElement(
          "option"
        );

      option.value =
        category;

      option.textContent =
        category;

      categorySelect.appendChild(
        option
      );

    }
  );


  categorySelect.addEventListener(
    "change",
    () => {

      subcategorySelect.innerHTML =
        `
          <option value="">
            Subcategoría
          </option>
        `;

      productSelect.innerHTML =
        `
          <option value="">
            Producto
          </option>
        `;


      productSelect.disabled =
        true;


      const category =
        categorySelect.value;


      if (!category) {

        subcategorySelect.disabled =
          true;

        selectedPath.textContent =
          "Seleccioná una categoría.";

        return;

      }


      subcategorySelect.disabled =
        false;


      Object.keys(
        menuData[
          category
        ]
      )
      .forEach(
        subcategory => {

          const option =
            document.createElement(
              "option"
            );

          option.value =
            subcategory;

          option.textContent =
            subcategory;

          subcategorySelect.appendChild(
            option
          );

        }
      );


      selectedPath.textContent =
        `Seleccionado: ${category}`;

    }
  );


  subcategorySelect.addEventListener(
    "change",
    () => {

      productSelect.innerHTML =
        `
          <option value="">
            Producto
          </option>
        `;


      const category =
        categorySelect.value;

      const subcategory =
        subcategorySelect.value;


      if (
        !category ||
        !subcategory
      ) {

        productSelect.disabled =
          true;

        return;

      }


      productSelect.disabled =
        false;


      menuData[
        category
      ][
        subcategory
      ]
      .forEach(
        product => {

          const option =
            document.createElement(
              "option"
            );

          option.value =
            product;

          option.textContent =
            product;

          productSelect.appendChild(
            option
          );

        }
      );


      selectedPath.textContent =
        `Seleccionado: ${category} → ${subcategory}`;

    }
  );


  productSelect.addEventListener(
    "change",
    () => {

      if (
        productSelect.value
      ) {

        selectedPath.textContent =
          `Seleccionado: ${categorySelect.value} → ${subcategorySelect.value} → ${productSelect.value}`;

      }

    }
  );


  function renderDraftItems() {

    const container =
      document.getElementById(
        "draftItems"
      );


    if (
      draftItems.length ===
      0
    ) {

      container.innerHTML =
        `
          <div
            class="selected-path"
          >
            Todavía no agregaste productos.
          </div>
        `;

      return;

    }


    container.innerHTML =
      draftItems
        .map(
          (
            item,
            index
          ) => `

            <div
              class="draft-item"
            >

              <span>
                ${item.quantity} ×
                ${escapeHTML(
                  item.product
                )}
                ·
                ${escapeHTML(
                  item.category
                )}
              </span>


              <button
                class="remove-item"
                type="button"
                data-remove-draft="${index}"
              >
                ×
              </button>

            </div>

          `
        )
        .join("");


    container
      .querySelectorAll(
        "[data-remove-draft]"
      )
      .forEach(
        button => {

          button.addEventListener(
            "click",
            () => {

              draftItems.splice(
                Number(
                  button.dataset
                    .removeDraft
                ),
                1
              );

              renderDraftItems();

            }
          );

        }
      );

  }


  renderDraftItems();


  document
    .getElementById(
      "addProductButton"
    )
    .addEventListener(
      "click",
      () => {

        const category =
          categorySelect.value;

        const subcategory =
          subcategorySelect.value;

        const product =
          productSelect.value;

        const quantity =
          Math.max(
            1,
            Number(
              document
                .getElementById(
                  "productQty"
                )
                .value
            ) || 1
          );


        if (
          !category ||
          !subcategory ||
          !product
        ) {

          showToast(
            "Elegí categoría, subcategoría y producto."
          );

          return;

        }


        draftItems.push({

          category,

          subcategory,

          product,

          quantity

        });


        renderDraftItems();

      }
    );


  document
    .getElementById(
      "orderForm"
    )
    .addEventListener(
      "submit",
      event => {

        event.preventDefault();


        const error =
          document.getElementById(
            "orderError"
          );


        const diners =
          Number(
            document
              .getElementById(
                "orderDiners"
              )
              .value
          );


        const manualText =
          document
            .getElementById(
              "manualOrder"
            )
            .value
            .trim();


        if (
          !diners ||
          diners < 1
        ) {

          error.textContent =
            "Ingresá la cantidad de comensales.";

          return;

        }


        if (
          currentMode ===
          "manual" &&
          !manualText
        ) {

          error.textContent =
            "Escribí el pedido.";

          return;

        }


        if (
          currentMode ===
          "menu" &&
          draftItems.length ===
          0
        ) {

          error.textContent =
            "Agregá al menos un producto.";

          return;

        }


        if (
          existingOrder
        ) {

          existingOrder.diners =
            diners;

          existingOrder.mode =
            currentMode;

          existingOrder.manualText =
            manualText;

          existingOrder.items =
            draftItems;

          existingOrder.updatedAt =
            new Date()
              .toISOString();


          saveOrders();

          closeModal();

          showToast(
            "Pedido actualizado."
          );

          renderCurrentRole();

          return;

        }


        const tableId =
          document
            .getElementById(
              "orderTable"
            )
            .value;


        const table =
          getTableById(
            tableId
          );


        if (
          !table ||
          table.occupied
        ) {

          error.textContent =
            "Elegí una mesa libre.";

          return;

        }


        const now =
          new Date();


        const newOrder = {

          id:
            generateId(
              "order"
            ),

          tableGroupId:
            table.id,

          tableMembers:
            [
              ...table.members
            ],

          tableLabel:
            tableLabel(
              table
            ),

          diners,

          mode:
            currentMode,

          manualText,

          items:
            draftItems,

          waiterId:
            currentUser.id,

          waiterName:
            currentUser.name,

          status:
            "confirmed",

          createdAt:
            now.toISOString(),

          updatedAt:
            now.toISOString(),

          deliveredAt:
            null,

          completedAt:
            null,

          dateKey:
            localDateKey(
              now
            )

        };


        orders.push(
          newOrder
        );


        table.occupied =
          true;

        table.orderId =
          newOrder.id;


        saveOrders();

        saveTables();

        closeModal();


        showToast(
          "Pedido confirmado y enviado a Cocina y Encargado."
        );


        renderCurrentRole();

      }
    );

}


/* =========================================================
   TARJETAS DE PEDIDO
========================================================= */

function orderPreview(
  order
) {

  if (
    order.manualText
  ) {

    const text =
      order.manualText;


    return (
      text.length > 100
        ? (
            text.slice(
              0,
              100
            )
            +
            "…"
          )
        : text
    );

  }


  if (
    order.items?.length
  ) {

    return order.items
      .slice(
        0,
        3
      )
      .map(
        item =>
          `${item.quantity}× ${item.product}`
      )
      .join(" · ");

  }


  return "Sin detalle.";

}


function waiterOrderCardHTML(
  order
) {

  const statusText =
    order.status ===
    "delivered"
      ? "Entregado"
      : "En preparación";


  return `

    <article
      class="order-card"
    >

      <div
        class="order-top"
      >

        <div>

          <div
            class="order-table"
          >
            ${escapeHTML(
              order.tableLabel
            )}
          </div>

          <div
            class="order-subtitle"
          >
            ${order.diners}
            comensal${
              order.diners === 1
                ? ""
                : "es"
            }
            · ${formatTime(
              order.createdAt
            )}
          </div>

        </div>


        <span
          class="
            status-chip
            ${
              order.status ===
              "delivered"
                ? "delivered"
                : "preparing"
            }
          "
        >
          ${statusText}
        </span>

      </div>


      <div
        class="order-preview"
      >
        ${escapeHTML(
          orderPreview(
            order
          )
        )}
      </div>


      <div
        class="order-actions"
      >

        <button
          class="card-action"
          data-order-action="detail"
          data-order-id="${order.id}"
        >
          Ver detalle
        </button>


        <button
          class="card-action"
          data-order-action="edit"
          data-order-id="${order.id}"
        >
          Editar
        </button>


        <button
          class="card-action"
          data-order-action="add"
          data-order-id="${order.id}"
        >
          + Agregar
        </button>


        ${
          order.status !==
          "delivered"
            ? `
              <button
                class="card-action positive"
                data-order-action="delivered"
                data-order-id="${order.id}"
              >
                Pedido entregado
              </button>
            `
            : ""
        }


        <button
          class="card-action finish"
          data-order-action="finish"
          data-order-id="${order.id}"
        >
          Pedido listo · liberar mesa
        </button>


        <button
          class="card-action danger"
          data-order-action="delete"
          data-order-id="${order.id}"
        >
          Eliminar
        </button>

      </div>

    </article>

  `;

}


/* =========================================================
   ACCIONES DEL PEDIDO
========================================================= */

function bindOrderActions() {

  document
    .querySelectorAll(
      "[data-order-action]"
    )
    .forEach(
      button => {

        button.addEventListener(
          "click",
          () => {

            const action =
              button.dataset
                .orderAction;

            const orderId =
              button.dataset
                .orderId;


            if (
              action ===
              "detail"
            ) {

              openOrderDetail(
                orderId
              );

            }


            if (
              action ===
              "edit"
            ) {

              openOrderModal(
                orderId,
                "edit"
              );

            }


            if (
              action ===
              "add"
            ) {

              openOrderModal(
                orderId,
                "add"
              );

            }


            if (
              action ===
              "delivered"
            ) {

              markOrderDelivered(
                orderId
              );

            }


            if (
              action ===
              "finish"
            ) {

              finishOrder(
                orderId
              );

            }


            if (
              action ===
              "delete"
            ) {

              deleteOrder(
                orderId
              );

            }

          }
        );

      }
    );

}


function markOrderDelivered(
  orderId
) {

  const order =
    getOrderById(
      orderId
    );


  if (!order) {
    return;
  }


  order.status =
    "delivered";

  order.deliveredAt =
    new Date()
      .toISOString();

  order.updatedAt =
    new Date()
      .toISOString();


  saveOrders();

  showToast(
    "Pedido marcado como entregado."
  );

  renderCurrentRole();

}


function finishOrder(
  orderId
) {

  const order =
    getOrderById(
      orderId
    );


  if (!order) {
    return;
  }


  const table =
    tables.find(
      item =>
        item.orderId ===
        order.id
    );


  if (table) {

    table.occupied =
      false;

    table.orderId =
      null;

  }


  const now =
    new Date();


  order.status =
    "completed";

  order.completedAt =
    now.toISOString();

  order.updatedAt =
    now.toISOString();


  saveTables();

  saveOrders();


  showToast(
    "Pedido terminado. La mesa quedó libre."
  );

  renderCurrentRole();

}


function deleteOrder(
  orderId
) {

  const order =
    getOrderById(
      orderId
    );


  if (!order) {
    return;
  }


  const confirmed =
    confirm(
      `¿Eliminar el pedido de ${order.tableLabel}?`
    );


  if (!confirmed) {
    return;
  }


  const table =
    tables.find(
      item =>
        item.orderId ===
        orderId
    );


  if (table) {

    table.occupied =
      false;

    table.orderId =
      null;

  }


  orders =
    orders.filter(
      item =>
        item.id !==
        orderId
    );


  saveTables();

  saveOrders();

  showToast(
    "Pedido eliminado."
  );

  renderCurrentRole();

}


/* =========================================================
   DETALLE PEDIDO
========================================================= */

function openOrderDetail(
  orderId
) {

  const order =
    getOrderById(
      orderId
    );


  if (!order) {
    return;
  }


  const itemsHTML =
    order.items?.length
      ? `
        <ul>
          ${
            order.items
              .map(
                item => `
                  <li>
                    ${item.quantity} ×
                    ${escapeHTML(
                      item.product
                    )}
                    —
                    ${escapeHTML(
                      item.category
                    )}
                    /
                    ${escapeHTML(
                      item.subcategory
                    )}
                  </li>
                `
              )
              .join("")
          }
        </ul>
      `
      : "";


  const manualHTML =
    order.manualText
      ? `
        <p>
          ${escapeHTML(
            order.manualText
          )}
        </p>
      `
      : "";


  openModal({

    wide: true,

    content: `

      <h2
        class="modal-title"
      >
        ${escapeHTML(
          order.tableLabel
        )}
      </h2>


      <p
        class="modal-description"
      >
        Detalle completo del pedido.
      </p>


      <div
        class="detail-grid"
      >

        <div
          class="detail-box"
        >
          <span>
            Mozo
          </span>

          <strong>
            ${escapeHTML(
              order.waiterName
            )}
          </strong>
        </div>


        <div
          class="detail-box"
        >
          <span>
            Comensales
          </span>

          <strong>
            ${order.diners}
          </strong>
        </div>


        <div
          class="detail-box"
        >
          <span>
            Hora
          </span>

          <strong>
            ${formatTime(
              order.createdAt
            )}
          </strong>
        </div>


        <div
          class="detail-box"
        >
          <span>
            Estado
          </span>

          <strong>
            ${
              order.status ===
              "completed"
                ? "Terminado"
                : order.status ===
                  "delivered"
                  ? "Entregado"
                  : "En preparación"
            }
          </strong>
        </div>

      </div>


      <div
        class="detail-content"
      >
        ${manualHTML}
        ${itemsHTML}
      </div>

    `

  });

}


/* =========================================================
   PEDIDOS TERMINADOS
========================================================= */

function completedOrdersHTML() {

  const today =
    localDateKey(
      new Date()
    );


  const completed =
    orders

      .filter(
        order =>

          order.waiterId ===
          currentUser.id

          &&

          order.status ===
          "completed"

          &&

          order.completedAt

          &&

          localDateKey(
            new Date(
              order.completedAt
            )
          ) ===
          today
      )

      .sort(
        (a, b) =>
          new Date(
            b.completedAt
          )
          -
          new Date(
            a.completedAt
          )
      );


  return `

    <section
      class="section-block"
    >

      <div
        class="section-heading"
      >

        <div>

          <h2
            class="section-title"
          >
            Pedidos terminados de hoy
          </h2>

          <p
            class="section-description"
          >
            Historial de mesas liberadas durante la jornada.
          </p>

        </div>

      </div>


      ${
        completed.length
          ? `
            <div
              class="orders-grid"
            >

              ${
                completed
                  .map(
                    order => `

                      <article
                        class="order-card"
                      >

                        <div
                          class="order-top"
                        >

                          <div>

                            <div
                              class="order-table"
                            >
                              ${escapeHTML(
                                order.tableLabel
                              )}
                            </div>

                            <div
                              class="order-subtitle"
                            >
                              ${order.diners}
                              comensales
                              · Finalizado
                              ${formatTime(
                                order.completedAt
                              )}
                            </div>

                          </div>


                          <span
                            class="status-chip completed"
                          >
                            Terminado
                          </span>

                        </div>


                        <div
                          class="order-preview"
                        >
                          ${escapeHTML(
                            orderPreview(
                              order
                            )
                          )}
                        </div>


                        <div
                          class="order-actions"
                        >

                          <button
                            class="card-action"
                            data-order-action="detail"
                            data-order-id="${order.id}"
                          >
                            Ver detalle
                          </button>

                        </div>

                      </article>

                    `
                  )
                  .join("")
              }

            </div>
          `
          : emptyStateHTML(
              "Todavía no hay pedidos terminados",
              "Cuando liberes una mesa, el pedido aparecerá acá."
            )
      }

    </section>

  `;

}


/* =========================================================
   ESTADÍSTICAS
========================================================= */

function monthLabel(
  key
) {

  const [
    year,
    month
  ] =
    key.split("-");


  const date =
    new Date(
      Number(year),
      Number(month) - 1,
      1
    );


  return date
    .toLocaleDateString(
      "es-AR",
      {
        month: "long",
        year: "numeric"
      }
    );

}


function statisticsHTML() {

  const months =
    [];


  for (
    let index = 0;
    index < 6;
    index++
  ) {

    const date =
      new Date();

    date.setMonth(
      date.getMonth() -
      index
    );


    months.push(
      monthKey(
        date
      )
    );

  }


  const finished =
    orders.filter(
      order =>

        order.waiterId ===
        currentUser.id

        &&

        order.status ===
        "completed"

        &&

        order.completedAt

        &&

        monthKey(
          new Date(
            order.completedAt
          )
        ) ===
        currentStatsMonth
    );


  const diners =
    finished.reduce(
      (
        total,
        order
      ) =>
        total +
        Number(
          order.diners || 0
        ),
      0
    );


  const average =
    finished.length
      ? (
          diners /
          finished.length
        ).toFixed(1)
      : "0";


  const delivered =
    finished.filter(
      order =>
        order.deliveredAt
    ).length;


  return `

    <section
      class="section-block"
    >

      <div
        class="section-heading"
      >

        <div>

          <h2
            class="section-title"
          >
            Estadísticas
          </h2>

          <p
            class="section-description"
          >
            Resumen de tu actividad por mes.
          </p>

        </div>

      </div>


      <div
        class="month-tabs"
      >

        ${
          months
            .map(
              key => `
                <button
                  class="
                    month-chip
                    ${
                      currentStatsMonth ===
                      key
                        ? "active"
                        : ""
                    }
                  "
                  data-stats-month="${key}"
                >
                  ${escapeHTML(
                    monthLabel(
                      key
                    )
                  )}
                </button>
              `
            )
            .join("")
        }

      </div>


      <div
        class="stats-grid"
      >

        <div
          class="stat-card"
        >
          <div
            class="stat-label"
          >
            Pedidos terminados
          </div>

          <div
            class="stat-value"
          >
            ${finished.length}
          </div>
        </div>


        <div
          class="stat-card"
        >
          <div
            class="stat-label"
          >
            Comensales atendidos
          </div>

          <div
            class="stat-value"
          >
            ${diners}
          </div>
        </div>


        <div
          class="stat-card"
        >
          <div
            class="stat-label"
          >
            Promedio por mesa
          </div>

          <div
            class="stat-value"
          >
            ${average}
          </div>
        </div>


        <div
          class="stat-card"
        >
          <div
            class="stat-label"
          >
            Pedidos entregados
          </div>

          <div
            class="stat-value"
          >
            ${delivered}
          </div>
        </div>

      </div>

    </section>

  `;

}


/* =========================================================
   EVENTOS DEL CONTENIDO MOZO
========================================================= */

function bindWaiterSectionEvents() {

  bindOrderActions();


  if (
    currentWaiterTab ===
    "inicio"
  ) {

    bindTableDragAndDrop();


    document
      .querySelectorAll(
        '[data-table-action="separate"]'
      )
      .forEach(
        button => {

          button.addEventListener(
            "click",
            event => {

              event.stopPropagation();


              separateTable(
                button.dataset
                  .tableId
              );

            }
          );

        }
      );

  }


  if (
    currentWaiterTab ===
    "estadisticas"
  ) {

    document
      .querySelectorAll(
        "[data-stats-month]"
      )
      .forEach(
        button => {

          button.addEventListener(
            "click",
            () => {

              currentStatsMonth =
                button.dataset
                  .statsMonth;

              renderWaiterApp();

            }
          );

        }
      );

  }

}


/* =========================================================
   COCINA - VERSIÓN BASE
========================================================= */

function renderKitchenApp() {

  const activeOrders =
    orders

      .filter(
        order =>
          order.status !==
          "completed"
      )

      .sort(
        (a, b) =>
          new Date(
            a.createdAt
          )
          -
          new Date(
            b.createdAt
          )
      );


  roleApp.innerHTML = `

    ${roleHeaderHTML()}


    <main
      class="role-main"
    >

      <section
        class="section-block"
      >

        <div
          class="section-heading"
        >

          <div>

            <h2
              class="section-title"
            >
              Pedidos en cocina
            </h2>

            <p
              class="section-description"
            >
              Esta es la versión base.
              Más adelante vamos a diseñar
              el flujo específico de Cocina.
            </p>

          </div>

        </div>


        ${
          activeOrders.length
            ? `
              <div
                class="orders-grid"
              >

                ${
                  activeOrders
                    .map(
                      order =>
                        kitchenOrderHTML(
                          order
                        )
                    )
                    .join("")
                }

              </div>
            `
            : emptyStateHTML(
                "No hay pedidos pendientes",
                "Los pedidos confirmados por los mozos aparecerán acá."
              )
        }

      </section>

    </main>

  `;


  bindLogout();

  bindOrderActions();

}


function kitchenOrderHTML(
  order
) {

  return `

    <article
      class="order-card"
    >

      <div
        class="order-top"
      >

        <div>

          <div
            class="order-table"
          >
            ${escapeHTML(
              order.tableLabel
            )}
          </div>

          <div
            class="order-subtitle"
          >
            Mozo:
            ${escapeHTML(
              order.waiterName
            )}
            ·
            ${formatTime(
              order.createdAt
            )}
          </div>

        </div>


        <span
          class="status-chip preparing"
        >
          Pedido
        </span>

      </div>


      <div
        class="order-preview"
      >
        ${escapeHTML(
          orderPreview(
            order
          )
        )}
      </div>


      <div
        class="order-actions"
      >

        <button
          class="card-action"
          data-order-action="detail"
          data-order-id="${order.id}"
        >
          Ver detalle
        </button>

      </div>

    </article>

  `;

}


/* =========================================================
   ENCARGADO - VERSIÓN BASE
========================================================= */

function renderManagerApp() {

  roleApp.innerHTML = `

    ${roleHeaderHTML()}


    <nav
      class="role-tabs"
    >

      <button
        class="
          role-tab
          ${
            currentManagerTab ===
            "pedidos"
              ? "active"
              : ""
          }
        "
        data-manager-tab="pedidos"
      >
        Pedidos del día
      </button>


      <button
        class="
          role-tab
          ${
            currentManagerTab ===
            "mesas"
              ? "active"
              : ""
          }
        "
        data-manager-tab="mesas"
      >
        Mesas
      </button>

    </nav>


    <main
      class="role-main"
    >

      ${
        currentManagerTab ===
        "mesas"
          ? managerTablesHTML()
          : managerOrdersHTML()
      }

    </main>

  `;


  bindLogout();


  document
    .querySelectorAll(
      "[data-manager-tab]"
    )
    .forEach(
      button => {

        button.addEventListener(
          "click",
          () => {

            currentManagerTab =
              button.dataset
                .managerTab;

            renderManagerApp();

          }
        );

      }
    );


  bindOrderActions();

}


function managerOrdersHTML() {

  const today =
    localDateKey(
      new Date()
    );


  const todayOrders =
    orders

      .filter(
        order =>
          order.dateKey ===
          today
      )

      .sort(
        (a, b) =>
          new Date(
            b.createdAt
          )
          -
          new Date(
            a.createdAt
          )
      );


  return `

    <section>

      <div
        class="section-heading"
      >

        <div>

          <h2
            class="section-title"
          >
            Pedidos del día
          </h2>

          <p
            class="section-description"
          >
            Incluye el mozo responsable de cada pedido.
          </p>

        </div>

      </div>


      ${
        todayOrders.length
          ? `
            <div
              class="orders-grid"
            >

              ${
                todayOrders
                  .map(
                    order => `

                      <article
                        class="order-card"
                      >

                        <div
                          class="order-top"
                        >

                          <div>

                            <div
                              class="order-table"
                            >
                              ${escapeHTML(
                                order.tableLabel
                              )}
                            </div>

                            <div
                              class="order-subtitle"
                            >
                              Mozo:
                              ${escapeHTML(
                                order.waiterName
                              )}
                              ·
                              ${formatTime(
                                order.createdAt
                              )}
                            </div>

                          </div>


                          <span
                            class="
                              status-chip
                              ${
                                order.status ===
                                "completed"
                                  ? "completed"
                                  : order.status ===
                                    "delivered"
                                    ? "delivered"
                                    : "preparing"
                              }
                            "
                          >
                            ${
                              order.status ===
                              "completed"
                                ? "Terminado"
                                : order.status ===
                                  "delivered"
                                  ? "Entregado"
                                  : "Activo"
                            }
                          </span>

                        </div>


                        <div
                          class="order-preview"
                        >
                          ${escapeHTML(
                            orderPreview(
                              order
                            )
                          )}
                        </div>


                        <div
                          class="order-actions"
                        >

                          <button
                            class="card-action"
                            data-order-action="detail"
                            data-order-id="${order.id}"
                          >
                            Ver detalle
                          </button>

                        </div>

                      </article>

                    `
                  )
                  .join("")
              }

            </div>
          `
          : emptyStateHTML(
              "No hay pedidos hoy",
              "Los pedidos confirmados aparecerán en esta pestaña."
            )
      }

    </section>

  `;

}


function managerTablesHTML() {

  return `

    <section>

      <div
        class="section-heading"
      >

        <div>

          <h2
            class="section-title"
          >
            Mesas
          </h2>

          <p
            class="section-description"
          >
            Estado actual del salón.
            Rojo = ocupada · Verde = libre.
          </p>

        </div>

      </div>


      <div
        class="tables-grid"
      >

        ${
          tables

            .slice()

            .sort(
              (a, b) =>
                Math.min(
                  ...a.members
                )
                -
                Math.min(
                  ...b.members
                )
            )

            .map(
              table => {

                const order =
                  table.orderId
                    ? getOrderById(
                        table.orderId
                      )
                    : null;


                return `

                  <article
                    class="
                      table-card
                      ${
                        table.occupied
                          ? "occupied"
                          : "free"
                      }
                    "
                  >

                    <div>

                      <div
                        class="table-status"
                      >

                        <span
                          class="status-dot"
                        ></span>

                        ${
                          table.occupied
                            ? "Ocupada"
                            : "Libre"
                        }

                      </div>


                      <div
                        class="table-name"
                      >
                        ${escapeHTML(
                          tableLabel(
                            table
                          )
                        )}
                      </div>


                      <div
                        class="table-meta"
                      >

                        ${
                          order
                            ? `
                              Mozo:
                              ${escapeHTML(
                                order.waiterName
                              )}
                              ·
                              ${order.diners}
                              comensales
                            `
                            : "Disponible"
                        }

                      </div>

                    </div>

                  </article>

                `;

              }
            )

            .join("")
        }

      </div>

    </section>

  `;

}


/* =========================================================
   EMPTY STATE
========================================================= */

function emptyStateHTML(
  title,
  description
) {

  return `

    <div
      class="empty-state"
    >

      <strong>
        ${escapeHTML(
          title
        )}
      </strong>

      <span>
        ${escapeHTML(
          description
        )}
      </span>

    </div>

  `;

}


/* =========================================================
   MODALES
========================================================= */

function openModal({
  content,
  admin = false,
  wide = false
}) {

  modalContent.innerHTML =
    content;


  modalCard.classList.toggle(
    "admin-modal",
    admin
  );


  modalCard.classList.toggle(
    "wide-modal",
    wide
  );


  modalOverlay.classList.add(
    "active"
  );


  modalOverlay.setAttribute(
    "aria-hidden",
    "false"
  );

}


function closeModal() {

  modalOverlay.classList.remove(
    "active"
  );


  modalOverlay.setAttribute(
    "aria-hidden",
    "true"
  );


  modalCard.classList.remove(
    "admin-modal",
    "wide-modal"
  );

}


/* =========================================================
   ADMIN LOGIN
========================================================= */

function openAdminLogin() {

  openModal({

    content: `

      <h2
        class="modal-title"
      >
        Administración
      </h2>

      <p
        class="modal-description"
      >
        Ingresá la contraseña de administrador.
      </p>


      <form
        id="adminLoginForm"
      >

        <div
          class="form-group"
        >

          <label>
            Contraseña
          </label>

          <input
            id="adminPassword"
            class="form-control"
            type="password"
            autocomplete="current-password"
            placeholder="Contraseña de administrador"
          >

          <div
            id="adminError"
            class="error-message"
          ></div>

        </div>


        <button
          type="submit"
          class="primary-button"
        >
          Ingresar
        </button>

      </form>

    `

  });


  const input =
    document.getElementById(
      "adminPassword"
    );


  setTimeout(
    () =>
      input.focus(),
    100
  );


  document
    .getElementById(
      "adminLoginForm"
    )
    .addEventListener(
      "submit",
      event => {

        event.preventDefault();


        if (
          input.value !==
          ADMIN_PASSWORD
        ) {

          document
            .getElementById(
              "adminError"
            )
            .textContent =
              "Contraseña incorrecta.";

          return;

        }


        openAdminPanel();

      }
    );

}


/* =========================================================
   ADMINISTRACIÓN
========================================================= */

function openAdminPanel() {

  openModal({

    admin: true,

    content: `

      <section>

        <div
          class="admin-header"
        >

          <div
            class="admin-title-row"
          >

            <h2>
              Gestión de perfiles
            </h2>

          </div>

          <p
            class="admin-subtitle"
          >
            Administrá los usuarios y permisos del restaurante.
          </p>

        </div>


        <div
          id="adminProfiles"
          class="admin-list"
        >

          ${
            profiles
              .map(
                profile =>
                  adminProfileTemplate(
                    profile
                  )
              )
              .join("")
          }

        </div>


        <div
          class="admin-actions"
        >

          <button
            id="addProfile"
            class="secondary-button"
            type="button"
          >
            + Crear perfil
          </button>


          <div>

            <span
              id="saveStatus"
              class="save-status"
            ></span>


            <button
              id="saveProfiles"
              class="primary-button"
              style="
                width:auto;
                margin:0 0 0 10px;
                padding:0 24px;
              "
              type="button"
            >
              Guardar cambios
            </button>

          </div>

        </div>

      </section>

    `

  });


  document
    .getElementById(
      "addProfile"
    )
    .addEventListener(
      "click",
      createProfile
    );


  document
    .getElementById(
      "saveProfiles"
    )
    .addEventListener(
      "click",
      () =>
        saveAdminChanges(
          true
        )
    );


  bindDeleteProfileButtons();

}


function adminProfileTemplate(
  profile
) {

  return `

    <article
      class="admin-profile"
      data-profile-id="${profile.id}"
    >

      <div
        class="admin-profile-header"
      >

        <span
          class="admin-profile-name"
        >
          ${escapeHTML(
            profile.name
          )}
        </span>


        <button
          class="danger-button delete-profile"
          type="button"
        >
          Eliminar
        </button>

      </div>


      <div
        class="admin-fields"
      >

        <div
          class="field"
        >

          <label>
            Nombre
          </label>

          <input
            class="profile-name-input"
            value="${escapeHTML(
              profile.name
            )}"
          >

        </div>


        <div
          class="field"
        >

          <label>
            Perfil
          </label>

          <select
            class="profile-role-input"
          >

            <option
              value="mozo"
              ${
                profile.role ===
                "mozo"
                  ? "selected"
                  : ""
              }
            >
              Mozo
            </option>


            <option
              value="encargado"
              ${
                profile.role ===
                "encargado"
                  ? "selected"
                  : ""
              }
            >
              Encargado
            </option>


            <option
              value="cocina"
              ${
                profile.role ===
                "cocina"
                  ? "selected"
                  : ""
              }
            >
              Cocina
            </option>

          </select>

        </div>


        <div
          class="field"
        >

          <label>
            Contraseña
          </label>

          <input
            class="profile-password-input"
            value="${escapeHTML(
              profile.password
            )}"
          >

        </div>

      </div>

    </article>

  `;

}


function saveAdminChanges(
  feedback = true
) {

  const updated =
    [];


  document
    .querySelectorAll(
      ".admin-profile"
    )
    .forEach(
      card => {

        updated.push({

          id:
            card.dataset
              .profileId,

          name:
            card
              .querySelector(
                ".profile-name-input"
              )
              .value
              .trim()
            ||
            "Perfil sin nombre",

          role:
            card
              .querySelector(
                ".profile-role-input"
              )
              .value,

          password:
            card
              .querySelector(
                ".profile-password-input"
              )
              .value
              .trim()
            ||
            "1234"

        });

      }
    );


  profiles =
    updated;


  saveProfiles();

  renderProfiles();


  if (feedback) {

    const status =
      document.getElementById(
        "saveStatus"
      );


    if (status) {

      status.textContent =
        "Cambios guardados ✓";

    }

  }

}


function createProfile() {

  saveAdminChanges(
    false
  );


  profiles.push({

    id:
      generateId(
        "profile"
      ),

    name:
      "Nuevo perfil",

    role:
      "mozo",

    password:
      "1234"

  });


  saveProfiles();

  renderProfiles();

  openAdminPanel();

}


function bindDeleteProfileButtons() {

  document
    .querySelectorAll(
      ".delete-profile"
    )
    .forEach(
      button => {

        button.addEventListener(
          "click",
          event => {

            const card =
              event.target.closest(
                ".admin-profile"
              );


            const profileId =
              card.dataset
                .profileId;


            const profile =
              profiles.find(
                item =>
                  item.id ===
                  profileId
              );


            if (
              !confirm(
                `¿Eliminar el perfil "${profile.name}"?`
              )
            ) {

              return;

            }


            profiles =
              profiles.filter(
                item =>
                  item.id !==
                  profileId
              );


            saveProfiles();

            renderProfiles();

            openAdminPanel();

          }
        );

      }
    );

}


/* =========================================================
   EVENTOS GENERALES
========================================================= */

adminButton.addEventListener(
  "click",
  openAdminLogin
);


closeModalButton.addEventListener(
  "click",
  closeModal
);


modalOverlay.addEventListener(
  "click",
  event => {

    if (
      event.target ===
      modalOverlay
    ) {

      closeModal();

    }

  }
);


document.addEventListener(
  "keydown",
  event => {

    if (
      event.key ===
      "Escape"
    ) {

      closeModal();

    }

  }
);


/* =========================================================
   SINCRONIZACIÓN ENTRE PESTAÑAS

   Si Cocina y Mozo están abiertos en dos pestañas del
   mismo navegador, los cambios se actualizan.
========================================================= */

window.addEventListener(
  "storage",
  event => {

    if (
      event.key ===
      ORDERS_STORAGE_KEY
    ) {

      orders =
        loadOrders();

      renderCurrentRole();

    }


    if (
      event.key ===
      TABLES_STORAGE_KEY
    ) {

      tables =
        loadTables();

      renderCurrentRole();

    }


    if (
      event.key ===
      PROFILE_STORAGE_KEY
    ) {

      profiles =
        loadProfiles();

      renderProfiles();

    }

  }
);


/* =========================================================
   INICIO
========================================================= */

sortTables();

saveTables();

renderProfiles();
