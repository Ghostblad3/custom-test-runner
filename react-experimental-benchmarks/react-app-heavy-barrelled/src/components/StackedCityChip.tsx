import { Chip } from '@mui/material';
import { Heavy0694 } from '../barrel-components';

export interface StackedCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedCityChip({ label = 'StackedCityChip', onDelete }: StackedCityChipProps) {
  return (
    <>
      <Heavy0694 />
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
