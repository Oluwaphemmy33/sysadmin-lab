import { levels, labs } from './curriculum.js';
import { renderSimulator } from './simulator.js';

const element = id => document.getElementById(id);
const completed = new Set();
try {
  for (const id of JSON.parse(localStorage.getItem('sysadmin-lab-progress') ?? '[]')) {
    if (Object.hasOwn(labs, id)) completed.add(id);
  }
} catch {
  // Keep the current session playable if storage is unavailable.
}

function showCurriculum() {
  element('progress').textContent = `${completed.size} of ${Object.keys(labs).length} Foundations labs completed`;
  element('levels').replaceChildren(...levels.map(([title, goal, topics], index) => {
    const card = document.createElement('article');
    const heading = document.createElement('h3');
    heading.textContent = `Level ${index + 1} · ${title}`;
    const summary = document.createElement('p');
    summary.className = 'goal';
    summary.textContent = goal;
    const list = document.createElement('ul');
    for (const [name, id] of topics) {
      const item = document.createElement('li');
      if (id) {
        const link = document.createElement('a');
        link.href = id === 'simulator' ? '#simulator' : `#lab/${id}`;
        link.textContent = name;
        item.append(link);
        if (completed.has(id)) item.append(' · Completed');
      } else {
        item.textContent = name;
      }
      list.append(item);
    }
    card.append(heading, summary, list);
    return card;
  }));
}

function openLab() {
  renderSimulator(location.hash === '#simulator');
  const id = location.hash.slice(5);
  const workspace = element('workspace');
  workspace.hidden = !location.hash.startsWith('#lab/') || !Object.hasOwn(labs, id);
  if (workspace.hidden) return;
  const { title, brief, objectives } = labs[id];
  const next = element('next');
  const nextLab = element('next-lab');
  let current = 0;
  element('lab-title').textContent = title;
  element('brief').textContent = brief;
  nextLab.hidden = true;

  function showObjective() {
    const [question, answer, alternatives, explanation] = objectives[current];
    const choices = [answer, ...alternatives];
    const shift = (id.length + current) % choices.length;
    const buttons = choices.slice(shift).concat(choices.slice(0, shift)).map(choice => {
      const button = document.createElement('button');
      button.textContent = choice;
      button.onclick = () => {
        if (choice !== answer) {
          element('feedback').textContent = 'Try again. Review the ticket and choose the action that directly addresses the evidence.';
          return;
        }
        element('feedback').textContent = explanation;
        if (current + 1 < objectives.length) {
          next.hidden = false;
          next.focus();
        } else {
          completed.add(id);
          try {
            localStorage.setItem('sysadmin-lab-progress', JSON.stringify([...completed]));
          } catch {
            // Completion is still recorded for this session.
          }
          showCurriculum();
          element('feedback').textContent += ' Lab complete.';
          const ids = Object.keys(labs);
          const following = ids[ids.indexOf(id) + 1];
          nextLab.href = following ? `#lab/${following}` : '#curriculum';
          nextLab.textContent = following ? 'Next lab' : 'Return to curriculum';
          nextLab.hidden = false;
          nextLab.focus();
        }
        for (const option of buttons) option.disabled = true;
      };
      return button;
    });
    element('step').textContent = `Objective ${current + 1} of ${objectives.length} · ${question}`;
    element('choices').replaceChildren(...buttons);
    element('feedback').textContent = '';
    next.hidden = true;
  }

  next.onclick = () => {
    current += 1;
    showObjective();
    element('choices').firstElementChild.focus();
  };
  showObjective();
  element('lab-title').focus();
}

showCurriculum();
openLab();
window.addEventListener('hashchange', openLab);
