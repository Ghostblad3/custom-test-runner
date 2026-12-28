import { Chip } from '@mui/material';

export interface FloatingGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingGenreChip({ label = 'FloatingGenreChip', onDelete }: FloatingGenreChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
