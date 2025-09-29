// Show alert when any scheme card is clicked
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    alert(`आपने "${card.innerText}" पर क्लिक किया है।`);
    // Or redirect to another page
    // window.location.href = "details.html?scheme=" + encodeURIComponent(card.innerText);
  });
});

// Scroll to updates section when called (you can bind this to a button)
function scrollToUpdates() {
  const updateSection = document.querySelector('.updates');
  updateSection.scrollIntoView({ behavior: 'smooth' });
}

// Telegram button click (you can customize this too)
const telegramBtn = document.querySelector('.telegram-btn');
telegramBtn.addEventListener('click', () => {
  console.log("Redirecting to Telegram...");
});
const updates = [
  {
    title: "BIHAR RATION CARD 2025 ONLINE APPLY",
    date: "14/05/2025",
    image: "https://via.placeholder.com/300x150"
  },
  {
    title: "SSC NEW EXAM CALENDAR 2025-26",
    date: "13/05/2025",
    image: "https://via.placeholder.com/300x150"
  },
  {
    title: "BIHAR DELED DUMMY ADMIT CARD",
    date: "12/05/2025",
    image: "https://via.placeholder.com/300x150"
  }
];

const updatesContainer = document.querySelector('.update-cards');
updates.forEach(update => {
  const card = document.createElement('div');
  card.classList.add('update-card');
  card.innerHTML = `
    <img src="${update.image}" alt="${update.title}">
    <p>${update.title} – ${update.date}</p>
  `;
  updatesContainer.appendChild(card);
});
