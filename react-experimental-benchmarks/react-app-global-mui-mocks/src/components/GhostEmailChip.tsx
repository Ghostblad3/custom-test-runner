import { Chip } from '@mui/material';

export interface GhostEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostEmailChip({ label = 'GhostEmailChip', onDelete }: GhostEmailChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
