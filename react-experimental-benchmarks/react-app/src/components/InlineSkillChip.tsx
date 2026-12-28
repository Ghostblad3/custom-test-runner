import { Chip } from '@mui/material';

export interface InlineSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineSkillChip({ label = 'InlineSkillChip', onDelete }: InlineSkillChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
