// ================= VARIÁVEIS =================

const projectsContainer = document.getElementById("projects");
const modal = document.getElementById("project-modal");

const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalTags = document.getElementById("modal-tags");
const modalLive = document.getElementById("modal-live");
const modalGithub = document.getElementById("modal-github");

const filters = document.querySelectorAll(".filter-btn");

const btnProjetos = document.querySelector("li:nth-child(1) a");
const btnFeedback = document.querySelector("li:nth-child(2) a");

const projectsView = document.getElementById("projects-view");
const feedbackSection = document.getElementById("feedback");

const menuToggle = document.getElementById("menu-toggle");
const aside = document.querySelector("aside");

const selectProject = document.getElementById("feedback-project");

let allProjects = [];

// ================= MENU MOBILE =================

menuToggle.addEventListener("click", () => {
    aside.classList.toggle("open");
});

function closeMenuMobile() {
    if (window.innerWidth <= 900) {
        aside.classList.remove("open");
    }
}

// ================= CONTROLE DE TELAS =================

function showView(view) {
    projectsView.classList.add("hidden");
    feedbackSection.classList.add("hidden");

    view.classList.remove("hidden");

    closeMenuMobile();
}

// ================= FETCH PROJETOS =================

fetch("./src/projects/projects.json")
    .then(res => res.json())
    .then(data => {
        allProjects = data;

        const destaques = allProjects.filter(p =>
            p.category.includes("destaque")
        );

        renderProjects(destaques);
        populateSelect(allProjects);
        setActiveFilter("destaque");
    })
    .catch(err => console.error("Erro ao carregar projetos:", err));

// ================= RENDER PROJETOS =================

function renderProjects(projects) {
    projectsContainer.innerHTML = "";

    projects.forEach(project => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <div class="card-img">
                <img src="${project.image}" alt="${project.title}">
            </div>
            <div class="card-content">
                <h2>${project.title}</h2>
                <p>${project.description}</p>
                <a href="#" class="open-modal">Ver sobre</a>
            </div>
        `;

        card.querySelector(".open-modal").addEventListener("click", e => {
            e.preventDefault();
            openModal(project);
        });

        projectsContainer.appendChild(card);
    });
}

// ================= MODAL =================

function openModal(project) {
    modalImg.src = project.image;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.bigDescription || project.description;

    modalTags.innerHTML = "";
    project.tags.forEach(tag => {
        const span = document.createElement("span");
        span.textContent = tag;
        modalTags.appendChild(span);
    });

    // ===== CONTROLE INTELIGENTE DOS BOTÕES =====

    const hasLive = project.live && project.live.trim() !== "";
    const hasGithub = project.github && project.github.trim() !== "";

    modalLive.style.display = hasLive ? "flex" : "none";
    modalGithub.style.display = hasGithub ? "flex" : "none";

    if (hasLive) modalLive.href = project.live;
    if (hasGithub) modalGithub.href = project.github;

    // Reset flex
    modalLive.style.flex = "1";
    modalGithub.style.flex = "1";

    // Se existir só um → ocupa tudo
    if (hasLive && !hasGithub) {
        modalLive.style.flex = "1 1 100%";
    }

    if (!hasLive && hasGithub) {
        modalGithub.style.flex = "1 1 100%";
    }

    modal.showModal();
}

modal.querySelector(".close-modal").addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("click", e => {
    if (e.target === modal) modal.close();
});

// ================= FILTROS =================

filters.forEach(btn => {
    btn.addEventListener("click", () => {
        setActiveFilter(btn.dataset.filter);

        const filter = btn.dataset.filter;

        if (filter === "todos") {
            renderProjects(allProjects);
        } else {
            const filtered = allProjects.filter(p =>
                p.category.includes(filter)
            );
            renderProjects(filtered);
        }
    });
});

function setActiveFilter(filter) {
    filters.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === filter);
    });
}

// ================= TROCA TELAS =================

btnProjetos.addEventListener("click", e => {
    e.preventDefault();
    showView(projectsView);

    btnProjetos.parentElement.classList.add("active");
    btnFeedback.parentElement.classList.remove("active");
});

btnFeedback.addEventListener("click", e => {
    e.preventDefault();
    showView(feedbackSection);

    btnFeedback.parentElement.classList.add("active");
    btnProjetos.parentElement.classList.remove("active");
});

// ================= SELECT DO FEEDBACK =================

function populateSelect(projects) {
    selectProject.innerHTML = '<option value="Geral">Geral</option>';

    projects.forEach(project => {
        const option = document.createElement("option");
        option.value = project.title;
        option.textContent = project.title;
        selectProject.appendChild(option);
    });
}