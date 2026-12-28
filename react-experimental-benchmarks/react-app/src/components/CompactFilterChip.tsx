import { Chip } from '@mui/material';

export interface CompactFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactFilterChip({ label = 'CompactFilterChip', onDelete }: CompactFilterChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
