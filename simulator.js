import { objectives, freshServer, folders, volumeRows, shareRows, formatDisk, saveShare, runCommand } from './file-server.js';

const byId = id => document.getElementById(id);
const simulator = byId('simulator');
const diskForm = byId('create-volume');
const shareForm = byId('share-settings');
const output = byId('console-output');
let server = freshServer();

const checks = objectives.map(([description, hint]) => {
  const item = document.createElement('li');
  const label = document.createElement('span');
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  const text = document.createElement('p');
  summary.textContent = 'Hint';
  text.textContent = hint;
  details.append(summary, text);
  item.append(label, details);
  return { item, label, description, details };
});
byId('objectives').append(...checks.map(check => check.item));

function renderRows(id, rows) {
  byId(id).replaceChildren(...rows.map(row => {
    const item = document.createElement('li');
    item.textContent = row;
    return item;
  }));
}

function refresh() {
  renderRows('volumes', volumeRows(server));
  renderRows('shares', shareRows(server));
  byId('folders').textContent = 'Folders · ' + folders(server).join(' · ');
  byId('extend-archive').disabled = server.archive === 50;
  byId('remove-old').disabled = !server.oldShared;
  byId('remove-engineering').hidden = !server.engineering;

  let complete = 0;
  checks.forEach(({ item, label, description }, index) => {
    const passed = objectives[index][2](server);
    if (passed) complete += 1;
    item.classList.toggle('done', passed);
    label.textContent = (passed ? 'Complete · ' : 'Pending · ') + description;
  });
  byId('sim-progress').value = complete;
  const status = complete === checks.length ? 'Lab complete. All six objectives verified.' :
    complete + ' of ' + checks.length + ' objectives verified';
  if (byId('sim-status').textContent !== status) byId('sim-status').textContent = status;
}

function apply(message) {
  byId('sim-feedback').textContent = message;
  refresh();
}

diskForm.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(diskForm);
  apply(formatDisk(server, {
    letter: form.get('letter'),
    label: form.get('label'),
    system: form.get('system'),
    unit: Number(form.get('unit'))
  }));
});

shareForm.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(shareForm);
  apply(saveShare(server, {
    path: form.get('path'),
    staff: form.get('staff'),
    admins: form.get('admins'),
    everyone: form.get('everyone'),
    abe: form.has('abe'),
    encrypted: form.has('encrypted')
  }));
});

byId('extend-archive').onclick = () => {
  server.archive = 50;
  apply('Archive now uses all 50 GB on Disk 2.');
};
byId('remove-old').onclick = () => apply(runCommand(server, 'Remove-SmbShare -Name OldData -Force'));
byId('remove-engineering').onclick = () => apply(runCommand(server, 'Remove-SmbShare -Name Engineering -Force'));

byId('console-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = byId('command');
  const command = input.value.trim();
  if (!command) return;
  const previousEnumeration = server.engineering?.abe;
  const previousEncryption = server.engineering?.encrypted;
  const result = runCommand(server, command);
  output.textContent += 'PS C:\\> ' + command + '\n' + result + '\n\n';
  output.scrollTop = output.scrollHeight;
  input.value = '';
  if (server.engineering) {
    if (server.engineering.abe !== previousEnumeration) shareForm.elements.abe.checked = server.engineering.abe;
    if (server.engineering.encrypted !== previousEncryption) shareForm.elements.encrypted.checked = server.engineering.encrypted;
  }
  apply(result.split('\n')[0]);
  input.focus();
});

byId('reset-simulator').onclick = () => {
  server = freshServer();
  diskForm.reset();
  shareForm.reset();
  byId('console-form').reset();
  output.textContent = '';
  for (const check of checks) check.details.open = false;
  apply('Server reset to its starting configuration.');
};

export function renderSimulator(active) {
  const entering = simulator.hidden && active;
  simulator.hidden = !active;
  document.querySelector('.hero').hidden = active;
  if (entering) {
    refresh();
    byId('sim-title').focus();
  }
}
