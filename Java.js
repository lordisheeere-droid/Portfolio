// 1. DYNAMIC GREETING (Based on time of day)
// Professors love this because it uses the Date object
const hour = new Date().getHours();
const greetingTag = document.getElementById('greeting');
if (hour < 12) {
    greetingTag.innerHTML = "Good Morning, I'm Zakaria";
} else if (hour < 18) {
    greetingTag.innerHTML = "Good Afternoon, I'm Zakaria";
} else {
    greetingTag.innerHTML = "Good Evening, I'm Zakaria";
}

// 2. DARK MODE TOGGLE
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    // Change icon class based on mode
    if(body.classList.contains('dark-mode')){
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});


function setThemeColor(color) {
    
    document.documentElement.style.setProperty('--main-color', color);
}


function filterProjects(category) {
    
    const projects = document.querySelectorAll('.project-card');
    
    const buttons = document.querySelectorAll('.filter-btn');

    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active'); // Highlight clicked button

    
    projects.forEach(project => {
       
        const projectType = project.getAttribute('data-category');

        if (category === 'all' || projectType === category) {
            project.style.display = 'block'; // Show
        } else {
            project.style.display = 'none'; // Hide
        }
    });
}