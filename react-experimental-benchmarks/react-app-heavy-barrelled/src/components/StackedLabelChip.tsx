import { Chip } from '@mui/material';
import { Heavy0703 } from '../barrel-components';

export interface StackedLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedLabelChip({ label = 'StackedLabelChip', onDelete }: StackedLabelChipProps) {
  return (
    <>
      <Heavy0703 />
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
