import { Chip } from '@mui/material';

export interface PrimarySkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimarySkillChip({ label = 'PrimarySkillChip', onDelete }: PrimarySkillChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
