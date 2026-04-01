// 🔹 GLOBAL STATE
let sessionCount = 12;
let timer;
let seconds = 0;
let isTimerRunning = false;
let isDarkMode = false;

// 🔹 QUOTES DATA
const quotesData = [
    { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
    { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
    { text: "Success doesn't just find you. You have to go out and get it.", author: "Unknown" },
    { text: "Small steps every day lead to big results.", author: "Unknown" },
    { text: "Stay focused and never give up.", author: "Unknown" },
    { text: "The expert in anything was once a beginner.", author: "Helen Hayes" },
    { text: "Education is the passport to the future, for tomorrow belongs to those who prepare for it today.", author: "Malcolm X" },
    { text: "The beautiful thing about learning is that no one can take it away from you.", author: "B.B. King" },
    { text: "Live as if you were to die tomorrow. Learn as if you were to live forever.", author: "Mahatma Gandhi" },
    { text: "The roots of education are bitter, but the fruit is sweet.", author: "Aristotle" }
];

// 🔹 FUNCTION DECLARATION (Start Studying Button)
function showWelcome() {
    alert("Welcome to Smart Study Hub! Let's start studying 🚀");
}

// 🔹 VIEW DEMO
function viewDemo() {
    alert("Demo mode: Exploring Smart Study Hub features...\n\n• Study Timer: Pomodoro & flow-state timers\n• Notes Manager: Semantic linking & markdown\n• Motivation Quotes: Daily inspiration\n• Progress Tracking: Visual analytics\n\nEnjoy your learning journey! 📚");
}

// 🔹 LOG IN
function showLogin() {
    alert("Log In\n\n🔐 Enter your credentials to access your personalized study dashboard.\n\nDon't have an account? Click 'Get Started' to create one!");
}

// 🔹 GET STARTED
function showGetStarted() {
    alert("Welcome to Cognitive Sanctuary! 🎉\n\nCreate your free account to:\n• Track your study sessions\n• Access notes & insights\n• Join our community\n\nLet's begin your learning journey!");
}

// 🔹 ARROW FUNCTION (Motivation Quote Change)
const changeQuote = () => {
    let randomIndex = Math.floor(Math.random() * quotesData.length);
    let quoteElement = document.getElementById("quoteText");
    let authorElement = document.querySelector(".border-l-4.border-primary p:last-of-type");
    
    if (quoteElement) {
        quoteElement.innerText = `"${quotesData[randomIndex].text}"`;
    }
    
    // Update author if we can find the element
    if (authorElement && !authorElement.classList.contains("text-blue-600")) {
        authorElement.innerText = `— ${quotesData[randomIndex].author}`;
    }
};

// 🔹 FUNCTION STATE (Session Counter)
function increaseSession() {
    sessionCount++;
    let sessionCountElement = document.getElementById("sessionCount");
    if (sessionCountElement) {
        sessionCountElement.innerText = sessionCount;
        
        // Update SVG circle progress
        let circle = document.querySelector('.text-primary[stroke="currentColor"]');
        if (circle) {
            // Calculate new stroke-dashoffset based on session count (max 20 sessions)
            let maxSessions = 20;
            let progress = Math.min(sessionCount / maxSessions, 1);
            let dashoffset = 690 - (690 * progress);
            circle.setAttribute("stroke-dashoffset", dashoffset);
        }
        
        // Show success feedback
        let button = document.querySelector('button[onclick="increaseSession()"]');
        if (button) {
            let originalText = button.innerText;
            button.innerText = "✓ Completed!";
            button.classList.add("bg-green-500");
            button.classList.remove("bg-blue-500");
            setTimeout(() => {
                button.innerText = originalText;
                button.classList.remove("bg-green-500");
                button.classList.add("bg-blue-500");
            }, 1500);
        }
    }
}

// 🔹 LOCAL STATE (Start Study Session)
function startSession() {
    let sessionTime = 25; // Local State
    alert("Study session started for " + sessionTime + " minutes 📚");
}

// 🔹 TIMER FUNCTION
function startTimer() {
    let timerDisplay = document.getElementById("timer");
    let playButton = document.querySelector('button[onclick="startTimer()"] span');
    
    if (isTimerRunning) {
        // Pause the timer
        clearInterval(timer);
        isTimerRunning = false;
        if (playButton) {
            playButton.innerText = "play_arrow";
        }
        if (timerDisplay) {
            timerDisplay.classList.add("text-yellow-500");
        }
    } else {
        // Start the timer
        timer = setInterval(() => {
            seconds++;

            let mins = Math.floor(seconds / 60);
            let secs = seconds % 60;

            let display =
                (mins < 10 ? "0" + mins : mins) +
                ":" +
                (secs < 10 ? "0" + secs : secs);

            if (timerDisplay) {
                timerDisplay.innerText = display;
            }
        }, 1000);
        isTimerRunning = true;
        if (playButton) {
            playButton.innerText = "pause";
        }
        if (timerDisplay) {
            timerDisplay.classList.remove("text-yellow-500");
        }
    }
}

// 🔹 RESET TIMER
const resetTimer = () => {
    clearInterval(timer);
    seconds = 0;
    isTimerRunning = false;
    let timerDisplay = document.getElementById("timer");
    let playButton = document.querySelector('button[onclick="startTimer()"] span');
    
    if (timerDisplay) {
        timerDisplay.innerText = "00:00";
        timerDisplay.classList.remove("text-yellow-500");
    }
    if (playButton) {
        playButton.innerText = "play_arrow";
    }
};

// 🔹 DARK MODE
const toggleMode = () => {
    isDarkMode = !isDarkMode;
    let body = document.body;
    let html = document.documentElement;
    let modeButton = document.querySelector('button[onclick="toggleMode()"]');
    
    if (isDarkMode) {
        // Enable dark mode
        html.classList.add("dark");
        body.classList.add("bg-gray-900");
        body.classList.remove("bg-background");
        body.classList.add("text-white");
        
        // Update icon
        if (modeButton) {
            modeButton.innerText = "☀️";
            modeButton.title = "Toggle Light Mode";
        }
    } else {
        // Disable dark mode
        html.classList.remove("dark");
        body.classList.remove("bg-gray-900", "text-white");
        body.classList.add("bg-background");
        
        // Update icon
        if (modeButton) {
            modeButton.innerText = "🌙";
            modeButton.title = "Toggle Dark Mode";
        }
    }
};

// 🔹 FORM SUBMIT - Shows message on page
function submitForm(event) {
    event.preventDefault();
    
    // Get form values
    let name = document.querySelector('input[placeholder="Your Name"]').value;
    let email = document.querySelector('input[placeholder="hello@example.com"]').value;
    let message = document.querySelector('textarea[placeholder="How can we support your studies?"]').value;
    
    // Validate
    if (!name || !email || !message) {
        alert("Please fill in all fields! ⚠️");
        return;
    }
    
    // Email validation
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address! 📧");
        return;
    }
    
    // Display submitted message on page
    let formContainer = event.target.closest('form').parentElement;
    let existingMessage = document.getElementById('submittedMessage');
    
    // Remove existing message if any
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create success message div
    let messageDiv = document.createElement('div');
    messageDiv.id = 'submittedMessage';
    messageDiv.className = 'bg-green-50 border-l-4 border-green-500 p-6 rounded-lg mb-6';
    messageDiv.innerHTML = `
        <div class="flex items-center gap-3 mb-3">
            <span class="material-symbols-outlined text-green-500" style="font-variation-settings: 'FILL' 1;">check_circle</span>
            <span class="font-bold text-green-700">Message Sent Successfully!</span>
        </div>
        <div class="text-gray-700 space-y-2">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong> ${message}</p>
        </div>
    `;
    
    // Insert message before the form
    formContainer.insertBefore(messageDiv, event.target.closest('form'));
    
    // Reset form
    event.target.reset();
}

// 🔹 FOOTER LINK FUNCTIONS
function showPrivacy() {
    alert("Privacy Policy\n\n📋 Your privacy matters to us.\n\n• We collect minimal data for personalization\n• Your study data is encrypted\n• We never share your information with third parties\n• You can delete your account anytime\n\nFor full details, visit our website.");
}

function showTerms() {
    alert("Terms of Service\n\n📜 By using Cognitive Sanctuary, you agree to:\n\n• Use the platform for educational purposes\n• Maintain account security\n• Not attempt to hack or disrupt the service\n• Respect the community guidelines\n\nWe aim to provide the best learning experience!");
}

function showStudyGuides() {
    alert("Study Guides 📚\n\nAvailable topics:\n\n• Time Management\n• Note-Taking Techniques\n• Memory & Recall\n• Focus & Flow States\n• Exam Preparation\n\nAccess these guides in the 'Notes' section after logging in!");
}

function showSupport() {
    alert("Support Center 🆘\n\nNeed help? We're here for you!\n\n📧 Email: support@cognitivesanctuary.com\n💬 Live Chat: Available 24/7\n📞 Phone: 1-800-STUDY\n\nAverage response time: < 24 hours");
}

// 🔹 NAVIGATION - Scroll to sections
function scrollToSection(sectionId) {
    let section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// 🔹 Update active nav link on scroll
function updateActiveNavLink() {
    let sections = ['hero', 'focus', 'insights', 'community'];
    let navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(sectionId => {
        let section = document.getElementById(sectionId);
        if (section) {
            let rect = section.getBoundingClientRect();
            if (rect.top <= 150 && rect.bottom >= 150) {
                currentSection = sectionId;
            }
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('text-blue-700', 'border-b-2', 'border-blue-600');
        link.classList.add('text-slate-600');
        
        if (link.dataset.section === currentSection) {
            link.classList.add('text-blue-700', 'border-b-2', 'border-blue-600');
            link.classList.remove('text-slate-600');
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log("Cognitive Sanctuary loaded successfully! 🚀");
    
    // Update initial state
    let sessionCountElement = document.getElementById("sessionCount");
    if (sessionCountElement) {
        sessionCountElement.innerText = sessionCount;
    }
    
    // Add scroll event listener for active nav link
    window.addEventListener('scroll', updateActiveNavLink);
});
