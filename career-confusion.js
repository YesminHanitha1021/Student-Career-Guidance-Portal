/* Career Confusion Detector - Phase 1 (Pure client-side JS, works locally & on GitHub Pages) */

(function () {
    "use strict";

    var STORAGE_KEY = "scgp_career_confusion_result_v1";

    var CAREER_CLUSTERS = {
        tech: {
            name: "Software & Technology",
            summary: "Building apps, websites, software tools, and automating technical workflows.",
            roles: "Web Developer, Junior Software Engineer, QA Tester, Cloud Support Associate",
            skills: "HTML/CSS/JS, Python, Git, Logical Problem Solving"
        },
        data: {
            name: "Data & Analytics",
            summary: "Turning raw numbers into clear insights, charts, and smarter decisions.",
            roles: "Data Analyst, Business Intelligence Associate, Junior Data Scientist, Research Analyst",
            skills: "Excel, SQL, Python, Data Visualization"
        },
        design: {
            name: "Design & Creative Media",
            summary: "Shaping visual experiences, digital products, user journeys, and creative stories.",
            roles: "UI/UX Designer, Graphic Designer, Content Strategist, Product Designer",
            skills: "Figma, Visual Design, User Research, Storytelling"
        },
        business: {
            name: "Business, Product & Management",
            summary: "Planning projects, understanding users or markets, and coordinating teams toward goals.",
            roles: "Business Analyst, Marketing Associate, Project Coordinator, Operations Executive",
            skills: "Communication, Market Research, Spreadsheets, Project Planning"
        },
        people: {
            name: "People, Healthcare & Education",
            summary: "Supporting individuals directly through mentoring, wellness, HR, or teaching.",
            roles: "HR Coordinator, Career/Student Counselor, Academic Tutor, Healthcare Associate",
            skills: "Empathy, Active Listening, Facilitation, Organization"
        },
        core: {
            name: "Core Engineering & Applied Sciences",
            summary: "Designing, testing, and improving physical systems, hardware, or scientific processes.",
            roles: "Mechanical/Electrical/Civil Engineer, CAD Designer, Lab Analyst, Field Engineer",
            skills: "Technical Fundamentals, CAD/Simulation, Applied Math, Testing"
        }
    };

    var DIMENSION_META = {
        clarity: {
            label: "Interest Clarity",
            highNote: "You have a clear sense of the topics and activities that energize you.",
            midNote: "A few interests stand out, though you may still be weighing multiple directions.",
            lowNote: "Your interests feel broad or undefined right now — hands-on sampling will help."
        },
        confidence: {
            label: "Skill Confidence",
            highNote: "You recognize your strengths and have practical experiences to build from.",
            midNote: "You have emerging skills, and small projects can turn them into stronger confidence.",
            lowNote: "Building evidence through one small project or internship will clarify what you do well."
        },
        triggers: {
            label: "Decision Calm",
            highNote: "You are making decisions thoughtfully with minimal outside pressure or paralysis.",
            midNote: "Some decision pressure or option overload is competing for your attention.",
            lowNote: "External expectations, too many options, or fear of choosing wrong are adding friction."
        },
        priorities: {
            label: "Priority Focus",
            highNote: "You know what kind of work style and near-term outcomes matter most to you.",
            midNote: "Your priorities are forming; ranking your top 2 goals will make choices easier.",
            lowNote: "Without clear trade-offs, every option feels equally risky or attractive."
        }
    };

    var QUESTIONS = [
        {
            id: "q1",
            dimension: "clarity",
            type: "single",
            text: "Which type of activity naturally grabs your attention?",
            options: [
                { id: "q1_a", text: "Coding, building websites/apps, or fixing tech problems", confusion: 1, clusters: { tech: 3, core: 1 } },
                { id: "q1_b", text: "Finding patterns in numbers, charts, or research findings", confusion: 1, clusters: { data: 3, business: 1 } },
                { id: "q1_c", text: "Designing visuals, editing media, or crafting creative ideas", confusion: 1, clusters: { design: 3, tech: 1 } },
                { id: "q1_d", text: "Organizing plans, pitching ideas, or leading team tasks", confusion: 1, clusters: { business: 3, data: 1 } },
                { id: "q1_e", text: "Helping, teaching, listening to, or caring for other people", confusion: 1, clusters: { people: 3, business: 1 } },
                { id: "q1_f", text: "Working on machines, electronics, labs, or physical systems", confusion: 1, clusters: { core: 3, tech: 1 } },
                { id: "q1_g", text: "Honestly, nothing clearly stands out to me yet", confusion: 9, clusters: {}, reason: { title: "Undefined Core Interests", tip: "Track what holds your attention for 20+ minutes without checking the clock over the next week." } }
            ]
        },
        {
            id: "q2",
            dimension: "clarity",
            type: "single",
            text: "How many career paths are you seriously considering right now?",
            options: [
                { id: "q2_a", text: "1 clear path I feel good about exploring deeply", confusion: 0, clusters: {} },
                { id: "q2_b", text: "2 to 3 related paths that overlap well", confusion: 3, clusters: {} },
                { id: "q2_c", text: "4 or more very different paths", confusion: 8, clusters: {}, reason: { title: "Too Many Unrelated Options", tip: "Write down your top 3 options and compare them on just two factors: daily tasks and beginner learning path." } },
                { id: "q2_d", text: "None yet — I feel completely blank about options", confusion: 10, clusters: {}, reason: { title: "Blank-Slate Uncertainty", tip: "Start by ruling out what you definitely dislike — narrowing down is often easier than picking a winner." } }
            ]
        },
        {
            id: "q3",
            dimension: "clarity",
            type: "single",
            text: "When you imagine a satisfying workday, what are you mostly doing?",
            options: [
                { id: "q3_a", text: "Solving logical puzzles and shipping digital features", confusion: 1, clusters: { tech: 3, data: 1 } },
                { id: "q3_b", text: "Analyzing data and presenting clear recommendations", confusion: 1, clusters: { data: 3, business: 1 } },
                { id: "q3_c", text: "Sketching layouts, creating content, or improving user experience", confusion: 1, clusters: { design: 3 } },
                { id: "q3_d", text: "Coordinating stakeholders, strategy, and business outcomes", confusion: 1, clusters: { business: 3, people: 1 } },
                { id: "q3_e", text: "Guiding, supporting, or educating individuals face-to-face", confusion: 1, clusters: { people: 3 } },
                { id: "q3_f", text: "Testing prototypes, hardware, or field engineering work", confusion: 1, clusters: { core: 3 } },
                { id: "q3_g", text: "I have not pictured a real workday yet", confusion: 8, clusters: {}, reason: { title: "Unclear Picture of Daily Work", tip: "Watch two 'day in the life' videos from entry-level professionals in roles you are curious about." } }
            ]
        },
        {
            id: "q4",
            dimension: "confidence",
            type: "single",
            text: "How confident are you in naming your top 2 to 3 job-ready strengths?",
            options: [
                { id: "q4_a", text: "Very confident — I can back them up with examples", confusion: 0, clusters: {} },
                { id: "q4_b", text: "Somewhat confident, though I could describe them better", confusion: 4, clusters: {} },
                { id: "q4_c", text: "Unsure which of my strengths actually translate to jobs", confusion: 7, clusters: {}, reason: { title: "Skill-to-Career Gap", tip: "Ask 2 classmates or mentors what tasks people usually ask you for help with, then match those to job descriptions." } },
                { id: "q4_d", text: "Not confident at all — I feel behind in everything", confusion: 10, clusters: {}, reason: { title: "Low Confidence in Strengths", tip: "Focus on building one small, finishable skill this month rather than trying to catch up on everything at once." } }
            ]
        },
        {
            id: "q5",
            dimension: "confidence",
            type: "single",
            text: "Which type of task usually feels most natural to you?",
            options: [
                { id: "q5_a", text: "Breaking down step-by-step logic or debugging errors", confusion: 1, clusters: { tech: 3, core: 1 } },
                { id: "q5_b", text: "Spotting trends in spreadsheets, statistics, or surveys", confusion: 1, clusters: { data: 3 } },
                { id: "q5_c", text: "Explaining ideas visually with slides, design, or storytelling", confusion: 1, clusters: { design: 3, business: 1 } },
                { id: "q5_d", text: "Keeping a team organized, negotiating, or meeting deadlines", confusion: 1, clusters: { business: 3, people: 1 } },
                { id: "q5_e", text: "Listening carefully and helping someone solve a personal hurdle", confusion: 1, clusters: { people: 3 } },
                { id: "q5_f", text: "Measuring, troubleshooting, or assembling technical components", confusion: 1, clusters: { core: 3 } },
                { id: "q5_g", text: "It changes every week — nothing feels consistently natural", confusion: 7, clusters: {} }
            ]
        },
        {
            id: "q6",
            dimension: "confidence",
            type: "single",
            text: "Have you tried a real project, club role, mini-course, or internship yet?",
            options: [
                { id: "q6_a", text: "Yes, and it confirmed what I enjoy", confusion: 0, clusters: {} },
                { id: "q6_b", text: "Yes, and it made me realize I may want a different path", confusion: 5, clusters: {}, reason: { title: "Re-evaluating After Exposure", tip: "Learning what you do not enjoy is valuable progress — list which part of that experience drained you so you avoid repeating it." } },
                { id: "q6_c", text: "Tried briefly, but still unsure if it fits long term", confusion: 6, clusters: {} },
                { id: "q6_d", text: "Not yet — mostly studying theory so far", confusion: 9, clusters: {}, reason: { title: "Limited Hands-On Exposure", tip: "Pick one weekend mini-project before making a big career commitment — real practice answers questions faster than overthinking." } }
            ]
        },
        {
            id: "q7",
            dimension: "triggers",
            type: "multi",
            maxSelect: 3,
            helper: "Select up to 3 options that apply to you.",
            text: "What is making your career decision feel hardest right now?",
            options: [
                { id: "q7_a", text: "Too many interesting options — hard to pick just one", confusion: 4, clusters: {}, reason: { title: "Choice Overload", tip: "Choose one direction as a 60-day focus experiment instead of treating it as a permanent rejection of other interests." } },
                { id: "q7_b", text: "Family, peer, or societal expectations pulling me elsewhere", confusion: 4, clusters: {}, reason: { title: "External Expectations Pressure", tip: "Separate what you genuinely want from what makes others proud, then look for a realistic middle-ground path if needed." } },
                { id: "q7_c", text: "Fear of choosing the wrong career and regretting it", confusion: 4, clusters: {}, reason: { title: "Fear of Making the Wrong Choice", tip: "Most early-career skills transfer across roles. Aim for a strong first step, not a final lifetime decision." } },
                { id: "q7_d", text: "Not knowing what entry-level roles actually do each day", confusion: 3, clusters: {}, reason: { title: "Job-Market Awareness Gap", tip: "Read 5 real entry-level job postings for one field and highlight the repeated skills and tasks." } },
                { id: "q7_e", text: "Worrying my grades, background, or degree limit my options", confusion: 3, clusters: {}, reason: { title: "Academic Background Worry", tip: "Build 1 to 2 portfolio projects or certifications to prove practical ability alongside your degree." } },
                { id: "q7_f", text: "Nothing major — I mostly feel on track", confusion: 0, exclusive: true, clusters: {} }
            ]
        },
        {
            id: "q8",
            dimension: "triggers",
            type: "single",
            text: "Whose opinion shapes your career thinking the most right now?",
            options: [
                { id: "q8_a", text: "Mostly my own research and personal interests", confusion: 0, clusters: {} },
                { id: "q8_b", text: "A healthy balance of trusted mentors and my own goals", confusion: 2, clusters: {} },
                { id: "q8_c", text: "Friends, social media trends, or what sounds popular", confusion: 7, clusters: {}, reason: { title: "Trend or Peer Comparison", tip: "Compare options against your own daily strengths rather than what looks popular online." } },
                { id: "q8_d", text: "Mostly family expectations, even when I feel unsure", confusion: 9, clusters: {}, reason: { title: "External Expectations Pressure", tip: "Have an open talk backed by concrete research on growth, salary, and roles in the field you want to test." } }
            ]
        },
        {
            id: "q9",
            dimension: "triggers",
            type: "single",
            text: "If someone asked you to explain your target career in 30 seconds, how would it go?",
            options: [
                { id: "q9_a", text: "Clear and confident — I know my direction and next step", confusion: 0, clusters: {} },
                { id: "q9_b", text: "Mostly okay, though the exact steps feel fuzzy", confusion: 4, clusters: {} },
                { id: "q9_c", text: "I would list several unrelated jobs at once", confusion: 8, clusters: {}, reason: { title: "Scattered Focus", tip: "Pick one headline statement for now (for example: 'I am exploring Data Analytics through two beginner projects')." } },
                { id: "q9_d", text: "I honestly would not know what to say", confusion: 10, clusters: {}, reason: { title: "Missing Starting Anchor", tip: "Use a simple test sentence: 'I enjoy [activity] and want to help solve [type of problem]' to anchor your search." } }
            ]
        },
        {
            id: "q10",
            dimension: "priorities",
            type: "single",
            text: "What matters MOST in your first 2 to 3 years of work?",
            options: [
                { id: "q10_a", text: "Building strong technical mastery and digital products", confusion: 1, clusters: { tech: 2, core: 1 } },
                { id: "q10_b", text: "Analytical depth, accuracy, and evidence-based work", confusion: 1, clusters: { data: 2, core: 1 } },
                { id: "q10_c", text: "Creative freedom and visible design/content output", confusion: 1, clusters: { design: 2 } },
                { id: "q10_d", text: "Career growth, leadership, and business impact", confusion: 1, clusters: { business: 2 } },
                { id: "q10_e", text: "Meaningful human impact, stability, and supportive teams", confusion: 1, clusters: { people: 2, core: 1 } },
                { id: "q10_f", text: "I want all of these equally and cannot rank them yet", confusion: 8, clusters: {}, reason: { title: "Unranked Career Priorities", tip: "Force-rank just your top 2 must-haves for your first job — you can optimize for the rest later." } }
            ]
        },
        {
            id: "q11",
            dimension: "priorities",
            type: "single",
            text: "Which work environment sounds best for you?",
            options: [
                { id: "q11_a", text: "Focused laptop work with flexible hybrid/remote options", confusion: 1, clusters: { tech: 2, data: 2, design: 1 } },
                { id: "q11_b", text: "Collaborative studio or product team sharing visual ideas", confusion: 1, clusters: { design: 2, business: 1 } },
                { id: "q11_c", text: "Fast-paced meetings, planning, and cross-team coordination", confusion: 1, clusters: { business: 2 } },
                { id: "q11_d", text: "Campus, clinic, community, or people-centered spaces", confusion: 1, clusters: { people: 2 } },
                { id: "q11_e", text: "Labs, workshops, plants, or hands-on project sites", confusion: 1, clusters: { core: 2 } },
                { id: "q11_f", text: "I have not experienced enough to know yet", confusion: 7, clusters: {} }
            ]
        },
        {
            id: "q12",
            dimension: "priorities",
            type: "single",
            text: "How comfortable are you picking a 6-month learning experiment instead of a 'forever career' today?",
            options: [
                { id: "q12_a", text: "Very comfortable — I see career planning as iterative", confusion: 0, clusters: {} },
                { id: "q12_b", text: "Somewhat comfortable if I have a clear checklist", confusion: 3, clusters: {} },
                { id: "q12_c", text: "Nervous — I feel pressured to pick perfectly right now", confusion: 8, clusters: {}, reason: { title: "All-or-Nothing Decision Pressure", tip: "Give yourself permission to treat your first role or project as a learning experiment rather than a permanent label." } },
                { id: "q12_d", text: "Overwhelmed, so I keep postponing the decision", confusion: 10, clusters: {}, reason: { title: "Decision Paralysis", tip: "Shrink the next action to 15 minutes today: pick one suggested direction below and read 3 entry-level role descriptions." } }
            ]
        }
    ];

    // State
    var currentIndex = 0;
    var answers = {};
    var latestResult = null;

    // Elements
    var introSection = document.getElementById("intro-section");
    var quizSection = document.getElementById("quiz-section");
    var resultsSection = document.getElementById("results-section");

    var startBtn = document.getElementById("start-btn");
    var viewSavedBtn = document.getElementById("view-saved-btn");
    var prevBtn = document.getElementById("prev-btn");
    var nextBtn = document.getElementById("next-btn");
    var restartQuizBtn = document.getElementById("restart-quiz-btn");
    var retakeBtn = document.getElementById("retake-btn");
    var printBtn = document.getElementById("print-btn");
    var copyBtn = document.getElementById("copy-btn");

    var questionDimension = document.getElementById("question-dimension");
    var questionCounter = document.getElementById("question-counter");
    var progressBar = document.getElementById("quiz-progress-bar");
    var progressFill = document.getElementById("quiz-progress-fill");
    var questionText = document.getElementById("question-text");
    var questionHelper = document.getElementById("question-helper");
    var optionsContainer = document.getElementById("options-container");
    var validationMsg = document.getElementById("validation-msg");
    var copyFeedback = document.getElementById("copy-feedback");

    function safeLoadResult() {
        try {
            var raw = window.localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (err) {
            return null;
        }
    }

    function safeSaveResult(resultObj) {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(resultObj));
        } catch (err) {
            // Ignore storage errors (private mode / strict local contexts)
        }
    }

    function showSection(section) {
        introSection.hidden = section !== "intro";
        quizSection.hidden = section !== "quiz";
        resultsSection.hidden = section !== "results";
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function clearValidation() {
        validationMsg.hidden = true;
        validationMsg.textContent = "";
    }

    function showValidation(message) {
        validationMsg.textContent = message;
        validationMsg.hidden = false;
    }

    function renderQuestion() {
        var q = QUESTIONS[currentIndex];
        var dimInfo = DIMENSION_META[q.dimension];
        var progressPercent = Math.round(((currentIndex + 1) / QUESTIONS.length) * 100);

        questionDimension.textContent = dimInfo.label;
        questionCounter.textContent = "Question " + (currentIndex + 1) + " of " + QUESTIONS.length;
        progressFill.style.width = progressPercent + "%";
        progressBar.setAttribute("aria-valuenow", String(progressPercent));

        questionText.textContent = q.text;

        if (q.helper) {
            questionHelper.textContent = q.helper;
            questionHelper.hidden = false;
        } else {
            questionHelper.hidden = true;
            questionHelper.textContent = "";
        }

        clearValidation();
        optionsContainer.innerHTML = "";

        var currentAnswer = answers[q.id];
        var inputType = q.type === "multi" ? "checkbox" : "radio";

        q.options.forEach(function (opt) {
            var isSelected = q.type === "multi"
                ? Array.isArray(currentAnswer) && currentAnswer.indexOf(opt.id) !== -1
                : currentAnswer === opt.id;

            var label = document.createElement("label");
            label.className = "ccd-option" + (isSelected ? " selected" : "");

            var input = document.createElement("input");
            input.type = inputType;
            input.name = q.id;
            input.value = opt.id;
            input.checked = isSelected;

            input.addEventListener("change", function () {
                handleOptionSelect(q, opt, input);
            });

            var span = document.createElement("span");
            span.className = "ccd-option-text";
            span.textContent = opt.text;

            label.appendChild(input);
            label.appendChild(span);
            optionsContainer.appendChild(label);
        });

        prevBtn.disabled = currentIndex === 0;
        nextBtn.textContent = currentIndex === QUESTIONS.length - 1
            ? "See My Results"
            : "Next \u2192";
    }

    function handleOptionSelect(q, opt, inputEl) {
        clearValidation();

        if (q.type === "single") {
            answers[q.id] = opt.id;
        } else {
            var selected = Array.isArray(answers[q.id]) ? answers[q.id].slice() : [];

            if (opt.exclusive) {
                selected = inputEl.checked ? [opt.id] : [];
            } else {
                // Remove any exclusive option when selecting a normal trigger
                var exclusiveIds = q.options
                    .filter(function (item) { return item.exclusive; })
                    .map(function (item) { return item.id; });
                selected = selected.filter(function (id) {
                    return exclusiveIds.indexOf(id) === -1;
                });

                var existingIdx = selected.indexOf(opt.id);
                if (inputEl.checked && existingIdx === -1) {
                    if (q.maxSelect && selected.length >= q.maxSelect) {
                        inputEl.checked = false;
                        showValidation("You can select up to " + q.maxSelect + " options for this question.");
                        return;
                    }
                    selected.push(opt.id);
                } else if (!inputEl.checked && existingIdx !== -1) {
                    selected.splice(existingIdx, 1);
                }
            }

            answers[q.id] = selected;
        }

        // Sync selected visual state
        var optionLabels = optionsContainer.querySelectorAll(".ccd-option");
        optionLabels.forEach(function (lbl) {
            var inp = lbl.querySelector("input");
            var checkedNow = q.type === "multi"
                ? Array.isArray(answers[q.id]) && answers[q.id].indexOf(inp.value) !== -1
                : answers[q.id] === inp.value;
            inp.checked = checkedNow;
            lbl.classList.toggle("selected", checkedNow);
        });
    }

    function hasValidAnswer(q) {
        var val = answers[q.id];
        if (q.type === "multi") {
            return Array.isArray(val) && val.length > 0;
        }
        return typeof val === "string" && val.length > 0;
    }

    function computeResult() {
        var dimTotals = { clarity: 0, confidence: 0, triggers: 0, priorities: 0 };
        var dimMax = { clarity: 30, confidence: 30, triggers: 30, priorities: 30 };

        var clusterRaw = { tech: 0, data: 0, design: 0, business: 0, people: 0, core: 0 };
        var reasonsMap = {};

        QUESTIONS.forEach(function (q) {
            var ans = answers[q.id];
            var selectedIds = Array.isArray(ans) ? ans : [ans];
            var questionConfusion = 0;

            selectedIds.forEach(function (optId) {
                var opt = q.options.find(function (o) { return o.id === optId; });
                if (!opt) return;

                questionConfusion += opt.confusion || 0;

                if (opt.clusters) {
                    Object.keys(opt.clusters).forEach(function (clusterKey) {
                        clusterRaw[clusterKey] += opt.clusters[clusterKey];
                    });
                }

                if (opt.reason && !reasonsMap[opt.reason.title]) {
                    reasonsMap[opt.reason.title] = opt.reason;
                }
            });

            // Cap each question's contribution at 10 (relevant for multi-select Q7)
            dimTotals[q.dimension] += Math.min(questionConfusion, 10);
        });

        var totalConfusion = dimTotals.clarity + dimTotals.confidence + dimTotals.triggers + dimTotals.priorities;
        var totalMax = dimMax.clarity + dimMax.confidence + dimMax.triggers + dimMax.priorities;
        var confusionScore = Math.round((totalConfusion / totalMax) * 100);

        var level = "moderate";
        var levelLabel = "Moderate Confusion (Exploring)";
        var headline = "You have a starting direction — now focus on comparing options.";
        var summary = "You are not completely lost, and some career preferences are already visible. A little structured exploration and one hands-on experiment will help you turn competing thoughts into a confident next step.";

        if (confusionScore <= 33) {
            level = "low";
            levelLabel = "Low Confusion (Focused)";
            headline = "You have strong clarity on your career direction.";
            summary = "Your interests, strengths, and priorities line up fairly well. Instead of spending more time questioning your direction, focus on building proof through projects, internships, and interview prep.";
        } else if (confusionScore >= 67) {
            level = "high";
            levelLabel = "High Confusion (Needs Direction)";
            headline = "It is completely normal to feel stuck — let's simplify your next step.";
            summary = "Your responses show several uncertainty signals competing at once. Rather than trying to choose a lifetime career today, pick one small, low-pressure exploration step for the next two weeks to gather real evidence.";
        }

        var breakdown = Object.keys(dimTotals).map(function (key) {
            var confusionPct = (dimTotals[key] / dimMax[key]) * 100;
            var clarityPct = Math.round(100 - confusionPct);
            var note = clarityPct >= 70
                ? DIMENSION_META[key].highNote
                : clarityPct >= 40
                    ? DIMENSION_META[key].midNote
                    : DIMENSION_META[key].lowNote;

            return {
                key: key,
                label: DIMENSION_META[key].label,
                clarityPct: clarityPct,
                note: note
            };
        });

        // Rank clusters
        var sortedClusters = Object.keys(clusterRaw)
            .map(function (key) {
                return { key: key, score: clusterRaw[key] };
            })
            .sort(function (a, b) {
                return b.score - a.score;
            });

        var hasStrongSignal = sortedClusters[0].score > 0;
        var maxPossibleCluster = 13; // Pure single-cluster upper bound across scored questions

        var topDirections;
        if (hasStrongSignal) {
            topDirections = sortedClusters.slice(0, 3).map(function (item) {
                var info = CAREER_CLUSTERS[item.key];
                var matchPct = item.score > 0
                    ? Math.min(96, Math.max(42, Math.round((item.score / maxPossibleCluster) * 80) + 16))
                    : 35;

                return {
                    key: item.key,
                    name: info.name,
                    summary: info.summary,
                    roles: info.roles,
                    skills: info.skills,
                    matchPct: matchPct
                };
            });
        } else {
            // Honest starter recommendations when the student selected mostly "unsure" options
            topDirections = ["tech", "business", "design"].map(function (key) {
                var info = CAREER_CLUSTERS[key];
                return {
                    key: key,
                    name: info.name,
                    summary: info.summary,
                    roles: info.roles,
                    skills: info.skills,
                    matchPct: null
                };
            });
        }

        var reasons = Object.keys(reasonsMap).map(function (title) {
            return reasonsMap[title];
        }).slice(0, 4);

        var actionPlan = buildActionPlan(level, topDirections[0], hasStrongSignal, breakdown);

        return {
            createdAt: new Date().toLocaleString(),
            confusionScore: confusionScore,
            level: level,
            levelLabel: levelLabel,
            headline: headline,
            summary: summary,
            breakdown: breakdown,
            reasons: reasons,
            hasStrongSignal: hasStrongSignal,
            topDirections: topDirections,
            actionPlan: actionPlan
        };
    }

    function buildActionPlan(level, primaryDirection, hasStrongSignal, breakdown) {
        var lowestPillar = breakdown.slice().sort(function (a, b) {
            return a.clarityPct - b.clarityPct;
        })[0];

        var steps = [];

        if (level === "low") {
            steps.push(
                "Pick 2 target entry-level roles inside " + primaryDirection.name + " and list the top 5 skills repeated in job postings."
            );
            steps.push(
                "Build or polish one portfolio project using starter skills such as " + primaryDirection.skills + "."
            );
            steps.push(
                "Use the portal's Resume Creator and Interview Readiness Checker to turn your clarity into job-ready proof."
            );
            steps.push(
                "Talk to one senior, alum, or professional in this field to validate your next 6-month roadmap."
            );
        } else if (level === "moderate") {
            steps.push(
                "Shortlist your top 2 suggested directions and spend 30 minutes comparing daily tasks for each."
            );
            steps.push(
                "Strengthen your lowest clarity area (" + lowestPillar.label + ") using one concrete check this week — such as trying a beginner aptitude test or listing past wins."
            );
            steps.push(
                "Commit to a 2-week mini-project inside " + primaryDirection.name + " to test whether you enjoy the real work."
            );
            steps.push(
                "Write down your top 2 non-negotiable job priorities (for example: creative freedom, stability, or technical growth) and use them as a tie-breaker."
            );
        } else {
            steps.push(
                "Pause the pressure to pick a lifetime career. Treat the next 30 days as a low-stakes exploration sprint."
            );
            steps.push(
                "Focus first on " + lowestPillar.label + ": start by listing 3 activities you tolerated well and 3 you strongly disliked."
            );
            steps.push(
                hasStrongSignal
                    ? "Watch two 'day in the life' videos for beginner roles in " + primaryDirection.name + " (" + primaryDirection.roles + ")."
                    : "Explore 3 starter areas briefly (Tech, Business, and Design) by trying a 30-minute beginner tutorial in each to see what sparks curiosity."
            );
            steps.push(
                "Discuss your findings with a mentor, teacher, or career counselor after collecting real notes — then retake this check in 3 to 4 weeks."
            );
        }

        return steps;
    }

    function renderResult(result) {
        latestResult = result;

        // Hero
        var badge = document.getElementById("result-level-badge");
        badge.textContent = result.levelLabel;
        badge.className = "ccd-level-badge ccd-level-" + result.level;

        document.getElementById("result-timestamp").textContent = "Completed: " + result.createdAt;
        document.getElementById("confusion-score").textContent = result.confusionScore + "%";
        document.getElementById("result-headline").textContent = result.headline;
        document.getElementById("result-summary").textContent = result.summary;

        var meterFill = document.getElementById("confusion-meter-fill");
        meterFill.className = "ccd-meter-fill " + result.level;
        meterFill.style.width = "0%";
        document.getElementById("confusion-meter-label").setAttribute(
            "aria-label",
            "Confusion index: " + result.confusionScore + " percent, " + result.levelLabel
        );

        // Animate meter width smoothly on next frame
        window.requestAnimationFrame(function () {
            meterFill.style.width = result.confusionScore + "%";
        });

        // Pillar breakdown
        var breakdownEl = document.getElementById("breakdown-container");
        breakdownEl.innerHTML = "";
        result.breakdown.forEach(function (item) {
            var card = document.createElement("div");
            card.className = "ccd-pillar-item";

            var top = document.createElement("div");
            top.className = "ccd-pillar-top";
            var lbl = document.createElement("span");
            lbl.textContent = item.label;
            var pct = document.createElement("span");
            pct.textContent = item.clarityPct + "%";
            top.appendChild(lbl);
            top.appendChild(pct);

            var track = document.createElement("div");
            track.className = "ccd-pillar-track";
            var fill = document.createElement("div");
            fill.className = "ccd-pillar-fill";
            fill.style.width = item.clarityPct + "%";
            track.appendChild(fill);

            var note = document.createElement("p");
            note.className = "ccd-pillar-note";
            note.textContent = item.note;

            card.appendChild(top);
            card.appendChild(track);
            card.appendChild(note);
            breakdownEl.appendChild(card);
        });

        // Root causes
        var reasonsEl = document.getElementById("reasons-container");
        reasonsEl.innerHTML = "";
        if (result.reasons.length === 0) {
            var positiveCard = document.createElement("div");
            positiveCard.className = "ccd-reason-card positive";
            var ph4 = document.createElement("h4");
            ph4.textContent = "No Major Confusion Blockers Detected";
            var pp = document.createElement("p");
            pp.textContent = "Your answers did not trigger common roadblocks like extreme pressure or choice overload. Keep validating your top path through practical projects.";
            positiveCard.appendChild(ph4);
            positiveCard.appendChild(pp);
            reasonsEl.appendChild(positiveCard);
        } else {
            result.reasons.forEach(function (reason) {
                var rCard = document.createElement("div");
                rCard.className = "ccd-reason-card";
                var rh4 = document.createElement("h4");
                rh4.textContent = reason.title;
                var rp = document.createElement("p");
                rp.textContent = reason.tip;
                rCard.appendChild(rh4);
                rCard.appendChild(rp);
                reasonsEl.appendChild(rCard);
            });
        }

        // Suggested directions
        var directionsSubtitle = document.getElementById("directions-subtitle");
        directionsSubtitle.textContent = result.hasStrongSignal
            ? "Based on your interests, natural strengths, and preferred work style."
            : "Your answers were mostly open-ended, so here are 3 broad starter areas to sample before narrowing down.";

        var directionsEl = document.getElementById("directions-container");
        directionsEl.innerHTML = "";
        result.topDirections.forEach(function (dir, idx) {
            var dCard = document.createElement("div");
            dCard.className = "ccd-direction-card";

            var dTop = document.createElement("div");
            dTop.className = "ccd-direction-top";
            var rank = document.createElement("span");
            rank.className = "ccd-rank-badge";
            rank.textContent = result.hasStrongSignal ? "Match #" + (idx + 1) : "Starter #" + (idx + 1);
            var match = document.createElement("span");
            match.className = "ccd-match-badge";
            match.textContent = dir.matchPct !== null ? dir.matchPct + "% fit" : "Explore";
            dTop.appendChild(rank);
            dTop.appendChild(match);

            var title = document.createElement("h4");
            title.textContent = dir.name;

            var desc = document.createElement("p");
            desc.textContent = dir.summary;

            var rolesWrap = document.createElement("div");
            rolesWrap.className = "ccd-tag-group";
            var rolesTitle = document.createElement("strong");
            rolesTitle.textContent = "Sample Roles";
            rolesWrap.appendChild(rolesTitle);
            rolesWrap.appendChild(document.createTextNode(dir.roles));

            var skillsWrap = document.createElement("div");
            skillsWrap.className = "ccd-tag-group";
            var skillsTitle = document.createElement("strong");
            skillsTitle.textContent = "Starter Skills";
            skillsWrap.appendChild(skillsTitle);
            skillsWrap.appendChild(document.createTextNode(dir.skills));

            dCard.appendChild(dTop);
            dCard.appendChild(title);
            dCard.appendChild(desc);
            dCard.appendChild(rolesWrap);
            dCard.appendChild(skillsWrap);
            directionsEl.appendChild(dCard);
        });

        // Action plan
        var actionEl = document.getElementById("action-plan-container");
        actionEl.innerHTML = "";
        result.actionPlan.forEach(function (stepText) {
            var li = document.createElement("li");
            li.textContent = stepText;
            actionEl.appendChild(li);
        });

        copyFeedback.hidden = true;
        copyFeedback.textContent = "";

        showSection("results");
    }

    function formatSummaryText(result) {
        var lines = [
            "Career Confusion Detector Result",
            "Completed: " + result.createdAt,
            "Confusion Index: " + result.confusionScore + "% - " + result.levelLabel,
            "",
            "Clarity Breakdown:"
        ];

        result.breakdown.forEach(function (b) {
            lines.push("- " + b.label + ": " + b.clarityPct + "%");
        });

        lines.push("");
        lines.push("Suggested Career Directions:");
        result.topDirections.forEach(function (d, i) {
            var fit = d.matchPct !== null ? " (" + d.matchPct + "% fit)" : " (Starter track)";
            lines.push((i + 1) + ". " + d.name + fit + " — " + d.roles);
        });

        lines.push("");
        lines.push("Next Steps:");
        result.actionPlan.forEach(function (step, i) {
            lines.push((i + 1) + ". " + step);
        });

        return lines.join("\n");
    }

    function copyTextFallback(text) {
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        var copied = false;
        try {
            copied = document.execCommand("copy");
        } catch (err) {
            copied = false;
        }
        document.body.removeChild(area);
        return copied;
    }

    function startNewQuiz() {
        currentIndex = 0;
        answers = {};
        renderQuestion();
        showSection("quiz");
    }

    // Event listeners
    startBtn.addEventListener("click", startNewQuiz);

    viewSavedBtn.addEventListener("click", function () {
        var saved = safeLoadResult();
        if (saved) {
            renderResult(saved);
        }
    });

    prevBtn.addEventListener("click", function () {
        if (currentIndex > 0) {
            currentIndex -= 1;
            renderQuestion();
        }
    });

    nextBtn.addEventListener("click", function () {
        var q = QUESTIONS[currentIndex];
        if (!hasValidAnswer(q)) {
            showValidation("Please select an option to continue.");
            return;
        }

        if (currentIndex < QUESTIONS.length - 1) {
            currentIndex += 1;
            renderQuestion();
        } else {
            var result = computeResult();
            safeSaveResult(result);
            viewSavedBtn.hidden = false;
            renderResult(result);
        }
    });

    restartQuizBtn.addEventListener("click", function () {
        startNewQuiz();
    });

    retakeBtn.addEventListener("click", function () {
        startNewQuiz();
    });

    printBtn.addEventListener("click", function () {
        window.print();
    });

    copyBtn.addEventListener("click", function () {
        if (!latestResult) return;
        var summaryText = formatSummaryText(latestResult);

        function showFeedback(ok) {
            copyFeedback.textContent = ok
                ? "Summary copied to clipboard."
                : "Could not copy automatically — please use Print / Save Summary.";
            copyFeedback.style.color = ok ? "#166534" : "#9f1239";
            copyFeedback.hidden = false;
        }

        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            navigator.clipboard.writeText(summaryText)
                .then(function () { showFeedback(true); })
                .catch(function () { showFeedback(copyTextFallback(summaryText)); });
        } else {
            showFeedback(copyTextFallback(summaryText));
        }
    });

    // Show "View Last Result" button if a saved result exists
    var existingSaved = safeLoadResult();
    if (existingSaved && typeof existingSaved.confusionScore === "number") {
        viewSavedBtn.hidden = false;
    }
})();
