import { Chip } from '@mui/material';
import { Heavy0097 } from '../barrel-components';

export interface LargeEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeEmailChip({ label = 'LargeEmailChip', onDelete }: LargeEmailChipProps) {
  return (
    <>
      <Heavy0097 />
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
