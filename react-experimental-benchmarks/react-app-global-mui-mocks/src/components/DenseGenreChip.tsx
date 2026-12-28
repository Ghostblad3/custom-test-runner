import { Chip } from '@mui/material';

export interface DenseGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseGenreChip({ label = 'DenseGenreChip', onDelete }: DenseGenreChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
