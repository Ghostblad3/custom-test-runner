import { Chip } from '@mui/material';
import { Heavy0879 } from '../barrel-components';

export interface PrimaryEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryEmailChip({ label = 'PrimaryEmailChip', onDelete }: PrimaryEmailChipProps) {
  return (
    <>
      <Heavy0879 />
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
