import { Chip } from '@mui/material';

export interface GhostTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostTagChip({ label = 'GhostTagChip', onDelete }: GhostTagChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
