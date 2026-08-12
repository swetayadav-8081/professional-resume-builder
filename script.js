// ================= LIVE RESUME UPDATE =================

const fullName = document.getElementById("full-name");
const jobTitle = document.getElementById("job-title");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const locationInput = document.getElementById("location");
const summaryInput = document.getElementById("summary");
const summaryPreview = document.getElementById("preview-summary");


// ================= PERSONAL INFORMATION =================

fullName.addEventListener("input", function () {

    document.getElementById("preview-name").textContent =
        this.value || "Your Name";

});


jobTitle.addEventListener("input", function () {

    document.getElementById("preview-title").textContent =
        this.value || "Professional Title";

});


email.addEventListener("input", function () {

    const previewEmail =
        document.getElementById("preview-email");

    previewEmail.textContent =
        this.value || "your@email.com";

    previewEmail.href =
        this.value
            ? `mailto:${this.value}`
            : "mailto:your@email.com";

});


phone.addEventListener("input", function () {

    const previewPhone =
        document.getElementById("preview-phone");

    previewPhone.textContent =
        this.value || "+91 XXXXX XXXXX";

    previewPhone.href =
        this.value
            ? `tel:${this.value}`
            : "tel:+910000000000";

});


locationInput.addEventListener("input", function () {

    document.getElementById("preview-location").textContent =
        this.value || "Your Location";

});


summaryInput.addEventListener("input", function () {

    if (this.value.trim() === "") {

        summaryPreview.textContent =
            "Your professional summary will appear here.";

    } else {

        summaryPreview.textContent =
            this.value;

    }

});


// ==========================================================
// ================= EDUCATION ==============================
// ==========================================================

const educationContainer =
    document.getElementById("education-container");

const addEducationBtn =
    document.getElementById("add-education");

const educationPreview =
    document.getElementById("education-preview");


// ================= ADD EDUCATION ==========================

addEducationBtn.addEventListener("click", function () {

    const educationEntry =
        document.createElement("div");

    educationEntry.className =
        "education-entry";

    educationEntry.innerHTML = `

        <div class="input-group">

            <label>Degree / Course</label>

            <div class="input-wrapper">

                <i class="fa-solid fa-book"></i>

                <input
                    type="text"
                    class="education-degree"
                    placeholder="e.g. B.Tech in Computer Science">

            </div>

        </div>


        <div class="input-group">

            <label>Institution</label>

            <div class="input-wrapper">

                <i class="fa-solid fa-building-columns"></i>

                <input
                    type="text"
                    class="education-institution"
                    placeholder="e.g. University Name">

            </div>

        </div>


        <div class="input-group">

            <label>Duration</label>

            <div class="input-wrapper">

                <i class="fa-solid fa-calendar"></i>

                <input
                    type="text"
                    class="education-duration"
                    placeholder="e.g. 2024 - 2028">

            </div>

        </div>


        <button
            type="button"
            class="remove-education">

            <i class="fa-solid fa-trash"></i>

            Remove Education

        </button>

    `;

    educationContainer.appendChild(
        educationEntry
    );

    updateEducationPreview();

});


// ================= REMOVE EDUCATION =======================

educationContainer.addEventListener(
    "click",
    function (e) {

        const removeButton =
            e.target.closest(".remove-education");

        if (!removeButton) {
            return;
        }

        const educationEntry =
            removeButton.closest(".education-entry");

        if (educationEntry) {

            educationEntry.remove();

            updateEducationPreview();

        }

    }
);


// ================= EDUCATION PREVIEW ======================

function updateEducationPreview() {

    educationPreview.innerHTML = "";

    const entries =
        document.querySelectorAll(
            ".education-entry"
        );


    entries.forEach(entry => {

        const degree =
            entry.querySelector(
                ".education-degree"
            ).value.trim();

        const institution =
            entry.querySelector(
                ".education-institution"
            ).value.trim();

        const duration =
            entry.querySelector(
                ".education-duration"
            ).value.trim();


        if (
            degree === "" &&
            institution === "" &&
            duration === ""
        ) {
            return;
        }


        const previewItem =
            document.createElement("div");

        previewItem.className =
            "education-preview-item";


        previewItem.innerHTML = `

            <h3>
                ${degree || "Degree / Course"}
            </h3>

            <p>
                ${institution || "Institution"}
            </p>

            <span>
                ${duration || "Duration"}
            </span>

        `;


        educationPreview.appendChild(
            previewItem
        );

    });

}


// ================= EDUCATION REAL TIME ====================

educationContainer.addEventListener(
    "input",
    updateEducationPreview
);


// ==========================================================
// ================= EXPERIENCE =============================
// ==========================================================

const experienceContainer =
    document.getElementById(
        "experience-container"
    );

const addExperienceBtn =
    document.getElementById(
        "add-experience"
    );

const experiencePreview =
    document.getElementById(
        "experience-preview"
    );


// ================= ADD EXPERIENCE =========================

