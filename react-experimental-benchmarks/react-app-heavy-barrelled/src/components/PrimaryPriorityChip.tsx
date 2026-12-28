import { Chip } from '@mui/material';
import { Heavy0516 } from '../barrel-components';

export interface PrimaryPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryPriorityChip({ label = 'PrimaryPriorityChip', onDelete }: PrimaryPriorityChipProps) {
  return (
    <>
      <Heavy0516 />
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
