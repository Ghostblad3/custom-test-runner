import { Chip } from '@mui/material';
import { Heavy0968 } from '../barrel-components';

export interface LargeCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeCityChip({ label = 'LargeCityChip', onDelete }: LargeCityChipProps) {
  return (
    <>
      <Heavy0968 />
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
