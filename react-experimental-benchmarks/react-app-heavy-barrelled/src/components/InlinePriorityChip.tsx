import { Chip } from '@mui/material';
import { Heavy0550 } from '../barrel-components';

export interface InlinePriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlinePriorityChip({ label = 'InlinePriorityChip', onDelete }: InlinePriorityChipProps) {
  return (
    <>
      <Heavy0550 />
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
