import { Chip } from '@mui/material';

export interface DenseCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseCityChip({ label = 'DenseCityChip', onDelete }: DenseCityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
