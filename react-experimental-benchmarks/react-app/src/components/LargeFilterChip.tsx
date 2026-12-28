import { Chip } from '@mui/material';

export interface LargeFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeFilterChip({ label = 'LargeFilterChip', onDelete }: LargeFilterChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
