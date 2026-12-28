import { Chip } from '@mui/material';

export interface InlineGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineGenreChip({ label = 'InlineGenreChip', onDelete }: InlineGenreChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
