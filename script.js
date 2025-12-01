let questions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let timerInterval;
let timeLeft = 0;
let currentTestId = null;
let currentTestData = null;
let testStartTime = null;

// Sahifa yuklanganda URL dan test yuklaymiz
window.onload = function() {
    loadSavedTests();
    checkURLForTest();
    addQuestionInput();
};

// URL dan test yuklash
function checkURLForTest() {
    const urlParams = new URLSearchParams(window.location.search);
    const testId = urlParams.get('test');
    
    if (testId) {
        loadTestById(testId);
    }
}

// Saqlangan testlarni ko'rsatish
function loadSavedTests() {
    const savedTests = JSON.parse(localStorage.getItem('savedTests') || '[]');
    const section = document.getElementById('savedTestsSection');
    const list = document.getElementById('savedTestsList');
    
    if (savedTests.length > 0) {
        section.style.display = 'block';
        list.innerHTML = savedTests.map(test => `
            <div class="saved-test-item">
                <div class="saved-test-info">
                    <h4>${test.subject ? `<span class="test-badge">${test.subject}</span>` : ''}${test.name}</h4>
                    <p>${test.questions.length} ta savol • ${new Date(test.date).toLocaleDateString('uz-UZ')}</p>
                    ${test.description ? `<p style="font-size: 0.85em; color: #888;">${test.description}</p>` : ''}
                </div>
                <div>
                    <button class="load-test-btn" onclick="loadTestById('${test.id}')">📂 Yuklash</button>
                    <button class="copy-btn" onclick="copyTestLink('${test.id}')" style="margin-left: 10px;">🔗 Link</button>
                    <button class="delete-test-btn" onclick="deleteTest('${test.id}')">🗑️ O'chirish</button>
                </div>
            </div>
        `).join('');
    } else {
        section.style.display = 'none';
    }
}

// Test ID orqali yuklash
function loadTestById(testId) {
    const savedTests = JSON.parse(localStorage.getItem('savedTests') || '[]');
    const test = savedTests.find(t => t.id === testId);
    
    if (test) {
        questions = test.questions;
        currentTestId = testId;
        currentTestData = test;
        
        document.getElementById('uploadSection').style.display = 'none';
        document.getElementById('manualSection').style.display = 'none';
        document.getElementById('savedTestsSection').style.display = 'none';
        
        // Test boshlash ekrani
        const startSection = document.createElement('div');
        startSection.id = 'testStartScreen';
        startSection.innerHTML = `
            <div style="text-align: center; padding: 40px; background: #f8f9fa; border-radius: 15px;">
                ${test.subject ? `<span class="test-badge" style="font-size: 1.2em; padding: 10px 25px;">${test.subject}</span><br><br>` : ''}
                <h2 style="color: #667eea; margin-bottom: 20px;">📝 ${test.name}</h2>
                ${test.description ? `<p style="color: #666; margin-bottom: 20px; font-size: 1.1em;">${test.description}</p>` : ''}
                <p style="font-size: 1.2em; margin-bottom: 10px;">📊 Jami savollar: ${questions.length}</p>
                <p style="font-size: 1.1em; margin-bottom: 30px; color: #666;">⏱️ Vaqt: ${questions.length} daqiqa</p>
                
                <div style="background: white; padding: 20px; border-radius: 10px; margin: 20px auto; max-width: 400px;">
                    <h4 style="color: #667eea; margin-bottom: 15px;">Ismingizni kiriting:</h4>
                    <input type="text" id="userName" placeholder="Ism Familiya..." 
                           style="width: 100%; padding: 12px; border: 2px solid #667eea; border-radius: 8px; font-size: 1em;">
                </div>
                
                <button class="start-test-btn" onclick="startTestWithName()">🚀 Testni Boshlash</button>
                <br><br>
                <button class="nav-btn" onclick="cancelTest()">❌ Bekor qilish</button>
            </div>
        `;
        document.querySelector('.content').appendChild(startSection);
        
        // Reyting jadvalini ko'rsatish
        displayLeaderboard(testId);
    }
}

