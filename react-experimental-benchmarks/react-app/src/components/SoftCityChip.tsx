import { Chip } from '@mui/material';

export interface SoftCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftCityChip({ label = 'SoftCityChip', onDelete }: SoftCityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
