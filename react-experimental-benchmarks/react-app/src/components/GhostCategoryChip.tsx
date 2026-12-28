import { Chip } from '@mui/material';

export interface GhostCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostCategoryChip({ label = 'GhostCategoryChip', onDelete }: GhostCategoryChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
