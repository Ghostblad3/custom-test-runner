import { Chip } from '@mui/material';
import { Heavy0323 } from '../barrel-components';

export interface DensePriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DensePriorityChip({ label = 'DensePriorityChip', onDelete }: DensePriorityChipProps) {
  return (
    <>
      <Heavy0323 />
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