addExperienceBtn.addEventListener(
    "click",
    function () {

        const experienceEntry =
            document.createElement("div");

        experienceEntry.className =
            "experience-entry";


        experienceEntry.innerHTML = `

            <div class="input-group">

                <label>Job Title / Role</label>

                <div class="input-wrapper">

                    <i class="fa-solid fa-user-tie"></i>

                    <input
                        type="text"
                        class="experience-role"
                        placeholder="e.g. Backend Developer Intern">

                </div>

            </div>


            <div class="input-group">

                <label>Company</label>

                <div class="input-wrapper">

                    <i class="fa-solid fa-building"></i>

                    <input
                        type="text"
                        class="experience-company"
                        placeholder="e.g. ABC Technologies">

                </div>

            </div>


            <div class="input-group">

                <label>Duration</label>

                <div class="input-wrapper">

                    <i class="fa-solid fa-calendar"></i>

                    <input
                        type="text"
                        class="experience-duration"
                        placeholder="e.g. June 2025 - August 2025">

                </div>

            </div>


            <div class="input-group">

                <label>Description</label>

                <textarea
                    class="experience-description"
                    rows="4"
                    placeholder="Describe your responsibilities and achievements..."></textarea>

            </div>


            <button
                type="button"
                class="remove-experience">

                <i class="fa-solid fa-trash"></i>

                Remove Experience

            </button>

        `;


        experienceContainer.appendChild(
            experienceEntry
        );


        updateExperiencePreview();

    }
);


// ================= REMOVE EXPERIENCE ======================

experienceContainer.addEventListener(
    "click",
    function (e) {

        const removeButton =
            e.target.closest(
                ".remove-experience"
            );

        if (!removeButton) {
            return;
        }


        const experienceEntry =
            removeButton.closest(
                ".experience-entry"
            );


        if (experienceEntry) {

            experienceEntry.remove();

            updateExperiencePreview();

        }

    }
);


// ================= EXPERIENCE PREVIEW ====================

function updateExperiencePreview() {

    experiencePreview.innerHTML = "";

    const entries =
        document.querySelectorAll(
            ".experience-entry"
        );


    entries.forEach(entry => {

        const role =
            entry.querySelector(
                ".experience-role"
            ).value.trim();

        const company =
            entry.querySelector(
                ".experience-company"
            ).value.trim();

        const duration =
            entry.querySelector(
                ".experience-duration"
            ).value.trim();

        const description =
            entry.querySelector(
                ".experience-description"
            ).value.trim();


        if (
            role === "" &&
            company === "" &&
            duration === "" &&
            description === ""
        ) {
            return;
        }


        const previewItem =
            document.createElement("div");

        previewItem.className =
            "experience-preview-item";


        previewItem.innerHTML = `

            <h3>
                ${role || "Job Title"}
            </h3>

            <h4>
                ${company || "Company Name"}
            </h4>

            <span>
                ${duration || "Duration"}
            </span>

            <p>
                ${description ||
                "Work experience description"}
            </p>

        `;


        experiencePreview.appendChild(
            previewItem
        );

    });

}


// ================= EXPERIENCE REAL TIME ===================

experienceContainer.addEventListener(
    "input",
    updateExperiencePreview
);


// ==========================================================
// ================= SKILLS =================================
// ==========================================================

const skillInput =
    document.getElementById(
        "skill-input"
    );

const skillLevel =
    document.getElementById(
        "skill-level"
    );

const addSkillBtn =
    document.getElementById(
        "add-skill"
    );

const skillsContainer =
    document.getElementById(
        "skills-container"
    );

const skillsPreview =
    document.getElementById(
        "skills-preview"
    );


let skills = [];


// ================= ADD SKILL ===============================

addSkillBtn.addEventListener(
    "click",
    function () {

        const skill =
            skillInput.value.trim();

        const level =
            skillLevel.value;


        if (skill === "") {

            skillInput.focus();

            return;

        }


        const alreadyExists =
            skills.some(
                item =>
                    item.name.toLowerCase() ===
                    skill.toLowerCase()
            );


        if (alreadyExists) {

            alert(
                "This skill is already added."
            );

            skillInput.focus();

            return;

        }


        skills.push({

            name: skill,

            level: level

        });


        skillInput.value = "";

        renderSkills();

        renderSkillsPreview();

    }
);


// ================= ENTER TO ADD ============================

skillInput.addEventListener(
    "keydown",
    function (e) {

        if (e.key === "Enter") {

            e.preventDefault();

            addSkillBtn.click();

        }

    }
);


// ================= RENDER SKILLS ===========================

function renderSkills() {

    skillsContainer.innerHTML = "";


    skills.forEach(
        (skill, index) => {

            const tag =
                document.createElement(
                    "div"
                );


            tag.className =
                "skill-tag";


            tag.innerHTML = `

                <div>

                    <strong>
                        ${skill.name}
                    </strong>

                    <small>
                        ${skill.level}
                    </small>

                </div>


                <button
                    type="button"
                    onclick="removeSkill(${index})">

                    <i
                        class="fa-solid fa-xmark">
                    </i>

                </button>

            `;


            skillsContainer.appendChild(
                tag
            );

        }
    );

}


// ================= REMOVE SKILL ============================

function removeSkill(index) {

    skills.splice(
        index,
        1
    );

    renderSkills();

    renderSkillsPreview();

}


// ================= SKILLS PREVIEW ===========================

