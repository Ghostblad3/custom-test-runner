import { Chip } from '@mui/material';

export interface StackedGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedGenreChip({ label = 'StackedGenreChip', onDelete }: StackedGenreChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