// Testni bekor qilish
function cancelTest() {
    const startScreen = document.getElementById('testStartScreen');
    if (startScreen) startScreen.remove();
    
    const leaderboardDisplay = document.getElementById('leaderboardDisplay');
    if (leaderboardDisplay) leaderboardDisplay.remove();
    
    document.getElementById('uploadSection').style.display = 'block';
    document.getElementById('manualSection').style.display = 'block';
    loadSavedTests();
    questions = [];
    currentTestId = null;
    currentTestData = null;
}

// Test linkini nusxalash
function copyTestLink(testId) {
    const shareUrl = window.location.origin + window.location.pathname + '?test=' + testId;
    navigator.clipboard.writeText(shareUrl).then(() => {
        alert('✅ Test linki nusxalandi! Boshqalar bilan ulashing.');
    });
}

// Testni o'chirish
function deleteTest(testId) {
    if (confirm('Rostdan ham bu testni o\'chirmoqchimisiz?')) {
        let savedTests = JSON.parse(localStorage.getItem('savedTests') || '[]');
        savedTests = savedTests.filter(t => t.id !== testId);
        localStorage.setItem('savedTests', JSON.stringify(savedTests));
        loadSavedTests();
        alert('✅ Test o\'chirildi!');
    }
}

// Testni saqlash
function saveTest() {
    if (!collectManualQuestions()) {
        alert('❌ Iltimos, kamida bitta savol kiriting!');
        return;
    }

    const testName = document.getElementById('testName').value.trim();
    if (!testName) {
        alert('❌ Iltimos, test nomini kiriting!');
        return;
    }

    const testId = 'test_' + Date.now();
    const testData = {
        id: testId,
        name: testName,
        questions: questions,
        date: new Date().toISOString()
    };

    // LocalStorage ga saqlash
    const savedTests = JSON.parse(localStorage.getItem('savedTests') || '[]');
    savedTests.push(testData);
    localStorage.setItem('savedTests', JSON.stringify(savedTests));

    // Ulashish linkini yaratish
    const shareUrl = window.location.origin + window.location.pathname + '?test=' + testId;
    document.getElementById('shareLink').value = shareUrl;
    document.getElementById('shareLinkContainer').style.display = 'block';
    
    currentTestId = testId;
    loadSavedTests();
    alert('✅ Test muvaffaqiyatli saqlandi!');
}

// Linkni nusxalash
function copyShareLink() {
    const shareLink = document.getElementById('shareLink');
    shareLink.select();
    shareLink.setSelectionRange(0, 99999);
    
    navigator.clipboard.writeText(shareLink.value).then(() => {
        const successMsg = document.getElementById('copySuccess');
        successMsg.style.display = 'block';
        setTimeout(() => {
            successMsg.style.display = 'none';
        }, 3000);
    });
}

// XLSX faylni yuklash va o'qish
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    document.getElementById('fileName').textContent = `✅ Yuklangan fayl: ${file.name}`;

    const reader = new FileReader();
    reader.onload = function(e) {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });

        questions = [];
        for (let i = 1; i < jsonData.length; i++) {
            const row = jsonData[i];
            if (row[0]) {
                questions.push({
                    question: row[0],
                    options: [
                        row[1] || '',
                        row[2] || '',
                        row[3] || '',
                        row[4] || ''
                    ],
                    correct: row[5] ? row[5].toString().toUpperCase() : 'A'
                });
            }
        }

        if (questions.length > 0) {
            alert(`✅ ${questions.length} ta savol muvaffaqiyatli yuklandi!`);
            // Test ma'lumotlarini ko'rsatish
            document.getElementById('testInfoSection').style.display = 'block';
            document.getElementById('uploadedShareSection').style.display = 'block';
            document.getElementById('manualSection').style.display = 'none';
        } else {
            alert('❌ Faylda savollar topilmadi. Iltimos, fayl formatini tekshiring.');
        }
    };
    reader.readAsArrayBuffer(file);
}

