import { Chip } from '@mui/material';

export interface CompactCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactCityChip({ label = 'CompactCityChip', onDelete }: CompactCityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
