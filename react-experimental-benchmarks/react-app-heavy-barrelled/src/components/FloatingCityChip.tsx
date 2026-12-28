import { Chip } from '@mui/material';
import { Heavy0596 } from '../barrel-components';

export interface FloatingCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingCityChip({ label = 'FloatingCityChip', onDelete }: FloatingCityChipProps) {
  return (
    <>
      <Heavy0596 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}
