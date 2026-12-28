import { Chip } from '@mui/material';

export interface SoftSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftSkillChip({ label = 'SoftSkillChip', onDelete }: SoftSkillChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
