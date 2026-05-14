const topicInput = document.getElementById('topicInput');
const platformSelect = document.getElementById('platformSelect');
const toneSelect = document.getElementById('toneSelect');
const generateButton = document.getElementById('generateButton');
const resultsContainer = document.getElementById('results');

const hookTemplates = {
  TikTok: [
    'Watch me transform {topic} into a viral moment in 15 seconds.',
    'This {topic} trick changed everything — here’s why.',
    'If you love {topic}, you can’t miss this one.',
    'The secret behind {topic} that no one tells you.'
  ],
  Reels: [
    'Here’s the honest truth about {topic} — ready?',
    'Three quick tips for making {topic} unforgettable.',
    'Stop scrolling if you want better {topic} results.',
    'You’ll be surprised how simple {topic} can be.'
  ],
  YouTube: [
    'Why {topic} is the biggest story you need today.',
    'I tried {topic} for 30 days and this happened.',
    'The real reason {topic} works — explained.',
    'A complete {topic} breakdown in under 5 minutes.'
  ]
};

function formatHook(template, topic) {
  return template.replace('{topic}', topic.trim() || 'your idea');
}

function createResultCard(text) {
  const card = document.createElement('div');
  card.className = 'result-card';

  const paragraph = document.createElement('p');
  paragraph.textContent = text;

  const copyGroup = document.createElement('div');
  copyGroup.className = 'copy-group';

  const copyButton = document.createElement('button');
  copyButton.className = 'copy-button';
  copyButton.textContent = 'Copy';
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      copyButton.textContent = 'Copied!';
      setTimeout(() => {
        copyButton.textContent = 'Copy';
      }, 1500);
    } catch (error) {
      copyButton.textContent = 'Retry';
    }
  });

  copyGroup.appendChild(copyButton);
  card.appendChild(paragraph);
  card.appendChild(copyGroup);
  return card;
}

function generateHooks() {
  const topic = topicInput.value.trim();
  const platform = platformSelect.value;
  const tone = toneSelect.value;

  if (!topic) {
    topicInput.focus();
    topicInput.placeholder = 'Tell me what your content is about to generate hooks.';
    return;
  }

  resultsContainer.innerHTML = '';
  const templates = hookTemplates[platform] || hookTemplates.TikTok;

  templates.forEach((template) => {
    const hook = formatHook(template, topic);
    const toneLabel = ` [${tone}]`;
    resultsContainer.appendChild(createResultCard(hook + toneLabel));
  });
}

generateButton.addEventListener('click', generateHooks);

topicInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && event.ctrlKey) {
    generateHooks();
  }
});
