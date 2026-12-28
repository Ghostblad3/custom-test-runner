import { Chip } from '@mui/material';

export interface GhostSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostSkillChip({ label = 'GhostSkillChip', onDelete }: GhostSkillChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
