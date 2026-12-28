import { Chip } from '@mui/material';
import { Heavy0625 } from '../barrel-components';

export interface StackedColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedColorChip({ label = 'StackedColorChip', onDelete }: StackedColorChipProps) {
  return (
    <>
      <Heavy0625 />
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