// Yuklangan testni saqlash va ulashish
function saveAndShareUploadedTest() {
    const subject = document.getElementById('testSubject').value.trim();
    const title = document.getElementById('testTitle').value.trim();
    const description = document.getElementById('testDescription').value.trim();
    
    if (!subject || !title) {
        alert('❌ Iltimos, fan/mavzu va test nomini kiriting!');
        return;
    }
    
    if (questions.length === 0) {
        alert('❌ Savollar yuklanmagan!');
        return;
    }
    
    const testId = 'test_' + Date.now();
    const testData = {
        id: testId,
        name: title,
        subject: subject,
        description: description,
        questions: questions,
        date: new Date().toISOString(),
        leaderboard: []
    };
    
    // LocalStorage ga saqlash
    const savedTests = JSON.parse(localStorage.getItem('savedTests') || '[]');
    savedTests.push(testData);
    localStorage.setItem('savedTests', JSON.stringify(savedTests));
    
    // Link yaratish
    const shareUrl = window.location.origin + window.location.pathname + '?test=' + testId;
    
    alert(`✅ Test muvaffaqiyatli saqlandi!\n\nUlashish linki:\n${shareUrl}`);
    
    // Linkni nusxalash
    navigator.clipboard.writeText(shareUrl);
    
    // Sahifani yangilash
    window.location.href = window.location.pathname;
}

// Qo'lda savol qo'shish uchun input maydonini yaratish
function addQuestionInput() {
    const container = document.getElementById('manualQuestions');
    const questionNum = container.children.length + 1;
    
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-input-group';
    questionDiv.innerHTML = `
        <h3>Savol ${questionNum}</h3>
        <textarea placeholder="Savol matnini kiriting..." id="q${questionNum}"></textarea>
        <div class="options-grid">
            <input type="text" placeholder="A) variant" id="q${questionNum}a">
            <input type="text" placeholder="B) variant" id="q${questionNum}b">
            <input type="text" placeholder="C) variant" id="q${questionNum}c">
            <input type="text" placeholder="D) variant" id="q${questionNum}d">
        </div>
        <select id="q${questionNum}correct" style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px;">
            <option value="A">A - To'g'ri javob</option>
            <option value="B">B - To'g'ri javob</option>
            <option value="C">C - To'g'ri javob</option>
            <option value="D">D - To'g'ri javob</option>
        </select>
    `;
    container.appendChild(questionDiv);
}

// Qo'lda kiritilgan savollarni yig'ish
function collectManualQuestions() {
    const container = document.getElementById('manualQuestions');
    const questionDivs = container.children;
    questions = [];

    for (let i = 1; i <= questionDivs.length; i++) {
        const questionText = document.getElementById(`q${i}`).value.trim();
        const optionA = document.getElementById(`q${i}a`).value.trim();
        const optionB = document.getElementById(`q${i}b`).value.trim();
        const optionC = document.getElementById(`q${i}c`).value.trim();
        const optionD = document.getElementById(`q${i}d`).value.trim();
        const correct = document.getElementById(`q${i}correct`).value;

        if (questionText && optionA && optionB && optionC && optionD) {
            questions.push({
                question: questionText,
                options: [optionA, optionB, optionC, optionD],
                correct: correct
            });
        }
    }

    // Agar savollar kiritilgan bo'lsa, ulashish bo'limini ko'rsatish
    if (questions.length > 0) {
        document.getElementById('shareSection').style.display = 'block';
    }

    return questions.length > 0;
}

// Testni boshlash
function startTest() {
    if (questions.length === 0) {
        if (!collectManualQuestions()) {
            alert('❌ Iltimos, kamida bitta savol kiriting yoki XLSX fayl yuklang!');
            return;
        }
    }

    userAnswers = new Array(questions.length).fill(null);
    currentQuestionIndex = 0;
    timeLeft = questions.length * 60; // Har bir savol uchun 1 daqiqa
    testStartTime = Date.now();

    document.getElementById('uploadSection').style.display = 'none';
    document.getElementById('manualSection').style.display = 'none';
    const startScreen = document.getElementById('testStartScreen');
    if (startScreen) startScreen.style.display = 'none';
    
    document.getElementById('testSection').classList.add('active');

    startTimer();
    displayQuestion();
}

// Ism bilan testni boshlash
function startTestWithName() {
    const userName = document.getElementById('userName').value.trim();
    if (!userName) {
        alert('❌ Iltimos, ismingizni kiriting!');
        return;
    }
    
    // Ismni saqlash
    sessionStorage.setItem('currentUserName', userName);
    startTest();
}

