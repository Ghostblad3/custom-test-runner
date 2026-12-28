import { Chip } from '@mui/material';
import { Heavy0937 } from '../barrel-components';

export interface LargeFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeFilterChip({ label = 'LargeFilterChip', onDelete }: LargeFilterChipProps) {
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
