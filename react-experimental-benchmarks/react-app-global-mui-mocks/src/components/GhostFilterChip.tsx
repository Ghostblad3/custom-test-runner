import { Chip } from '@mui/material';

export interface GhostFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostFilterChip({ label = 'GhostFilterChip', onDelete }: GhostFilterChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
