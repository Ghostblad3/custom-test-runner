import { Chip } from '@mui/material';
import { Heavy0787 } from '../barrel-components';

export interface StackedStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedStatusChip({ label = 'StackedStatusChip', onDelete }: StackedStatusChipProps) {
  return (
    <>
      <Heavy0787 />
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
