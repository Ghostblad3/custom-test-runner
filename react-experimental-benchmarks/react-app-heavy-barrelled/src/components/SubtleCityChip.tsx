import { Chip } from '@mui/material';
import { Heavy0671 } from '../barrel-components';

export interface SubtleCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleCityChip({ label = 'SubtleCityChip', onDelete }: SubtleCityChipProps) {
  return (
    <>
      <Heavy0671 />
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