function renderSkillsPreview() {

    skillsPreview.innerHTML = "";


    if (skills.length === 0) {

        skillsPreview.innerHTML = `

            <p class="empty-message">
                Your skills will appear here.
            </p>

        `;

        return;

    }


    skills.forEach(skill => {

        const skillItem =
            document.createElement(
                "div"
            );


        skillItem.className =
            "resume-skill";


        skillItem.innerHTML = `

            <span>
                ${skill.name}
            </span>

            <small>
                ${skill.level}
            </small>

        `;


        skillsPreview.appendChild(
            skillItem
        );

    });

}


// ==========================================================
// ================= PROJECTS ================================
// ==========================================================

const projectsContainer =
    document.getElementById(
        "projects-container"
    );

const addProjectBtn =
    document.getElementById(
        "add-project"
    );

const projectsPreview =
    document.getElementById(
        "projects-preview"
    );


// ================= ADD PROJECT ==============================

addProjectBtn.addEventListener(
    "click",
    function () {

        const projectEntry =
            document.createElement(
                "div"
            );


        projectEntry.className =
            "project-entry";


        projectEntry.innerHTML = `

            <div class="input-group">

                <label>
                    Project Name
                </label>

                <div class="input-wrapper">

                    <i
                        class="fa-solid fa-diagram-project">
                    </i>

                    <input
                        type="text"
                        class="project-name"
                        placeholder="e.g. Smart Medicine Reminder">

                </div>

            </div>


            <div class="input-group">

                <label>
                    Technologies Used
                </label>

                <div class="input-wrapper">

                    <i
                        class="fa-solid fa-code">
                    </i>

                    <input
                        type="text"
                        class="project-tech"
                        placeholder="e.g. Python, Django, PostgreSQL">

                </div>

            </div>


            <div class="input-group">

                <label>
                    Project Description
                </label>

                <textarea
                    class="project-description"
                    rows="4"
                    placeholder="Describe your project, features and your contribution..."></textarea>

            </div>


            <div class="input-group">

                <label>
                    GitHub Link
                </label>

                <div class="input-wrapper">

                    <i
                        class="fa-brands fa-github">
                    </i>

                    <input
                        type="url"
                        class="project-github"
                        placeholder="https://github.com/username/project">

                </div>

            </div>


            <div class="input-group">

                <label>
                    Live Demo Link
                </label>

                <div class="input-wrapper">

                    <i
                        class="fa-solid fa-globe">
                    </i>

                    <input
                        type="url"
                        class="project-demo"
                        placeholder="https://your-project.com">

                </div>

            </div>


            <button
                type="button"
                class="remove-project">

                <i class="fa-solid fa-trash"></i>

                Remove Project

            </button>

        `;


        projectsContainer.appendChild(
            projectEntry
        );


        updateProjectsPreview();

    }
);


// ================= PROJECT PREVIEW ========================

function updateProjectsPreview() {

    projectsPreview.innerHTML = "";


    const projects =
        document.querySelectorAll(
            ".project-entry"
        );


    projects.forEach(project => {

        const name =
            project.querySelector(
                ".project-name"
            ).value.trim();

        const tech =
            project.querySelector(
                ".project-tech"
            ).value.trim();

        const description =
            project.querySelector(
                ".project-description"
            ).value.trim();

        const github =
            project.querySelector(
                ".project-github"
            ).value.trim();

        const demo =
            project.querySelector(
                ".project-demo"
            ).value.trim();


        if (
            name === "" &&
            tech === "" &&
            description === "" &&
            github === "" &&
            demo === ""
        ) {
            return;
        }


        const previewItem =
            document.createElement(
                "div"
            );


        previewItem.className =
            "project-preview-item";


        previewItem.innerHTML = `

            <h3>
                ${name || "Project Name"}
            </h3>

            <p class="project-tech-preview">
                ${tech || "Technologies Used"}
            </p>

            <p>
                ${description ||
                "Project description"}
            </p>


            <div class="project-links">

                ${
                    github
                    ?
                    `
                    <a
                        href="${github}"
                        target="_blank">

                        <i
                            class="fa-brands fa-github">
                        </i>

                        GitHub

                    </a>
                    `
                    :
                    ""
                }


                ${
                    demo
                    ?
                    `
                    <a
                        href="${demo}"
                        target="_blank">

                        <i
                            class="fa-solid fa-globe">
                        </i>

                        Live Demo

                    </a>
                    `
                    :
                    ""
                }

            </div>

        `;


        projectsPreview.appendChild(
            previewItem
        );

    });


    if (
        projectsPreview.children.length === 0
    ) {

        projectsPreview.innerHTML = `

            <p class="empty-message">
                Your projects will appear here.
            </p>

        `;

    }

}


// ================= PROJECT REAL TIME ======================

projectsContainer.addEventListener(
    "input",
    updateProjectsPreview
);


// ================= REMOVE PROJECT =========================

projectsContainer.addEventListener(
    "click",
    function (e) {

        const removeButton =
            e.target.closest(
                ".remove-project"
            );


        if (!removeButton) {
            return;
        }


        const projectEntry =
            removeButton.closest(
                ".project-entry"
            );


        if (projectEntry) {

            projectEntry.remove();

            updateProjectsPreview();

        }

    }
);


// ==========================================================
// ================= CERTIFICATES ============================
// ==========================================================

const certificatesContainer =
    document.getElementById(
        "certificates-container"
    );

