function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function checkChoice(btnElement, type) {
    const siblings = btnElement.parentElement.querySelectorAll('.choice-btn');
    siblings.forEach(btn => btn.classList.remove('active'));

    btnElement.classList.add('active');

    const feedback = document.getElementById('quiz-feedback');
    
    if (type === 'fake') {
        feedback.style.color = "#00ff80";
        feedback.innerHTML = `
            <h3>✓ DATA ANALYSIS SUCCESS</h3>
            <p>You correctly distinguished between an <strong>Inference</strong> (sound) and a <strong>Fact</strong> (the visual glitch). In STS, evaluating technical data is the key to resisting social engineering.</p>
        `;
    } else {
        feedback.style.color = "#ff0055";
        feedback.innerHTML = `
            <h3>× DECEPTION ALERT</h3>
            <p>You fell for the "Acoustic Inference." Scammers rely on your emotional familiarity with a voice. Always prioritize observable technical artifacts over your intuition when dealing with AI.</p>
        `;
    }
}