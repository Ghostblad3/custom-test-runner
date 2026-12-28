import { Chip } from '@mui/material';
import { Heavy0408 } from '../barrel-components';

export interface StackedTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedTagChip({ label = 'StackedTagChip', onDelete }: StackedTagChipProps) {
  return (
    <>
      <Heavy0408 />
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