const addCertificateBtn =
    document.getElementById(
        "add-certificate"
    );

const certificatesPreview =
    document.getElementById(
        "certificates-preview"
    );


// ================= ADD CERTIFICATE =========================

addCertificateBtn.addEventListener(
    "click",
    function () {

        const certificateEntry =
            document.createElement(
                "div"
            );


        certificateEntry.className =
            "certificate-entry";


        certificateEntry.innerHTML = `

            <div class="input-group">

                <label>
                    Certificate / Achievement Name
                </label>

                <div class="input-wrapper">

                    <i
                        class="fa-solid fa-award">
                    </i>

                    <input
                        type="text"
                        class="certificate-name"
                        placeholder="e.g. Python Programming Certificate">

                </div>

            </div>


            <div class="input-group">

                <label>
                    Issuing Organization
                </label>

                <div class="input-wrapper">

                    <i
                        class="fa-solid fa-building">
                    </i>

                    <input
                        type="text"
                        class="certificate-organization"
                        placeholder="e.g. Deloitte">

                </div>

            </div>


            <div class="input-group">

                <label>
                    Date
                </label>

                <div class="input-wrapper">

                    <i
                        class="fa-solid fa-calendar">
                    </i>

                    <input
                        type="text"
                        class="certificate-date"
                        placeholder="e.g. July 2026">

                </div>

            </div>


            <div class="input-group">

                <label>
                    Certificate Link
                </label>

                <div class="input-wrapper">

                    <i
                        class="fa-solid fa-link">
                    </i>

                    <input
                        type="url"
                        class="certificate-link"
                        placeholder="https://example.com/certificate">

                </div>

            </div>


            <button
                type="button"
                class="remove-certificate">

                <i class="fa-solid fa-trash"></i>

                Remove Certificate

            </button>

        `;


        certificatesContainer.appendChild(
            certificateEntry
        );


        updateCertificatesPreview();

    }
);


// ================= CERTIFICATE PREVIEW ====================

function updateCertificatesPreview() {

    certificatesPreview.innerHTML = "";


    const certificates =
        document.querySelectorAll(
            ".certificate-entry"
        );


    certificates.forEach(certificate => {

        const name =
            certificate.querySelector(
                ".certificate-name"
            ).value.trim();

        const organization =
            certificate.querySelector(
                ".certificate-organization"
            ).value.trim();

        const date =
            certificate.querySelector(
                ".certificate-date"
            ).value.trim();

        const link =
            certificate.querySelector(
                ".certificate-link"
            ).value.trim();


        if (
            name === "" &&
            organization === "" &&
            date === "" &&
            link === ""
        ) {
            return;
        }


        const previewItem =
            document.createElement(
                "div"
            );


        previewItem.className =
            "certificate-preview-item";


        previewItem.innerHTML = `

            <h3>
                ${name || "Certificate Name"}
            </h3>

            <h4>
                ${organization ||
                "Issuing Organization"}
            </h4>

            <span>
                ${date || "Date"}
            </span>


            ${
                link
                ?
                `
                <br>

                <a
                    href="${link}"
                    target="_blank"
                    class="certificate-link-preview">

                    <i
                        class="fa-solid fa-eye">
                    </i>

                    View Certificate

                </a>
                `
                :
                ""
            }

        `;


        certificatesPreview.appendChild(
            previewItem
        );

    });


    if (
        certificatesPreview.children.length === 0
    ) {

        certificatesPreview.innerHTML = `

            <p class="empty-message">
                Your certificates will appear here.
            </p>

        `;

    }

}


// ================= CERTIFICATE REAL TIME ================

certificatesContainer.addEventListener(
    "input",
    updateCertificatesPreview
);


// ================= REMOVE CERTIFICATE =====================

certificatesContainer.addEventListener(
    "click",
    function (e) {

        const removeButton =
            e.target.closest(
                ".remove-certificate"
            );


        if (!removeButton) {
            return;
        }


        const certificateEntry =
            removeButton.closest(
                ".certificate-entry"
            );


        if (certificateEntry) {

            certificateEntry.remove();

            updateCertificatesPreview();

        }

    }
);


// ==========================================================
// ================= SAVE RESUME =============================
// ==========================================================

const saveResumeBtn =
    document.getElementById(
        "save-resume"
    );


