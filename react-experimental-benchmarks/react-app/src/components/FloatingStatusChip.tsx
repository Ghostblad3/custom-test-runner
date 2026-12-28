import { Chip } from '@mui/material';

export interface FloatingStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingStatusChip({ label = 'FloatingStatusChip', onDelete }: FloatingStatusChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
