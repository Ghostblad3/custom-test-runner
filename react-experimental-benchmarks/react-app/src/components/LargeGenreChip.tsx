import { Chip } from '@mui/material';

export interface LargeGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeGenreChip({ label = 'LargeGenreChip', onDelete }: LargeGenreChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