saveResumeBtn.addEventListener(
    "click",
    function () {

        const resumeData = {

            personal: {

                fullName:
                    document.getElementById(
                        "full-name"
                    )?.value || "",

                jobTitle:
                    document.getElementById(
                        "job-title"
                    )?.value || "",

                email:
                    document.getElementById(
                        "email"
                    )?.value || "",

                phone:
                    document.getElementById(
                        "phone"
                    )?.value || "",

                location:
                    document.getElementById(
                        "location"
                    )?.value || "",

                linkedin:
                    document.getElementById(
                        "linkedin"
                    )?.value || "",

                github:
                    document.getElementById(
                        "github"
                    )?.value || "",

                portfolio:
                    document.getElementById(
                        "portfolio"
                    )?.value || "",

                summary:
                    document.getElementById(
                        "summary"
                    )?.value || ""

            },


            education: [],

            experience: [],

            skills: [...skills],

            projects: [],

            certificates: []

        };


        // ================= EDUCATION =================

        document
            .querySelectorAll(
                ".education-entry"
            )
            .forEach(item => {

                resumeData.education.push({

                    degree:
                        item.querySelector(
                            ".education-degree"
                        )?.value || "",

                    institution:
                        item.querySelector(
                            ".education-institution"
                        )?.value || "",

                    duration:
                        item.querySelector(
                            ".education-duration"
                        )?.value || ""

                });

            });


        // ================= EXPERIENCE =================

        document
            .querySelectorAll(
                ".experience-entry"
            )
            .forEach(item => {

                resumeData.experience.push({

                    jobTitle:
                        item.querySelector(
                            ".experience-role"
                        )?.value || "",

                    company:
                        item.querySelector(
                            ".experience-company"
                        )?.value || "",

                    duration:
                        item.querySelector(
                            ".experience-duration"
                        )?.value || "",

                    description:
                        item.querySelector(
                            ".experience-description"
                        )?.value || ""

                });

            });


        // ================= PROJECTS =================

        document
            .querySelectorAll(
                ".project-entry"
            )
            .forEach(item => {

                resumeData.projects.push({

                    name:
                        item.querySelector(
                            ".project-name"
                        )?.value || "",

                    tech:
                        item.querySelector(
                            ".project-tech"
                        )?.value || "",

                    description:
                        item.querySelector(
                            ".project-description"
                        )?.value || "",

                    github:
                        item.querySelector(
                            ".project-github"
                        )?.value || "",

                    demo:
                        item.querySelector(
                            ".project-demo"
                        )?.value || ""

                });

            });


        // ================= CERTIFICATES =================

        document
            .querySelectorAll(
                ".certificate-entry"
            )
            .forEach(item => {

                resumeData.certificates.push({

                    name:
                        item.querySelector(
                            ".certificate-name"
                        )?.value || "",

                    organization:
                        item.querySelector(
                            ".certificate-organization"
                        )?.value || "",

                    date:
                        item.querySelector(
                            ".certificate-date"
                        )?.value || "",

                    link:
                        item.querySelector(
                            ".certificate-link"
                        )?.value || ""

                });

            });


        // ================= LOCAL STORAGE =================

        localStorage.setItem(
            "resumeBuilderData",
            JSON.stringify(resumeData)
        );


        // ================= SUCCESS =================

        saveResumeBtn.innerHTML =
            '<i class="fa-solid fa-check"></i> Saved!';


        setTimeout(
            function () {

                saveResumeBtn.innerHTML =
                    '<i class="fa-solid fa-floppy-disk"></i> Save Resume';

            },
            2000
        );

    }
);


// ==========================================================
// ================= LOAD SAVED RESUME =======================
// ==========================================================

window.addEventListener(
    "DOMContentLoaded",
    function () {

        const savedData =
            localStorage.getItem(
                "resumeBuilderData"
            );


        if (!savedData) {
            return;
        }


        const resumeData =
            JSON.parse(savedData);


        // ================= PERSONAL =================

        if (resumeData.personal) {

            const fields = {

                "full-name":
                    resumeData.personal.fullName,

                "job-title":
                    resumeData.personal.jobTitle,

                "email":
                    resumeData.personal.email,

                "phone":
                    resumeData.personal.phone,

                "location":
                    resumeData.personal.location,

                "linkedin":
                    resumeData.personal.linkedin,

                "github":
                    resumeData.personal.github,

                "portfolio":
                    resumeData.personal.portfolio,

                "summary":
                    resumeData.personal.summary

            };


            Object.keys(fields).forEach(
                id => {

                    const element =
                        document.getElementById(id);


                    if (element) {

                        element.value =
                            fields[id] || "";

                    }

                }
            );

        }


        // ================= EDUCATION =================

        if (
            resumeData.education &&
            resumeData.education.length > 0
        ) {

            resumeData.education.forEach(
                education => {

                    addEducationBtn.click();


                    const entries =
                        document.querySelectorAll(
                            ".education-entry"
                        );


                    const entry =
                        entries[
                            entries.length - 1
                        ];


                    entry.querySelector(
                        ".education-degree"
                    ).value =
                        education.degree || "";


                    entry.querySelector(
                        ".education-institution"
                    ).value =
                        education.institution || "";


                    entry.querySelector(
                        ".education-duration"
                    ).value =
                        education.duration || "";

                }
            );

        }


        // ================= EXPERIENCE =================

        if (
            resumeData.experience &&
            resumeData.experience.length > 0
        ) {

            resumeData.experience.forEach(
                experience => {

                    addExperienceBtn.click();


                    const entries =
                        document.querySelectorAll(
                            ".experience-entry"
                        );


                    const entry =
                        entries[
                            entries.length - 1
                        ];


                    entry.querySelector(
                        ".experience-role"
                    ).value =
                        experience.jobTitle || "";


                    entry.querySelector(
                        ".experience-company"
                    ).value =
                        experience.company || "";


                    entry.querySelector(
                        ".experience-duration"
                    ).value =
                        experience.duration || "";


                    entry.querySelector(
                        ".experience-description"
                    ).value =
                        experience.description || "";

                }
            );

        }


        // ================= SKILLS =================

        if (
            resumeData.skills &&
            resumeData.skills.length > 0
        ) {

            skills =
                resumeData.skills;

            renderSkills();

            renderSkillsPreview();

        }


        // ================= PROJECTS =================

        if (
            resumeData.projects &&
            resumeData.projects.length > 0
        ) {

            resumeData.projects.forEach(
                project => {

                    addProjectBtn.click();


                    const entries =
                        document.querySelectorAll(
                            ".project-entry"
                        );


                    const entry =
                        entries[
                            entries.length - 1
                        ];


                    entry.querySelector(
                        ".project-name"
                    ).value =
                        project.name || "";


                    entry.querySelector(
                        ".project-tech"
                    ).value =
                        project.tech || "";


                    entry.querySelector(
                        ".project-description"
                    ).value =
                        project.description || "";


                    entry.querySelector(
                        ".project-github"
                    ).value =
                        project.github || "";


                    entry.querySelector(
                        ".project-demo"
                    ).value =
                        project.demo || "";

                }
            );

        }


        // ================= CERTIFICATES =================

        if (
            resumeData.certificates &&
            resumeData.certificates.length > 0
        ) {

            resumeData.certificates.forEach(
                certificate => {

                    addCertificateBtn.click();


                    const entries =
                        document.querySelectorAll(
                            ".certificate-entry"
                        );


                    const entry =
                        entries[
                            entries.length - 1
                        ];


                    entry.querySelector(
                        ".certificate-name"
                    ).value =
                        certificate.name || "";


                    entry.querySelector(
                        ".certificate-organization"
                    ).value =
                        certificate.organization || "";


                    entry.querySelector(
                        ".certificate-date"
                    ).value =
                        certificate.date || "";


                    entry.querySelector(
                        ".certificate-link"
                    ).value =
                        certificate.link || "";

                }
            );

        }


        // ================= UPDATE PREVIEWS =================

        document
            .querySelectorAll(
                "input, textarea"
            )
            .forEach(input => {

                input.dispatchEvent(
                    new Event(
                        "input",
                        {
                            bubbles: true
                        }
                    )
                );

            });


        updateEducationPreview();

        updateExperiencePreview();

        renderSkillsPreview();

        updateProjectsPreview();

        updateCertificatesPreview();

    }
);

