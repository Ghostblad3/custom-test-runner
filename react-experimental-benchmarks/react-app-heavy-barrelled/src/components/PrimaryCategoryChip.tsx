import { Chip } from '@mui/material';
import { Heavy0485 } from '../barrel-components';

export interface PrimaryCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryCategoryChip({ label = 'PrimaryCategoryChip', onDelete }: PrimaryCategoryChipProps) {
  return (
    <>
      <Heavy0485 />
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
