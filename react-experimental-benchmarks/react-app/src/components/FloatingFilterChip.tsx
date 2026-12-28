import { Chip } from '@mui/material';

export interface FloatingFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingFilterChip({ label = 'FloatingFilterChip', onDelete }: FloatingFilterChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
