import { Chip } from '@mui/material';

export interface CompactGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactGenreChip({ label = 'CompactGenreChip', onDelete }: CompactGenreChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
