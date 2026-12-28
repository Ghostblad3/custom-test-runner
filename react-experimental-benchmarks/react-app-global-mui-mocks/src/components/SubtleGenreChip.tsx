import { Chip } from '@mui/material';

export interface SubtleGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleGenreChip({ label = 'SubtleGenreChip', onDelete }: SubtleGenreChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
