import { Chip } from '@mui/material';

export interface GhostGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostGenreChip({ label = 'GhostGenreChip', onDelete }: GhostGenreChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
