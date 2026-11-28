export const objectives = [
  ['Format Disk 1 as P: Projects with ReFS and 64 KB allocation units.', 'Choose P and ReFS in Storage, then select 64 KB.', state =>
    state.project?.letter === 'P' && state.project.label.toLowerCase() === 'projects' &&
    state.project.system === 'ReFS' && state.project.unit === 65536],
  ['Extend the Archive volume to 50 GB.', 'Disk 2 has 45 GB of unallocated space after Archive.', state => state.archive === 50],
  ['Share P:\\Engineering with Change for Engineering Staff, Full for Administrators, and no Everyone grant.',
    'Use the folder path shown in the inventory. Check all three share permissions.', state =>
      state.engineering?.path.toLowerCase() === 'p:\\engineering' && state.engineering.staff === 'Change' &&
      state.engineering.admins === 'Full' && state.engineering.everyone === 'None'],
  ['Enable access-based enumeration on Engineering.', 'Set FolderEnumerationMode to AccessBased or use the share checkbox.',
    state => state.engineering?.abe === true],
  ['Require SMB encryption for Engineering.', 'Use EncryptData in PowerShell or the share checkbox.',
    state => state.engineering?.encrypted === true],
  ['Stop sharing OldData and preserve the underlying folder.', 'Remove the SMB share entry. The folder inventory should still show C:\\OldData.',
    state => !state.oldShared && folders(state).includes('C:\\OldData')]
];

export function freshServer() {
  return { project: null, archive: 5, engineering: null, oldShared: true };
}

export function folders(state) {
  const paths = ['C:\\OldData'];
  if (state.project) paths.push(state.project.letter + ':\\Engineering');
  return paths;
}

export function volumeRows(state) {
  const result = ['C: System · NTFS · 80 GB', 'V: Archive · NTFS · ' + state.archive + ' GB'];
  if (state.project) {
    const { letter, label, system, unit } = state.project;
    result.push(letter + ': ' + label + ' · ' + system + ' · 100 GB · ' + unit / 1024 + ' KB allocation units');
  }
  return result;
}

export function shareRows(state) {
  const result = [];
  if (state.oldShared) result.push('OldData → C:\\OldData · Everyone: Read');
  if (state.engineering) {
    const { path, staff, admins, everyone, abe, encrypted } = state.engineering;
    result.push('Engineering → ' + path + ' · Staff: ' + staff + ' · Administrators: ' + admins +
      ' · Everyone: ' + everyone + ' · Access-based enumeration: ' + (abe ? 'On' : 'Off') +
      ' · SMB encryption: ' + (encrypted ? 'On' : 'Off'));
  }
  return result;
}

export function formatDisk(state, project) {
  if (!project.label.trim()) return 'Enter a volume label.';
  if (state.engineering && project.letter !== state.project?.letter) {
    return 'Remove the Engineering share before changing its drive letter.';
  }
  state.project = { ...project, label: project.label.trim() };
  return 'Disk 1 formatted. The lab seeded an Engineering folder on the new volume.';
}

export function saveShare(state, settings) {
  const path = folders(state).slice(1).find(folder => folder.toLowerCase() === settings.path.trim().toLowerCase());
  if (!path) return 'Format Disk 1 and enter the Engineering folder path shown in the inventory.';
  state.engineering = { ...settings, path };
  return 'Engineering share settings applied.';
}

export function runCommand(state, command) {
  const input = command.trim();
  const normalized = input.toLowerCase();
  switch (normalized) {
    case 'help':
      return [
        'Get-Volume', 'Get-SmbShare', 'Get-ChildItem',
        'Set-SmbShare -Name Engineering -FolderEnumerationMode AccessBased',
        'Set-SmbShare -Name Engineering -FolderEnumerationMode Unrestricted',
        'Set-SmbShare -Name Engineering -EncryptData $true',
        'Set-SmbShare -Name Engineering -EncryptData $false',
        'Remove-SmbShare -Name OldData -Force',
        'Remove-SmbShare -Name Engineering -Force'
      ].join('\n');
    case 'get-volume': return volumeRows(state).join('\n');
    case 'get-smbshare': return shareRows(state).join('\n') || 'No shares.';
    case 'get-childitem': return folders(state).join('\n');
    case 'remove-smbshare -name olddata -force':
      state.oldShared = false;
      return 'OldData is no longer shared. C:\\OldData is still present.';
    case 'remove-smbshare -name engineering -force':
      state.engineering = null;
      return 'Engineering is no longer shared. Its folder is still present.';
  }
  const enumeration = input.match(/^Set-SmbShare\s+-Name\s+Engineering\s+-FolderEnumerationMode\s+(AccessBased|Unrestricted)$/i);
  const encryption = input.match(/^Set-SmbShare\s+-Name\s+Engineering\s+-EncryptData\s+(\$true|\$false)$/i);
  if (!enumeration && !encryption) return 'Unsupported command. Enter help for the simulated syntax.';
  if (!state.engineering) return 'Engineering share does not exist.';
  if (enumeration) state.engineering.abe = enumeration[1].toLowerCase() === 'accessbased';
  if (encryption) state.engineering.encrypted = encryption[1].toLowerCase() === '$true';
  return 'Engineering share updated.';
}
