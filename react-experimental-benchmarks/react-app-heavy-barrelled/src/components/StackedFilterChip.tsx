import { Chip } from '@mui/material';
import { Heavy0719 } from '../barrel-components';

export interface StackedFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedFilterChip({ label = 'StackedFilterChip', onDelete }: StackedFilterChipProps) {
  return (
    <>
      <Heavy0719 />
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
