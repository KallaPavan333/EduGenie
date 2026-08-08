document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Tab Navigation ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetPane = document.getElementById(btn.dataset.tab);
            if (targetPane) targetPane.classList.add('active');
        });
    });

    // --- 2. Preset Chips Click Handlers ---
    document.querySelectorAll('.chip-btn').forEach(chip => {
        chip.addEventListener('click', (e) => {
            const inputVal = chip.dataset.input;
            const parentPane = chip.closest('.tab-pane');

            if (parentPane) {
                const inputField = parentPane.querySelector('input[type="text"], textarea');
                if (inputField) {
                    inputField.value = inputVal;
                    inputField.focus();
                }
            }
        });
    });

    // --- 3. Health Check ---
    fetchSystemHealth();

    async function fetchSystemHealth() {
        try {
            const res = await fetch('/api/health');
            if (res.ok) {
                const data = await res.json();
                const statusEl = document.getElementById('systemStatus');
                if (statusEl) {
                    statusEl.querySelector('.status-text').textContent = `${data.ai_engine_provider} (${data.status})`;
                }
            }
        } catch (err) {
            console.log('Backend health check note:', err);
        }
    }

    // --- 4. QA Form Handler (Scenario 1) ---
    const qaForm = document.getElementById('qaForm');
    const qaInput = document.getElementById('qaInput');
    const qaSubmitBtn = document.getElementById('qaSubmitBtn');
    const qaResult = document.getElementById('qaResult');

    qaForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const question = qaInput.value.trim();
        if (!question) return;

        setLoading(qaSubmitBtn, true);

        try {
            const res = await fetch('/api/qa', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question })
            });

            if (!res.ok) throw new Error('Failed to fetch QA response');
            const data = await res.json();

            document.getElementById('qaQuestionTitle').textContent = `Question: "${data.question}"`;
            document.getElementById('qaAnswerText').textContent = data.answer;
            document.getElementById('qaContextText').textContent = data.context;

            const takeawaysUl = document.getElementById('qaTakeawaysList');
            takeawaysUl.innerHTML = '';
            data.key_takeaways.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                takeawaysUl.appendChild(li);
            });

            const followupsContainer = document.getElementById('qaFollowupChips');
            followupsContainer.innerHTML = '';
            data.follow_up_questions.forEach(q => {
                const btn = document.createElement('button');
                btn.className = 'chip-btn';
                btn.textContent = q;
                btn.addEventListener('click', () => {
                    qaInput.value = q;
                    qaForm.dispatchEvent(new Event('submit'));
                });
                followupsContainer.appendChild(btn);
            });

            qaResult.classList.remove('hidden');
        } catch (err) {
            alert('Error: ' + err.message);
        } finally {
            setLoading(qaSubmitBtn, false, '<i class="fa-solid fa-paper-plane"></i> Ask Genie');
        }
    });

    // --- 5. Concept Explainer Handler ---
    const explainForm = document.getElementById('explainForm');
    const explainInput = document.getElementById('explainInput');
    const explainSubmitBtn = document.getElementById('explainSubmitBtn');
    const explainResult = document.getElementById('explainResult');

    explainForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const concept = explainInput.value.trim();
        if (!concept) return;

        setLoading(explainSubmitBtn, true);

        try {
            const res = await fetch('/api/explain', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ concept })
            });

            if (!res.ok) throw new Error('Failed to fetch explanation');
            const data = await res.json();

            document.getElementById('conceptTitle').textContent = data.concept;
            document.getElementById('conceptSummary').textContent = data.summary;
            document.getElementById('conceptAnalogy').textContent = data.analogy;
            document.getElementById('conceptDetailed').textContent = data.detailed_explanation;
            document.getElementById('conceptRealWorld').textContent = data.real_world_example;

            const termsGrid = document.getElementById('conceptKeyTerms');
            termsGrid.innerHTML = '';
            data.key_terms.forEach(item => {
                const div = document.createElement('div');
                div.className = 'term-box';
                div.innerHTML = `<div class="term-name">${escapeHtml(item.term)}</div><div class="term-def">${escapeHtml(item.definition)}</div>`;
                termsGrid.appendChild(div);
            });

            explainResult.classList.remove('hidden');
        } catch (err) {
            alert('Error: ' + err.message);
        } finally {
            setLoading(explainSubmitBtn, false, '<i class="fa-solid fa-bolt"></i> Explain Concept');
        }
    });

    // --- 6. Quiz Generator & Player Handler (Scenario 2) ---
    const quizForm = document.getElementById('quizForm');
    const quizTopic = document.getElementById('quizTopic');
    const quizDifficulty = document.getElementById('quizDifficulty');
    const quizCount = document.getElementById('quizCount');
    const quizSubmitBtn = document.getElementById('quizSubmitBtn');
    const quizResult = document.getElementById('quizResult');
    const questionsContainer = document.getElementById('questionsContainer');
    const resetQuizBtn = document.getElementById('resetQuizBtn');
    const quizActions = document.getElementById('quizActions');

    let currentQuizData = null;
    let userAnswers = {};
    let score = 0;

    quizForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const topic = quizTopic.value.trim();
        if (!topic) return;

        setLoading(quizSubmitBtn, true);

        try {
            const res = await fetch('/api/quiz', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    topic: topic,
                    difficulty: quizDifficulty.value,
                    num_questions: parseInt(quizCount.value)
                })
            });

            if (!res.ok) throw new Error('Failed to generate quiz');
            currentQuizData = await res.json();
            renderQuiz(currentQuizData);
            quizResult.classList.remove('hidden');
        } catch (err) {
            alert('Error: ' + err.message);
        } finally {
            setLoading(quizSubmitBtn, false, '<i class="fa-solid fa-wand-magic"></i> Generate Quiz');
        }
    });

    function renderQuiz(data) {
        userAnswers = {};
        score = 0;
        document.getElementById('currentScore').textContent = '0';
        document.getElementById('totalQuestionsCount').textContent = data.total_questions;
        document.getElementById('quizTopicTag').textContent = data.topic;
        document.getElementById('quizDiffTag').textContent = data.difficulty;

        questionsContainer.innerHTML = '';
        quizActions.classList.add('hidden');

        data.questions.forEach((q, qIndex) => {
            const qCard = document.createElement('div');
            qCard.className = 'quiz-card';
            qCard.dataset.qid = q.id;

            let optionsHtml = '';
            q.options.forEach((opt, optIndex) => {
                optionsHtml += `
                    <button class="option-btn" data-qindex="${qIndex}" data-optindex="${optIndex}">
                        <span>${String.fromCharCode(65 + optIndex)}. ${escapeHtml(opt)}</span>
                        <i class="fa-regular fa-circle option-icon"></i>
                    </button>
                `;
            });

            qCard.innerHTML = `
                <div class="question-text">Q${qIndex + 1}: ${escapeHtml(q.question)}</div>
                <div class="options-list">${optionsHtml}</div>
                <div class="explanation-box hidden" id="exp-${qIndex}">
                    <strong>Explanation:</strong> ${escapeHtml(q.explanation)}
                </div>
            `;

            questionsContainer.appendChild(qCard);
        });

        // Add option click handlers
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const qIndex = parseInt(btn.dataset.qindex);
                const optIndex = parseInt(btn.dataset.optindex);

                if (userAnswers[qIndex] !== undefined) return; // Already answered

                userAnswers[qIndex] = optIndex;
                const questionData = currentQuizData.questions[qIndex];
                const isCorrect = optIndex === questionData.correct_option_index;

                const parentList = btn.closest('.options-list');
                const allOptBtns = parentList.querySelectorAll('.option-btn');

                allOptBtns.forEach((b, idx) => {
                    b.disabled = true;
                    if (idx === questionData.correct_option_index) {
                        b.classList.add('selected-correct');
                        b.querySelector('.option-icon').className = 'fa-solid fa-circle-check';
                    } else if (idx === optIndex && !isCorrect) {
                        b.classList.add('selected-incorrect');
                        b.querySelector('.option-icon').className = 'fa-solid fa-circle-xmark';
                    }
                });

                if (isCorrect) {
                    score += 1;
                    document.getElementById('currentScore').textContent = score;
                }

                // Show explanation
                const expBox = document.getElementById(`exp-${qIndex}`);
                if (expBox) expBox.classList.remove('hidden');

                // Check if all answered
                if (Object.keys(userAnswers).length === currentQuizData.questions.length) {
                    quizActions.classList.remove('hidden');
                }
            });
        });
    }

    if (resetQuizBtn) {
        resetQuizBtn.addEventListener('click', () => {
            if (currentQuizData) renderQuiz(currentQuizData);
        });
    }

    // --- 7. Text Summarizer Handler ---
    const summaryForm = document.getElementById('summaryForm');
    const summaryText = document.getElementById('summaryText');
    const summarySubmitBtn = document.getElementById('summarySubmitBtn');
    const summaryResult = document.getElementById('summaryResult');

    summaryForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = summaryText.value.trim();
        if (!text) return;

        setLoading(summarySubmitBtn, true);

        try {
            const res = await fetch('/api/summarize', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });

            if (!res.ok) throw new Error('Failed to summarize text');
            const data = await res.json();

            document.getElementById('origWordCount').textContent = data.original_word_count;
            document.getElementById('summWordCount').textContent = data.summary_word_count;
            const ratio = Math.max(0, Math.round((1 - data.summary_word_count / data.original_word_count) * 100));
            document.getElementById('compressRatio').textContent = `${ratio}%`;

            document.getElementById('summaryThesis').textContent = data.thesis_statement;
            document.getElementById('summaryExecutive').textContent = data.executive_summary;

            const pointsUl = document.getElementById('summaryKeyPoints');
            pointsUl.innerHTML = '';
            data.key_points.forEach(point => {
                const li = document.createElement('li');
                li.textContent = point;
                pointsUl.appendChild(li);
            });

            const tagsContainer = document.getElementById('summaryConceptsTags');
            tagsContainer.innerHTML = '';
            data.key_concepts.forEach(tag => {
                const span = document.createElement('span');
                span.className = 'concept-tag';
                span.textContent = tag;
                tagsContainer.appendChild(span);
            });

            summaryResult.classList.remove('hidden');
        } catch (err) {
            alert('Error: ' + err.message);
        } finally {
            setLoading(summarySubmitBtn, false, '<i class="fa-solid fa-compress"></i> Summarize Material');
        }
    });

    // --- 8. Learning Roadmap Handler (Scenario 3) ---
    const roadmapForm = document.getElementById('roadmapForm');
    const roadmapTopic = document.getElementById('roadmapTopic');
    const roadmapLevel = document.getElementById('roadmapLevel');
    const roadmapGoal = document.getElementById('roadmapGoal');
    const roadmapSubmitBtn = document.getElementById('roadmapSubmitBtn');
    const roadmapResult = document.getElementById('roadmapResult');
    const timelineContainer = document.getElementById('timelineContainer');

    roadmapForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const topic = roadmapTopic.value.trim();
        if (!topic) return;

        setLoading(roadmapSubmitBtn, true);

        try {
            const res = await fetch('/api/roadmap', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    topic: topic,
                    current_level: roadmapLevel.value,
                    goal: roadmapGoal.value
                })
            });

            if (!res.ok) throw new Error('Failed to generate roadmap');
            const data = await res.json();

            document.getElementById('roadmapTitle').textContent = `${data.topic} Learning Roadmap`;
            document.getElementById('roadmapHours').textContent = data.total_estimated_hours;
            document.getElementById('roadmapSummaryText').textContent = data.summary;

            timelineContainer.innerHTML = '';
            data.milestones.forEach((m, idx) => {
                const step = document.createElement('div');
                step.className = 'timeline-step';

                let topicsBadges = m.topics.map(t => `<span class="topic-badge">${escapeHtml(t)}</span>`).join('');

                step.innerHTML = `
                    <div class="step-header">
                        <span class="step-stage">Phase ${idx + 1}: ${escapeHtml(m.stage)}</span>
                        <span class="step-duration"><i class="fa-regular fa-clock"></i> ${escapeHtml(m.duration)}</span>
                    </div>
                    <div class="step-title">${escapeHtml(m.title)}</div>
                    <div class="topics-list">${topicsBadges}</div>
                    <div class="project-card">
                        <strong><i class="fa-solid fa-laptop-code"></i> Milestone Project:</strong> ${escapeHtml(m.practice_project)}
                    </div>
                `;

                timelineContainer.appendChild(step);
            });

            roadmapResult.classList.remove('hidden');
        } catch (err) {
            alert('Error: ' + err.message);
        } finally {
            setLoading(roadmapSubmitBtn, false, '<i class="fa-solid fa-diagram-project"></i> Generate Roadmap');
        }
    });

    // --- Helpers ---
    function setLoading(btn, isLoading, defaultText = '') {
        if (isLoading) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
        } else {
            btn.disabled = false;
            btn.innerHTML = defaultText;
        }
    }

    function escapeHtml(str) {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }
});