// Taymer
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        document.getElementById('timer').textContent = 
            `⏱️ Qolgan vaqt: ${minutes}:${seconds.toString().padStart(2, '0')}`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            submitTest();
        }
    }, 1000);
}

// Savolni ko'rsatish
function displayQuestion() {
    const question = questions[currentQuestionIndex];
    const container = document.getElementById('questionContainer');
    
    container.innerHTML = `
        <div class="question-card">
            <div class="question-header">
                <span>Savol ${currentQuestionIndex + 1} / ${questions.length}</span>
                <span>${Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% bajarildi</span>
            </div>
            <div class="question-text">${question.question}</div>
            <div class="options">
                ${question.options.map((option, index) => `
                    <div class="option ${userAnswers[currentQuestionIndex] === String.fromCharCode(65 + index) ? 'selected' : ''}" 
                         onclick="selectOption('${String.fromCharCode(65 + index)}')">
                        <input type="radio" name="answer" value="${String.fromCharCode(65 + index)}" 
                               ${userAnswers[currentQuestionIndex] === String.fromCharCode(65 + index) ? 'checked' : ''}>
                        <span>${String.fromCharCode(65 + index)}) ${option}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Tugmalarni boshqarish
    document.getElementById('prevBtn').disabled = currentQuestionIndex === 0;
    document.getElementById('nextBtn').style.display = currentQuestionIndex === questions.length - 1 ? 'none' : 'block';
    document.getElementById('submitBtn').style.display = currentQuestionIndex === questions.length - 1 ? 'block' : 'none';
}

// Javobni tanlash
function selectOption(option) {
    userAnswers[currentQuestionIndex] = option;
    displayQuestion();
}

// Keyingi savol
function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    }
}

// Oldingi savol
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

// Testni yakunlash
function submitTest() {
    clearInterval(timerInterval);

    let correctCount = 0;
    const results = questions.map((q, index) => {
        const isCorrect = userAnswers[index] === q.correct;
        if (isCorrect) correctCount++;
        return {
            question: q.question,
            userAnswer: userAnswers[index] || 'Javob berilmagan',
            correctAnswer: q.correct,
            isCorrect: isCorrect
        };
    });

    const score = Math.round((correctCount / questions.length) * 100);
    const timeTaken = Math.floor((Date.now() - testStartTime) / 1000); // soniyalarda

    document.getElementById('testSection').classList.remove('active');
    document.getElementById('resultsSection').classList.add('active');

    document.getElementById('scoreDisplay').textContent = `${score}%`;
    document.getElementById('scoreDetails').innerHTML = `
        <p class="correct">✅ To'g'ri javoblar: ${correctCount}</p>
        <p class="incorrect">❌ Noto'g'ri javoblar: ${questions.length - correctCount}</p>
        <p>📊 Jami savollar: ${questions.length}</p>
        <p>⏱️ Sarflangan vaqt: ${Math.floor(timeTaken / 60)} daqiqa ${timeTaken % 60} soniya</p>
    `;

    // Natijani reytingga qo'shish
    if (currentTestId && currentTestData) {
        const userName = sessionStorage.getItem('currentUserName') || 'Anonim';
        addToLeaderboard(currentTestId, userName, score, correctCount, timeTaken);
        
        // Reyting jadvalini ko'rsatish
        document.getElementById('leaderboardSection').style.display = 'block';
        displayLeaderboardInResults(currentTestId);
    }

    const reviewContainer = document.getElementById('reviewContainer');
    reviewContainer.innerHTML = '<h2>📋 Noto\'g\'ri Javoblar Tahlili</h2>';
    
    // Faqat noto'g'ri javoblarni ko'rsatish
    const incorrectResults = results.filter(result => !result.isCorrect);
    
    if (incorrectResults.length === 0) {
        reviewContainer.innerHTML += '<p style="text-align: center; color: #28a745; font-size: 1.2em; padding: 30px;">🎉 Barcha javoblar to\'g\'ri! Ajoyib natija!</p>';
    } else {
        incorrectResults.forEach((result, originalIndex) => {
            // Original savol raqamini topish
            const questionNumber = results.findIndex(r => r.question === result.question) + 1;
            const question = questions[questionNumber - 1];
            
            // Foydalanuvchi javobining matni
            const userAnswerText = result.userAnswer !== 'Javob berilmagan' 
                ? question.options[result.userAnswer.charCodeAt(0) - 65] 
                : 'Javob berilmagan';
            
            // To'g'ri javobning matni
            const correctAnswerText = question.options[result.correctAnswer.charCodeAt(0) - 65];
            
            reviewContainer.innerHTML += `
                <div class="question-review">
                    <h4>Savol ${questionNumber}: ${result.question}
                        <span class="answer-status incorrect">❌ Noto'g'ri</span>
                    </h4>
                    <p><strong>Sizning javobingiz:</strong> ${result.userAnswer}) ${userAnswerText}</p>
                    <p><strong>To'g'ri javob:</strong> ${result.correctAnswer}) ${correctAnswerText}</p>
                </div>
            `;
        });
    }
}

