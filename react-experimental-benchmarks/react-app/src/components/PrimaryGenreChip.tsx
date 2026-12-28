import { Chip } from '@mui/material';

export interface PrimaryGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryGenreChip({ label = 'PrimaryGenreChip', onDelete }: PrimaryGenreChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
