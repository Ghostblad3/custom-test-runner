import { Chip } from '@mui/material';
import { Heavy0248 } from '../barrel-components';

export interface StackedUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedUserChip({ label = 'StackedUserChip', onDelete }: StackedUserChipProps) {
  return (
    <>
      <Heavy0248 />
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