// ======================================================
// PDF DOWNLOAD & PRINT RESUME
// ======================================================

const downloadPDFBtn = document.getElementById("download-pdf");
const printResumeBtn = document.getElementById("print-resume");


// ======================================================
// DOWNLOAD RESUME AS PDF
// ======================================================

if (downloadPDFBtn) {

    downloadPDFBtn.addEventListener("click", function () {

        // Resume preview element
        const resume = document.querySelector(".resume-preview");

        if (!resume) {
            alert("Resume preview not found!");
            return;
        }

        // Button loading state
        const originalText = downloadPDFBtn.innerHTML;

        downloadPDFBtn.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Generating PDF...';

        downloadPDFBtn.disabled = true;


        // PDF settings
        const options = {

            margin: 0,

            filename: "My-Professional-Resume.pdf",

            image: {
                type: "jpeg",
                quality: 0.98
            },

            html2canvas: {
                scale: 2,
                useCORS: true,
                backgroundColor: "#ffffff"
            },

            jsPDF: {
                unit: "mm",
                format: "a4",
                orientation: "portrait"
            }

        };


        // Generate PDF
        html2pdf()
            .set(options)
            .from(resume)
            .save()

            .then(function () {

                downloadPDFBtn.innerHTML = originalText;
                downloadPDFBtn.disabled = false;

            })

            .catch(function (error) {

                console.error("PDF Error:", error);

                alert("Something went wrong while generating the PDF.");

                downloadPDFBtn.innerHTML = originalText;
                downloadPDFBtn.disabled = false;

            });

    });

}


// ======================================================
// PRINT RESUME
// ======================================================

if (printResumeBtn) {

    printResumeBtn.addEventListener("click", function () {

        const resume = document.querySelector(".resume-preview");

        if (!resume) {
            alert("Resume preview not found!");
            return;
        }

        window.print();

    });



}

// ============================================================
// RESUME TEMPLATE SWITCHER
// ============================================================

const templateCards = document.querySelectorAll(".template-card");

const resumePreview = document.querySelector(".resume-preview");


// Check if template elements exist
if (templateCards.length > 0 && resumePreview) {

    templateCards.forEach(function (card) {

        card.addEventListener("click", function () {

            // --------------------------------------------
            // 1. Get selected template
            // --------------------------------------------

            const selectedTemplate = card.dataset.template;


            // --------------------------------------------
            // 2. Remove active class from all cards
            // --------------------------------------------

            templateCards.forEach(function (item) {

                item.classList.remove("active");

            });


            // --------------------------------------------
            // 3. Make clicked card active
            // --------------------------------------------

            card.classList.add("active");


            // --------------------------------------------
            // 4. Remove old template classes
            // --------------------------------------------

            resumePreview.classList.remove(
                "template-modern",
                "template-classic",
                "template-minimal"
            );


            // --------------------------------------------
            // 5. Apply selected template
            // --------------------------------------------

            resumePreview.classList.add(
                "template-" + selectedTemplate
            );


            // --------------------------------------------
            // 6. Save selected template
            // --------------------------------------------

            localStorage.setItem(
                "selectedResumeTemplate",
                selectedTemplate
            );

        });

    });


    // ========================================================
    // LOAD SAVED TEMPLATE
    // ========================================================

    const savedTemplate =
        localStorage.getItem("selectedResumeTemplate");


    if (savedTemplate) {

        // Remove default active
        templateCards.forEach(function (card) {

            card.classList.remove("active");

        });


        // Find saved template
        const savedCard =
            document.querySelector(
                `.template-card[data-template="${savedTemplate}"]`
            );


        if (savedCard) {

            savedCard.classList.add("active");

        }


        // Apply saved template
        resumePreview.classList.add(
            "template-" + savedTemplate
        );

    } else {

        // Default template = Modern

        resumePreview.classList.add(
            "template-modern"
        );

    }

}

