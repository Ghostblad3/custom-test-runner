import { Chip } from '@mui/material';

export interface LargeSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeSkillChip({ label = 'LargeSkillChip', onDelete }: LargeSkillChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
