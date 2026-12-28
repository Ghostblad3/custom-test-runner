import { Chip } from '@mui/material';
import { Heavy0397 } from '../barrel-components';

export interface StackedPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedPriorityChip({ label = 'StackedPriorityChip', onDelete }: StackedPriorityChipProps) {
  return (
    <>
      <Heavy0397 />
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
