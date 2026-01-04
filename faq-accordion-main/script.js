// Select all question rows
const questionRows = document.querySelectorAll('.question-row');

questionRows.forEach((row) => {
  row.addEventListener('click', () => {
    const answer = row.nextElementSibling; // the .answer-row div
    const icon = row.querySelector('.toggle-icon'); // the + or - icon

    // Toggle visibility
    if (answer.style.display === 'block') {
      answer.style.display = 'none';
      icon.src = './assets/images/icon-plus.svg';
    } else {
      answer.style.display = 'block';
      icon.src = './assets/images/icon-minus.svg';
    }
  });
});
