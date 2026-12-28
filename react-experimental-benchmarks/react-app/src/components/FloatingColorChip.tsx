import { Chip } from '@mui/material';

export interface FloatingColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingColorChip({ label = 'FloatingColorChip', onDelete }: FloatingColorChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
