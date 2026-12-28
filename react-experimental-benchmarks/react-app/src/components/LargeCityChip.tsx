import { Chip } from '@mui/material';

export interface LargeCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeCityChip({ label = 'LargeCityChip', onDelete }: LargeCityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
