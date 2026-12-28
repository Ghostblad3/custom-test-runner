import { Chip } from '@mui/material';

export interface LargeRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeRegionChip({ label = 'LargeRegionChip', onDelete }: LargeRegionChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
