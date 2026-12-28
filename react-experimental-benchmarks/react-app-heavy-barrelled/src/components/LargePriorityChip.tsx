import { Chip } from '@mui/material';
import { Heavy0231 } from '../barrel-components';

export interface LargePriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargePriorityChip({ label = 'LargePriorityChip', onDelete }: LargePriorityChipProps) {
  return (
    <>
      <Heavy0231 />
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
