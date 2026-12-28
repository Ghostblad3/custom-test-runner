import { Chip } from '@mui/material';

export interface DenseColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseColorChip({ label = 'DenseColorChip', onDelete }: DenseColorChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