// Reytingga qo'shish
function addToLeaderboard(testId, userName, score, correctCount, timeTaken) {
    const savedTests = JSON.parse(localStorage.getItem('savedTests') || '[]');
    const testIndex = savedTests.findIndex(t => t.id === testId);
    
    if (testIndex !== -1) {
        if (!savedTests[testIndex].leaderboard) {
            savedTests[testIndex].leaderboard = [];
        }
        
        savedTests[testIndex].leaderboard.push({
            name: userName,
            score: score,
            correctCount: correctCount,
            timeTaken: timeTaken,
            date: new Date().toISOString()
        });
        
        // Reytingni saralash (baland ball, keyin tez vaqt)
        savedTests[testIndex].leaderboard.sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            return a.timeTaken - b.timeTaken;
        });
        
        // Faqat top 50 ni saqlash
        savedTests[testIndex].leaderboard = savedTests[testIndex].leaderboard.slice(0, 50);
        
        localStorage.setItem('savedTests', JSON.stringify(savedTests));
    }
}

// Reyting jadvalini ko'rsatish (test boshlashdan oldin)
function displayLeaderboard(testId) {
    const savedTests = JSON.parse(localStorage.getItem('savedTests') || '[]');
    const test = savedTests.find(t => t.id === testId);
    
    if (test && test.leaderboard && test.leaderboard.length > 0) {
        const leaderboardDiv = document.createElement('div');
        leaderboardDiv.id = 'leaderboardDisplay';
        leaderboardDiv.innerHTML = `
            <div class="leaderboard-section" style="margin: 30px 0;">
                <h3>🏆 Reyting Jadvali - Top ${Math.min(test.leaderboard.length, 10)}</h3>
                <div class="leaderboard-list">
                    ${test.leaderboard.slice(0, 10).map((entry, index) => `
                        <div class="leaderboard-item">
                            <div class="leaderboard-rank ${index === 0 ? 'first' : index === 1 ? 'second' : index === 2 ? 'third' : ''}">
                                ${index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                            </div>
                            <div class="leaderboard-info">
                                <div class="leaderboard-name">${entry.name}</div>
                                <div class="leaderboard-time">
                                    ⏱️ ${Math.floor(entry.timeTaken / 60)}:${(entry.timeTaken % 60).toString().padStart(2, '0')} • 
                                    ${new Date(entry.date).toLocaleDateString('uz-UZ')}
                                </div>
                            </div>
                            <div class="leaderboard-score">${entry.score}%</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        document.querySelector('.content').appendChild(leaderboardDiv);
    }
}

// Reyting jadvalini ko'rsatish (natijalar bo'limida)
function displayLeaderboardInResults(testId) {
    const savedTests = JSON.parse(localStorage.getItem('savedTests') || '[]');
    const test = savedTests.find(t => t.id === testId);
    
    if (test && test.leaderboard && test.leaderboard.length > 0) {
        const list = document.getElementById('leaderboardList');
        list.innerHTML = test.leaderboard.slice(0, 20).map((entry, index) => `
            <div class="leaderboard-item">
                <div class="leaderboard-rank ${index === 0 ? 'first' : index === 1 ? 'second' : index === 2 ? 'third' : ''}">
                    ${index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                </div>
                <div class="leaderboard-info">
                    <div class="leaderboard-name">${entry.name}</div>
                    <div class="leaderboard-time">
                        ⏱️ ${Math.floor(entry.timeTaken / 60)}:${(entry.timeTaken % 60).toString().padStart(2, '0')} • 
                        ${new Date(entry.date).toLocaleDateString('uz-UZ')}
                    </div>
                </div>
                <div class="leaderboard-score">${entry.score}%</div>
            </div>
        `).join('');
    }
}

// Testni qaytadan boshlash
function restartTest() {
    questions = [];
    userAnswers = [];
    currentQuestionIndex = 0;
    timeLeft = 0;
    currentTestId = null;
    currentTestData = null;
    testStartTime = null;

    document.getElementById('resultsSection').classList.remove('active');
    document.getElementById('uploadSection').style.display = 'block';
    document.getElementById('manualSection').style.display = 'block';
    document.getElementById('fileName').textContent = '';
    document.getElementById('fileInput').value = '';
    document.getElementById('manualQuestions').innerHTML = '';
    document.getElementById('shareSection').style.display = 'none';
    document.getElementById('shareLinkContainer').style.display = 'none';
    document.getElementById('testName').value = '';
    document.getElementById('leaderboardSection').style.display = 'none';
    
    // Test ma'lumotlarini tozalash
    const testInfoSection = document.getElementById('testInfoSection');
    if (testInfoSection) {
        testInfoSection.style.display = 'none';
        document.getElementById('testSubject').value = '';
        document.getElementById('testTitle').value = '';
        document.getElementById('testDescription').value = '';
    }
    
    const uploadedShareSection = document.getElementById('uploadedShareSection');
    if (uploadedShareSection) {
        uploadedShareSection.style.display = 'none';
    }
    
    // Qo'shimcha bo'limlarni o'chirish
    const extraSections = document.querySelectorAll('.content > div:not(#savedTestsSection):not(#uploadSection):not(#manualSection):not(#testSection):not(#resultsSection)');
    extraSections.forEach(section => section.remove());
    
    sessionStorage.removeItem('currentUserName');
    loadSavedTests();
    addQuestionInput();
}

// Namuna faylni yuklab olish
function downloadSample() {
    const sampleData = [
        ['Savol', 'A variant', 'B variant', 'C variant', 'D variant', 'Togri javob'],
        ['O\'zbekiston Respublikasi mustaqillikka qachon erishgan?', '1990-yil', '1991-yil', '1992-yil', '1993-yil', 'B'],
        ['O\'zbekistonning poytaxti qaysi shahar?', 'Samarqand', 'Buxoro', 'Toshkent', 'Farg\'ona', 'C'],
        ['Python dasturlash tili qachon yaratilgan?', '1989-yil', '1991-yil', '1995-yil', '2000-yil', 'B'],
        ['HTML qisqartmasi nimani bildiradi?', 'HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language', 'A'],
        ['JavaScript dasturlash tili qayerda ishlaydi?', 'Faqat serverda', 'Faqat brauzerda', 'Server va brauzerda', 'Faqat mobil qurilmalarda', 'C'],
        ['CSS nimani bildiradi?', 'Computer Style Sheets', 'Cascading Style Sheets', 'Creative Style System', 'Colorful Style Sheets', 'B'],
        ['1 + 1 = ?', '1', '2', '3', '11', 'B'],
        ['O\'zbekistonda nechta viloyat bor?', '12', '13', '14', '15', 'C'],
        ['Dunyodagi eng katta okean qaysi?', 'Atlantika okeani', 'Hind okeani', 'Tinch okeani', 'Shimoliy Muz okeani', 'C'],
        ['1 kilogramm necha gramm?', '10', '100', '1000', '10000', 'C']
    ];

    const ws = XLSX.utils.aoa_to_sheet(sampleData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Savollar');
    
    // Ustunlar kengligini sozlash
    ws['!cols'] = [
        {wch: 50}, // Savol
        {wch: 30}, // A variant
        {wch: 30}, // B variant
        {wch: 30}, // C variant
        {wch: 30}, // D variant
        {wch: 15}  // To'g'ri javob
    ];

    XLSX.writeFile(wb, 'test-savollari-namuna.xlsx');
}
