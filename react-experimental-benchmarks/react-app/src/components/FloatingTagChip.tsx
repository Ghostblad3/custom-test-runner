import { Chip } from '@mui/material';

export interface FloatingTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingTagChip({ label = 'FloatingTagChip', onDelete }: FloatingTagChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
