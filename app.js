const STORAGE_KEY =
  "restaurant_profiles_v1";


const ADMIN_PASSWORD =
  "123456";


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


let profiles =
  loadProfiles();



/* =========================================
   DATOS
========================================= */

function loadProfiles() {

  const saved =
    localStorage.getItem(
      STORAGE_KEY
    );


  if (!saved) {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(
        defaultProfiles
      )
    );


    return structuredClone(
      defaultProfiles
    );

  }


  try {

    return JSON.parse(saved);

  }

  catch (error) {

    console.error(
      "Error leyendo perfiles:",
      error
    );


    return structuredClone(
      defaultProfiles
    );

  }

}



function saveProfiles() {

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(
      profiles
    )
  );

}



/* =========================================
   UTILIDADES
========================================= */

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



function generateId() {

  if (
    window.crypto &&
    crypto.randomUUID
  ) {

    return crypto.randomUUID();

  }


  return (
    "profile-" +
    Date.now() +
    "-" +
    Math.random()
      .toString(16)
      .slice(2)
  );

}



function roleLabel(role) {

  const roles = {

    mozo: "Mozo",

    encargado:
      "Encargado",

    cocina:
      "Cocina"

  };


  return (
    roles[role] ||
    role
  );

}



/* =========================================
   ICONOS
========================================= */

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

        <path
          d="M6 13.5h12"
        ></path>

        <path
          d="M8 13.5V20"
        ></path>

        <path
          d="M16 13.5V20"
        ></path>

        <path
          d="M5 20h14"
        ></path>

        <path
          d="
            M7.5 13.5
            C5.5 13.5
            4 12
            4 10

            C4 8.3
            5.1 6.9
            6.7 6.5

            C7 4.5
            8.8 3
            11 3

            C13 3
            14.6 4.1
            15.3 5.8

            C17.9 5.6
            20 7.5
            20 10

            C20 12
            18.5 13.5
            16.5 13.5
          "
        ></path>

      </svg>
    `;

  }



  if (
    role === "encargado"
  ) {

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
            C5.5 16.5
            8.4 14
            12 14

            C15.6 14
            18.5 16.5
            18.5 20
          "
        ></path>

        <path
          d="
            M18 6
            L19.2 7.2
            L21.5 5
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
          C5.5 16.5
          8.4 14
          12 14

          C15.6 14
          18.5 16.5
          18.5 20
        "
      ></path>

      <path
        d="M19 11h3"
      ></path>

      <path
        d="M20.5 9.5v3"
      ></path>

    </svg>
  `;

}



/* =========================================
   RENDER PERFILES
========================================= */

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



/* =========================================
   MODAL
========================================= */

function openModal({
  content,
  admin = false
}) {


  modalContent.innerHTML =
    content;


  if (admin) {

    modalCard.classList.add(
      "admin-modal"
    );

  }

  else {

    modalCard.classList.remove(
      "admin-modal"
    );

  }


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

}



/* =========================================
   LOGIN PERFIL
========================================= */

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
        Ingresá la contraseña
        del perfil para continuar.
      </p>


      <form
        id="profileLoginForm"
      >

        <div
          class="form-group"
        >

          <label
            for="profilePassword"
          >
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


  const passwordInput =
    document.getElementById(
      "profilePassword"
    );


  const error =
    document.getElementById(
      "profileError"
    );


  setTimeout(
    () =>
      passwordInput.focus(),
    150
  );


  form.addEventListener(
    "submit",
    event => {


      event.preventDefault();


      if (
        passwordInput.value !==
        profile.password
      ) {

        error.textContent =
          "Contraseña incorrecta.";


        passwordInput.select();


        return;

      }


      showProfileSuccess(
        profile
      );

    }

  );

}



/* =========================================
   ACCESO CORRECTO
========================================= */

function showProfileSuccess(
  profile
) {


  openModal({

    content: `

      <div
        class="success-icon"
      >
        ✓
      </div>


      <h2
        class="modal-title"
      >
        Hola,
        ${escapeHTML(
          profile.name
        )}
      </h2>


      <p
        class="modal-description"
      >
        El acceso fue correcto.
      </p>


      <span
        class="success-role"
      >
        ${escapeHTML(
          roleLabel(
            profile.role
          )
        )}
      </span>


      <button
        id="continueProfile"
        class="primary-button"
        type="button"
      >
        Continuar
      </button>

    `

  });



  document
    .getElementById(
      "continueProfile"
    )
    .addEventListener(
      "click",
      () => {

        /*
          Después vamos a
          conectar acá:

          MOZO
          COCINA
          ENCARGADO
        */

        closeModal();

      }
    );

}



/* =========================================
   LOGIN ADMIN
========================================= */

