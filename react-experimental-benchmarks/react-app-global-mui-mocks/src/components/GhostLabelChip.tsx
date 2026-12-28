import { Chip } from '@mui/material';

export interface GhostLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostLabelChip({ label = 'GhostLabelChip', onDelete }: GhostLabelChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
