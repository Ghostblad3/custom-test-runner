import { Chip } from '@mui/material';

export interface FloatingSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingSkillChip({ label = 'FloatingSkillChip', onDelete }: FloatingSkillChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
