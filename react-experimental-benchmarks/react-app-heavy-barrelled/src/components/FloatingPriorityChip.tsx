import { Chip } from '@mui/material';
import { Heavy0937 } from '../barrel-components';

export interface FloatingPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingPriorityChip({ label = 'FloatingPriorityChip', onDelete }: FloatingPriorityChipProps) {
  return (
    <>
      <Heavy0937 />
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
