import { Chip } from '@mui/material';
import { Heavy0398 } from '../barrel-components';

export interface StackedRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedRegionChip({ label = 'StackedRegionChip', onDelete }: StackedRegionChipProps) {
  return (
    <>
      <Heavy0398 />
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
