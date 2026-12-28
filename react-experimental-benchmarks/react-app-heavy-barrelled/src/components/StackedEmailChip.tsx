import { Chip } from '@mui/material';
import { Heavy0277 } from '../barrel-components';

export interface StackedEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedEmailChip({ label = 'StackedEmailChip', onDelete }: StackedEmailChipProps) {
  return (
    <>
      <Heavy0277 />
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
