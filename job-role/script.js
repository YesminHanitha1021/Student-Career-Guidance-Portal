/* EXPLORE FEATURES BUTTON */

document.getElementById("exploreBtn").addEventListener("click", function() {

    document.getElementById("features").scrollIntoView({
        behavior: "smooth"
    });

});


/* OPEN JOB ROLE FORM */

const jobCard = document.getElementById("jobRoleCard");
const jobSection = document.getElementById("jobSection");

function openJobForm() {

    jobSection.style.display = "block";

    jobSection.scrollIntoView({
        behavior: "smooth"
    });

}

jobCard.addEventListener("click", openJobForm);

jobCard.addEventListener("keydown", function(event) {

    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openJobForm();
    }

});


/* JOB SUGGESTION FUNCTION */

document.getElementById("jobForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const course = document.getElementById("course").value.toLowerCase();

    const interest = document.getElementById("interest").value.toLowerCase();

    const skills = document.getElementById("skills").value.toLowerCase();

    const studentDetails = course + " " + interest + " " + skills;

    let jobs = [];

    function addJob(name, description) {

        if (!jobs.some(job => job.name === name)) {
            jobs.push({
                name: name,
                description: description
            });
        }

    }


    // PROGRAMMING

    if (
        studentDetails.includes("python") ||
        studentDetails.includes("java") ||
        studentDetails.includes("programming") ||
        studentDetails.includes("coding") ||
        studentDetails.includes("c++")
    ) {

        addJob("Software Developer",
        "Develop software applications using programming languages.");

        addJob("Python Developer",
        "Create applications and programs using Python.");

    }


    // WEB DEVELOPMENT

    if (
        studentDetails.includes("html") ||
        studentDetails.includes("css") ||
        studentDetails.includes("javascript") ||
        studentDetails.includes("web development")
    ) {

        addJob("Web Developer",
        "Design and develop websites using web technologies.");

        addJob("Frontend Developer",
        "Create user-friendly website interfaces.");

    }


    // DATA ANALYSIS

    if (
        studentDetails.includes("data") ||
        studentDetails.includes("statistics") ||
        studentDetails.includes("excel") ||
        studentDetails.includes("sql") ||
        studentDetails.includes("mathematics") ||
        studentDetails.includes("analytics")
    ) {

        addJob("Data Analyst",
        "Analyze data and prepare useful reports.");

        addJob("Business Analyst",
        "Analyze business requirements and support decision-making.");

    }


    // TESTING

    if (
        studentDetails.includes("testing") ||
        studentDetails.includes("software testing") ||
        studentDetails.includes("quality")
    ) {

        addJob("Software Tester",
        "Test software applications and identify errors.");

        addJob("Quality Assurance Analyst",
        "Check software quality and application performance.");

    }


    // BANKING AND FINANCE

    if (
        studentDetails.includes("banking") ||
        studentDetails.includes("finance") ||
        studentDetails.includes("accounting") ||
        studentDetails.includes("commerce")
    ) {

        addJob("Banking Analyst",
        "Work with banking information and financial services.");

        addJob("Financial Analyst",
        "Analyze financial information and prepare reports.");

    }


    // MATHEMATICS AND COMPUTER APPLICATION

    if (
        studentDetails.includes("b.sc mathematics") ||
        studentDetails.includes("computer application") ||
        studentDetails.includes("bca")
    ) {

        addJob("Data Analyst",
        "Use mathematical and analytical skills to understand data.");

        addJob("Software Tester",
        "Test applications and identify software errors.");

        addJob("Business Analyst",
        "Use analytical skills to solve business problems.");

    }


    // DEFAULT SUGGESTIONS

    if (jobs.length === 0) {

        addJob("Data Analyst",
        "Explore data analysis using Excel, SQL and analytical skills.");

        addJob("Business Analyst",
        "Explore business analysis and problem-solving careers.");

        addJob("Software Tester",
        "Explore software testing and quality assurance.");

    }


    // DISPLAY JOB RESULTS

    const resultArea = document.getElementById("jobResults");

    resultArea.innerHTML = "<h2>Suggested Job Roles</h2>";

    jobs.forEach(function(job, index) {

        const card = document.createElement("div");

        card.className = "result-card";

        const heading = document.createElement("h3");

        heading.textContent = (index + 1) + ". " + job.name;

        const description = document.createElement("p");

        description.textContent = job.description;

        card.appendChild(heading);

        card.appendChild(description);

        resultArea.appendChild(card);

    });

    resultArea.scrollIntoView({
        behavior: "smooth"
    });

});