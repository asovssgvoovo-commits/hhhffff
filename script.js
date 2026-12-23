// Локальная тренировка: форма создаёт текст заметки прямо на странице.
const form = document.querySelector('.plan-form');
const answer = document.getElementById('answer');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const destination = document.getElementById('destination').value.trim();
  const date = document.getElementById('date').value;
  const duration = document.getElementById('duration').value;
  const count = document.getElementById('count').value;
  const notes = document.getElementById('notes').value.trim();
  answer.textContent = 'План: ' + destination + ' · ' + date +
    ' · Темп: ' + duration + ' · Участники: ' + count +
    (notes ? ' · Заметка: ' + notes : '') +
    '. Проверьте условия и безопасность до выхода.';
});

form.addEventListener('reset', () => {
  answer.textContent = '';
});
