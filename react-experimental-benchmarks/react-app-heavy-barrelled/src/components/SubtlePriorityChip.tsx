import { Chip } from '@mui/material';
import { Heavy0416 } from '../barrel-components';

export interface SubtlePriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtlePriorityChip({ label = 'SubtlePriorityChip', onDelete }: SubtlePriorityChipProps) {
  return (
    <>
      <Heavy0416 />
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
