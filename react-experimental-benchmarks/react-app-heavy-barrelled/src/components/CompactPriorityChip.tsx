import { Chip } from '@mui/material';
import { Heavy0999 } from '../barrel-components';

export interface CompactPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactPriorityChip({ label = 'CompactPriorityChip', onDelete }: CompactPriorityChipProps) {
  return (
    <>
      <Heavy0999 />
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
