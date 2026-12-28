function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}

document.getElementById("generateBtn").addEventListener("click", function () {

    const fields = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim(),
        objective: document.getElementById("objective").value.trim(),
        education: document.getElementById("education").value.trim(),
        skills: document.getElementById("skills").value.trim(),
        internship: document.getElementById("internship").value.trim(),
        projects: document.getElementById("projects").value.trim(),
        softSkills: document.getElementById("softSkills").value.trim(),
        certifications: document.getElementById("certifications").value.trim()
    };

    if (!fields.fullName || !fields.email) {
        alert("Please enter your name and email.");
        return;
    }

    function section(heading, value) {
        if (!value) return "";

        return `
            <section class="resume-section">
                <h3>${heading}</h3>
                <p>${escapeHTML(value).replace(/\n/g, "<br>")}</p>
            </section>
        `;
    }

    const contactDetails = [
        fields.email,
        fields.phone,
        fields.address
    ].filter(Boolean).map(escapeHTML).join(" | ");

    document.getElementById("previewContent").innerHTML = `

        <div class="resume-paper">

            <div class="resume-header">

                <h1>${escapeHTML(fields.fullName)}</h1>

                <p class="contact-details">
                    ${contactDetails}
                </p>

            </div>

            ${section("CAREER OBJECTIVE", fields.objective)}

            ${section("EDUCATION", fields.education)}

            ${section("TECHNICAL SKILLS", fields.skills)}

            ${section("INTERNSHIP", fields.internship)}

            ${section("PROJECTS", fields.projects)}

            ${section("SOFT SKILLS", fields.softSkills)}

            ${section("CERTIFICATIONS", fields.certifications)}

        </div>
    `;

    document.getElementById("resumePreview").style.display = "block";

});