// ============================================================
// PROFILE COMPLETION PROGRESS
// ============================================================

const progressText = document.getElementById("progress-text");
const progressFill = document.querySelector(".progress-fill");


// Fields that count toward profile completion

const progressFields = [

    "full-name",
    "job-title",
    "email",
    "phone",
    "location",
    "linkedin",
    "github",
    "portfolio",
    "summary"

];


// ============================================================
// UPDATE PROGRESS
// ============================================================

function updateProfileProgress() {

    let completed = 0;
    let total = 0;


    // ================= PERSONAL INFORMATION =================

    progressFields.forEach(function (fieldId) {

        const field = document.getElementById(fieldId);

        if (!field) {
            return;
        }

        total++;

        if (field.value.trim() !== "") {
            completed++;
        }

    });


    // ================= EDUCATION =================

    const educationEntries =
        document.querySelectorAll(".education-entry");

    total++;

    if (educationEntries.length > 0) {

        completed++;

    }


    // ================= EXPERIENCE =================

    const experienceEntries =
        document.querySelectorAll(".experience-entry");

    total++;

    if (experienceEntries.length > 0) {

        completed++;

    }


    // ================= SKILLS =================

    total++;

    if (skills.length > 0) {

        completed++;

    }


    // ================= PROJECTS =================

    const projectEntries =
        document.querySelectorAll(".project-entry");

    total++;

    if (projectEntries.length > 0) {

        completed++;

    }


    // ================= CERTIFICATES =================

    const certificateEntries =
        document.querySelectorAll(".certificate-entry");

    total++;

    if (certificateEntries.length > 0) {

        completed++;

    }


    // ================= CALCULATE =================

    const percentage =
        Math.round((completed / total) * 100);


    // ================= UPDATE TEXT =================

    if (progressText) {

        progressText.textContent =
            percentage + "%";

    }


    // ================= UPDATE BAR =================

    if (progressFill) {

        progressFill.style.width =
            percentage + "%";

    }

}

// ============================================================
// UPDATE PROGRESS WHEN RESUME SECTIONS CHANGE
// ============================================================

document.addEventListener("click", function () {

    setTimeout(function () {

        updateProfileProgress();

    }, 100);

});


document.addEventListener("input", function () {

    updateProfileProgress();

});

// ============================================================
// FORM VALIDATION
// ============================================================


// ================= VALIDATION MESSAGE ======================

function showValidationMessage(
    input,
    message,
    type
) {

    const parent =
        input.closest(".input-group");

    if (!parent) {
        return;
    }


    let messageElement =
        parent.querySelector(
            ".validation-message"
        );


    // Create message element if it doesn't exist

    if (!messageElement) {

        messageElement =
            document.createElement("small");

        messageElement.className =
            "validation-message";

        parent.appendChild(
            messageElement
        );

    }


    messageElement.textContent =
        message;

    messageElement.className =
        "validation-message " + type;


    // Input styling

    input.classList.remove(
        "input-invalid",
        "input-valid"
    );


    if (type === "error") {

        input.classList.add(
            "input-invalid"
        );

    }


    if (type === "success") {

        input.classList.add(
            "input-valid"
        );

    }

}


// ============================================================
// EMAIL VALIDATION
// ============================================================

const emailInput =
    document.getElementById("email");


if (emailInput) {

    emailInput.addEventListener(
        "blur",
        function () {

            const email =
                this.value.trim();


            if (email === "") {

                this.classList.remove(
                    "input-invalid",
                    "input-valid"
                );

                return;

            }


            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!emailPattern.test(email)) {

                showValidationMessage(
                    this,
                    "❌ Please enter a valid email address.",
                    "error"
                );

            } else {

                showValidationMessage(
                    this,
                    "✓ Valid email address.",
                    "success"
                );

            }

        }
    );

}


// ============================================================
// PHONE VALIDATION
// ============================================================

const phoneInput =
    document.getElementById("phone");


if (phoneInput) {

    phoneInput.addEventListener(
        "blur",
        function () {

            const phone =
                this.value.trim();


            if (phone === "") {

                this.classList.remove(
                    "input-invalid",
                    "input-valid"
                );

                return;

            }


            const phonePattern =
                /^[+]?[0-9\s()-]{10,15}$/;


            if (!phonePattern.test(phone)) {

                showValidationMessage(
                    this,
                    "❌ Please enter a valid phone number.",
                    "error"
                );

            } else {

                showValidationMessage(
                    this,
                    "✓ Valid phone number.",
                    "success"
                );

            }

        }
    );

}


