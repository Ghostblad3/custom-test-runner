import { Chip } from '@mui/material';

export interface StackedSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedSkillChip({ label = 'StackedSkillChip', onDelete }: StackedSkillChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
