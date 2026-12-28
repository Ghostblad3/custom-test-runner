import { Chip } from '@mui/material';

export interface SoftGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftGenreChip({ label = 'SoftGenreChip', onDelete }: SoftGenreChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
