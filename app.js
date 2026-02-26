// Variable yahan 'Private' hai kyunke ye ek module hai
const moodColors = ["#E0F2FE", "#DCFCE7", "#FEE2E2", "#FEF3C7", "#F3E8FF"];
let step = 0;

const btn = document.querySelector('#nextBtn');
const body = document.querySelector('#bg');

btn.addEventListener('click', () => {
    // Logic: Modulo (%) operator ensures the loop
    step = (step + 1) % moodColors.length;
    
    // Applying color using Template Literals
    body.style.backgroundColor = `${moodColors[step]}`;
    
    // UI Feedback
    console.log("Current Mood Index:", step);
});