import { Chip } from '@mui/material';

export interface SubtleFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleFilterChip({ label = 'SubtleFilterChip', onDelete }: SubtleFilterChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
