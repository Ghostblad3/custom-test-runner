import { Chip } from '@mui/material';

export interface SoftRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftRegionChip({ label = 'SoftRegionChip', onDelete }: SoftRegionChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
