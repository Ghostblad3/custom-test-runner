import { Chip } from '@mui/material';

export interface SubtleSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleSkillChip({ label = 'SubtleSkillChip', onDelete }: SubtleSkillChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
