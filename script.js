const teacherName = document.getElementById('teacherName');
const quote = document.getElementById('quote');
const personalizeBtn = document.getElementById('personalizeBtn');
const quoteBtn = document.getElementById('quoteBtn');
const thanksBtn = document.getElementById('thanksBtn');
const themeSwitch = document.getElementById('themeSwitch');
const card = document.querySelector('.card');

const quotes = [
  '“A good teacher is like a candle—it consumes itself to light the way for others.”',
  '“The influence of a good teacher can never be erased.”',
  '“Teaching is the profession that creates all other professions.”',
  '“A teacher takes a hand, opens a mind, and touches a heart.”'
];

personalizeBtn.addEventListener('click', () => {
  let name = prompt('Enter your teacher\'s name:');
  if(name){
    teacherName.textContent = `Dear ${name}`;
  }
});

quoteBtn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quote.textContent = quotes[randomIndex];
});

thanksBtn.addEventListener('click', () => {
  alert('Thank you for everything you do! 💖');
});

themeSwitch.addEventListener('change', () => {
  document.body.classList.add('theme-transition');
  document.body.classList.toggle('dark');
  card.classList.add('animate-theme');
  setTimeout(() => {
    card.classList.remove('animate-theme');
    document.body.classList.remove('theme-transition');
  }, 800);
});