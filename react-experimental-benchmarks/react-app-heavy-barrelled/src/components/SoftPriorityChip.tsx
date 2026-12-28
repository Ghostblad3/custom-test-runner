import { Chip } from '@mui/material';
import { Heavy0856 } from '../barrel-components';

export interface SoftPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftPriorityChip({ label = 'SoftPriorityChip', onDelete }: SoftPriorityChipProps) {
  return (
    <>
      <Heavy0856 />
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
