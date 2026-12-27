// Without JavaScript the assessments and their sources are available as plain text.
document.querySelectorAll('.example').forEach(example => {
    const choices = example.querySelector('.choices');
    const answer = example.querySelector('.answer');
    const verdict = answer.querySelector('.verdict');
    const feedback = document.createElement('span');
    verdict.prepend(feedback);

    const buttons = choices.querySelectorAll('button');
    buttons.forEach(button => {
        button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', () => {
            const correct = (button.value === 'yes') === (example.dataset.nova === '4');
            buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
            answer.hidden = false;
            feedback.textContent = correct ? 'Correct! ' : 'Not quite. ';
        });
    });
    answer.hidden = true;
    choices.hidden = false;
});