function openAdminLogin() {


  openModal({

    content: `

      <div
        class="modal-icon"
      >

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
        >

          <rect
            x="5"
            y="10"
            width="14"
            height="10"
            rx="2"
          ></rect>


          <path
            d="
              M8 10V7

              C8 4.8
              9.8 3
              12 3

              C14.2 3
              16 4.8
              16 7

              V10
            "
          ></path>

        </svg>

      </div>


      <h2
        class="modal-title"
      >
        Administración
      </h2>


      <p
        class="modal-description"
      >
        Ingresá la contraseña
        de administrador.
      </p>


      <form
        id="adminLoginForm"
      >

        <div
          class="form-group"
        >

          <label
            for="adminPassword"
          >
            Contraseña
          </label>


          <input
            id="adminPassword"
            class="form-control"
            type="password"
            placeholder="Contraseña de administrador"
            autocomplete="current-password"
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



  const form =
    document.getElementById(
      "adminLoginForm"
    );


  const password =
    document.getElementById(
      "adminPassword"
    );


  const error =
    document.getElementById(
      "adminError"
    );


  setTimeout(
    () =>
      password.focus(),
    150
  );


  form.addEventListener(
    "submit",
    event => {


      event.preventDefault();


      if (
        password.value !==
        ADMIN_PASSWORD
      ) {

        error.textContent =
          "Contraseña incorrecta.";


        password.select();


        return;

      }


      openAdminPanel();

    }

  );

}



/* =========================================
   PANEL ADMIN
========================================= */

function openAdminPanel() {


  const profilesHTML =
    profiles

      .map(
        profile =>
          adminProfileTemplate(
            profile
          )
      )

      .join("");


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
            Administrá los usuarios
            y permisos del restaurante.
          </p>

        </div>


        <div
          id="adminProfiles"
          class="admin-list"
        >
          ${profilesHTML}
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
              type="button"
              style="
                width:auto;
                padding:0 25px;
                margin-top:0;
                margin-left:12px;
              "
            >
              Guardar cambios
            </button>

          </div>

        </div>

      </section>

    `

  });


  bindAdminEvents();

}



/* =========================================
   PERFIL ADMIN TEMPLATE
========================================= */

function adminProfileTemplate(
  profile
) {


  return `

    <article
      class="admin-profile"
      data-profile-id="${escapeHTML(
        profile.id
      )}"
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
            type="text"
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
            type="text"
            value="${escapeHTML(
              profile.password
            )}"
          >

        </div>

      </div>

    </article>

  `;

}



/* =========================================
   EVENTOS ADMIN
========================================= */

function bindAdminEvents() {


  const addButton =
    document.getElementById(
      "addProfile"
    );


  const saveButton =
    document.getElementById(
      "saveProfiles"
    );


  addButton.addEventListener(
    "click",
    createProfile
  );


  saveButton.addEventListener(
    "click",
    saveAdminChanges
  );


  bindDeleteButtons();

}



function bindDeleteButtons() {


  document

    .querySelectorAll(
      ".delete-profile"
    )

    .forEach(
      button => {


        button.addEventListener(
          "click",
          event => {


            const profileCard =
              event.target.closest(
                ".admin-profile"
              );


            if (
              !profileCard
            ) {

              return;

            }


            const id =
              profileCard.dataset
                .profileId;


            const profile =
              profiles.find(
                item =>
                  item.id === id
              );


            if (
              !profile
            ) {

              return;

            }


            const confirmed =
              confirm(
                `¿Eliminar el perfil "${profile.name}"?`
              );


            if (
              !confirmed
            ) {

              return;

            }


            profiles =
              profiles.filter(
                item =>
                  item.id !== id
              );


            saveProfiles();

            renderProfiles();

            openAdminPanel();

          }

        );

      }

    );

}



/* =========================================
   CREAR PERFIL
========================================= */

function createProfile() {


  saveAdminChanges(
    false
  );


  const newProfile = {

    id: generateId(),

    name:
      "Nuevo perfil",

    role:
      "mozo",

    password:
      "1234"

  };


  profiles.push(
    newProfile
  );


  saveProfiles();

  renderProfiles();

  openAdminPanel();


  setTimeout(
    () => {


      const cards =
        document.querySelectorAll(
          ".admin-profile"
        );


      const lastCard =
        cards[
          cards.length - 1
        ];


      if (
        lastCard
      ) {


        lastCard.scrollIntoView({

          behavior:
            "smooth",

          block:
            "center"

        });


        const input =
          lastCard.querySelector(
            ".profile-name-input"
          );


        if (
          input
        ) {

          input.focus();

          input.select();

        }

      }

    },

    100

  );

}



/* =========================================
   GUARDAR CAMBIOS
========================================= */

function saveAdminChanges(
  showFeedback = true
) {


  const profileCards =
    document.querySelectorAll(
      ".admin-profile"
    );


  const updatedProfiles =
    [];


  profileCards.forEach(
    card => {


      const id =
        card.dataset
          .profileId;


      const name =
        card

          .querySelector(
            ".profile-name-input"
          )

          .value

          .trim();


      const role =
        card

          .querySelector(
            ".profile-role-input"
          )

          .value;


      const password =
        card

          .querySelector(
            ".profile-password-input"
          )

          .value

          .trim();


      updatedProfiles.push({

        id,

        name:
          name ||
          "Perfil sin nombre",

        role,

        password:
          password ||
          "1234"

      });

    }

  );


  profiles =
    updatedProfiles;


  saveProfiles();

  renderProfiles();


  if (
    showFeedback
  ) {


    const status =
      document.getElementById(
        "saveStatus"
      );


    if (
      status
    ) {


      status.textContent =
        "Cambios guardados ✓";


      setTimeout(
        () => {

          status.textContent =
            "";

        },

        2000
      );

    }

  }

}



/* =========================================
   EVENTOS GENERALES
========================================= */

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



/* =========================================
   INICIO
========================================= */

renderProfiles();