// ============================================================
// URL VALIDATION FUNCTION
// ============================================================

function validateURL(
    input,
    fieldName
) {

    input.addEventListener(
        "blur",
        function () {

            const value =
                this.value.trim();


            if (value === "") {

                this.classList.remove(
                    "input-invalid",
                    "input-valid"
                );

                return;

            }


            try {

                const url =
                    new URL(value);


                if (
                    url.protocol !== "http:" &&
                    url.protocol !== "https:"
                ) {

                    throw new Error();

                }


                showValidationMessage(
                    this,
                    "✓ Valid " + fieldName + " URL.",
                    "success"
                );


            } catch (error) {

                showValidationMessage(
                    this,
                    "❌ Please enter a valid " +
                    fieldName +
                    " URL.",
                    "error"
                );

            }

        }
    );

}


// ============================================================
// URL FIELDS
// ============================================================

const linkedinInput =
    document.getElementById("linkedin");

const githubInput =
    document.getElementById("github");

const portfolioInput =
    document.getElementById("portfolio");


if (linkedinInput) {

    validateURL(
        linkedinInput,
        "LinkedIn"
    );

}


if (githubInput) {

    validateURL(
        githubInput,
        "GitHub"
    );

}


if (portfolioInput) {

    validateURL(
        portfolioInput,
        "Portfolio"
    );

}

// ============================================================
// AUTO SAVE RESUME
// ============================================================

function autoSaveResume() {

    const resumeData = {};

    progressFields.forEach(function (fieldId) {

        const field =
            document.getElementById(fieldId);

        if (field) {
            resumeData[fieldId] =
                field.value;
        }

    });

    localStorage.setItem(
        "resumeAutoSave",
        JSON.stringify(resumeData)
    );

}


// Save whenever user types

document.addEventListener(
    "input",
    function () {

        autoSaveResume();

    }
);


// ============================================================
// LOAD AUTO SAVED DATA
// ============================================================

function loadAutoSavedResume() {

    const savedData =
        localStorage.getItem(
            "resumeAutoSave"
        );

    if (!savedData) {
        return;
    }

    try {

        const resumeData =
            JSON.parse(savedData);

        progressFields.forEach(
            function (fieldId) {

                const field =
                    document.getElementById(
                        fieldId
                    );

                if (
                    field &&
                    resumeData[fieldId] !== undefined
                ) {

                    field.value =
                        resumeData[fieldId];

                    // Trigger input event
                    field.dispatchEvent(
                        new Event("input", {
                            bubbles: true
                        })
                    );

                }

            }
        );

        updateProfileProgress();

    } catch (error) {

        console.error(
            "Auto-save loading error:",
            error
        );

    }

}


// Load saved data when page opens

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadAutoSavedResume();

    }
);

// ============================================================
// CLEAR / RESET RESUME
// ============================================================

const clearResumeBtn =
    document.getElementById("clear-resume");


if (clearResumeBtn) {

    clearResumeBtn.addEventListener(
        "click",
        function () {

            // Confirmation before deleting everything

            const confirmClear =
                confirm(
                    "Are you sure you want to clear your entire resume?"
                );


            if (!confirmClear) {
                return;
            }


            // =================================================
            // CLEAR ALL INPUTS
            // =================================================

            const inputs =
                document.querySelectorAll(
                    "input, textarea, select"
                );


            inputs.forEach(function (input) {

                // Don't clear file input here
                // separately below

                if (input.type !== "file") {

                    input.value = "";

                }

            });


            // =================================================
            // CLEAR PROFILE PHOTO
            // =================================================

            const profileImage =
                document.getElementById(
                    "profile-image"
                );


            if (profileImage) {

                profileImage.src =
                    "assets/images/default-profile.png";

            }


            // Clear file input

            const profilePhoto =
                document.getElementById(
                    "profile-photo"
                );


            if (profilePhoto) {

                profilePhoto.value = "";

            }


            // =================================================
            // CLEAR DYNAMIC ENTRIES
            // =================================================

            const dynamicEntries =
                document.querySelectorAll(
                    ".education-entry, " +
                    ".experience-entry, " +
                    ".project-entry, " +
                    ".certificate-entry"
                );


            dynamicEntries.forEach(
                function (entry) {

                    entry.remove();

                }
            );


            // =================================================
            // CLEAR SKILLS
            // =================================================

            if (
                typeof skills !== "undefined" &&
                Array.isArray(skills)
            ) {

                skills.length = 0;

            }


            // =================================================
            // CLEAR LOCAL STORAGE
            // =================================================

            localStorage.removeItem(
                "resumeAutoSave"
            );

            localStorage.removeItem(
                "resumeData"
            );


            // Keep selected template
            // so user's template choice doesn't reset


            // =================================================
            // UPDATE PREVIEW
            // =================================================

            if (
                typeof updatePreview ===
                "function"
            ) {

                updatePreview();

            }


            // =================================================
            // UPDATE PROGRESS
            // =================================================

            if (
                typeof updateProfileProgress ===
                "function"
            ) {

                updateProfileProgress();

            }


            // =================================================
            // SUCCESS MESSAGE
            // =================================================

            alert(
                "Resume cleared successfully!"
            );

        }
    );

}

