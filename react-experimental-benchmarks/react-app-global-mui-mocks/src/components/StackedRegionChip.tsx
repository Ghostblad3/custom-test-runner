import { Chip } from '@mui/material';

export interface StackedRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedRegionChip({ label = 'StackedRegionChip', onDelete }: StackedRegionChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
