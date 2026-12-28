import { Chip } from '@mui/material';

export interface BorderedSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedSkillChip({ label = 'BorderedSkillChip', onDelete }: BorderedSkillChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
