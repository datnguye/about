const visualObserver = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(entry => {
        entry.target.classList.remove('waiting');
        visualObserver.unobserve(entry.target);
    });
}, { threshold: 0.5 });

document.querySelectorAll('.visual').forEach(visual => {
    visual.classList.add('waiting');
    visualObserver.observe(visual);
});

const goat = document.querySelector('.goat');
const agentForm = document.getElementById('agent-prompt');
const agentInput = document.getElementById('agent-input');
const agentLog = agentForm.parentElement;
let cablesEaten = 0;

const goTo = (path, reply) => {
    setTimeout(() => location.assign(path), 700);
    return reply;
};

const commands = {
    help: () => 'whoami, journey, blog, resume, roast <url>, feed goat, clear',
    whoami: () => 'Someone awesome. The query already said so.',
    journey: () => {
        document.getElementById('journey').scrollIntoView();
        return 'Scrolling through 10+ years of making data behave...';
    },
    blog: () => goTo('/blog/', 'Opening the blog...'),
    resume: () => goTo('/resume/', 'Opening the resume...'),
    roast: url => goTo(`/roast/${url ? `?url=${encodeURIComponent(url)}` : ''}`, 'Heating up the roast machine...'),
    feed: () => {
        goat.classList.remove('goat-fed');
        goat.getBoundingClientRect();
        goat.classList.add('goat-fed');
        cablesEaten += 1;
        return `Baaa! Network cables eaten: ${cablesEaten}`;
    },
    sudo: () => 'Nice try. The goat has root here.'
};

const addLine = (className, text) => {
    const line = document.createElement('p');
    line.className = className;
    line.style.animationDelay = '0s';
    line.textContent = text;
    agentForm.before(line);
};

agentForm.addEventListener('submit', event => {
    event.preventDefault();
    const typed = agentInput.value.trim();
    if (!typed) return;
    agentInput.value = '';
    const [name, argument] = typed.split(/\s+/);
    const command = name.toLowerCase();
    if (command === 'clear') {
        agentLog.replaceChildren(agentForm);
    } else {
        addLine('session-user', typed);
        addLine('session-step', Object.hasOwn(commands, command) ? commands[command](argument) : `I don't know "${name}". Try: help`);
    }
    agentLog.scrollTop = agentLog.scrollHeight;
    agentInput.focus({ preventScroll: true });
});

console.log(`
    ╔══════════════════════════════════════════════════════════════╗
    ║  Welcome to Dat Nguyen's Data & AI Engineering Portfolio!    ║
    ║                                                              ║
    ║  SELECT * FROM developers WHERE is_awesome = true;           ║
    ║  -- Result: You found the easter egg!                        ║
    ║                                                              ║
    ║  Feel free to explore the code and connect with me!          ║
    ╚══════════════════════════════════════════════════════════════╝
`);
