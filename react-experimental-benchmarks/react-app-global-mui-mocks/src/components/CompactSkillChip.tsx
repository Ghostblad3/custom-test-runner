import { Chip } from '@mui/material';

export interface CompactSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactSkillChip({ label = 'CompactSkillChip', onDelete }: CompactSkillChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
