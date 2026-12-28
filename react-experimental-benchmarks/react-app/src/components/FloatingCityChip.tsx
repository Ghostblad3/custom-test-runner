import { Chip } from '@mui/material';

export interface FloatingCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingCityChip({ label = 'FloatingCityChip', onDelete }: FloatingCityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
