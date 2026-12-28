import { Chip } from '@mui/material';
import { Heavy0063 } from '../barrel-components';

export interface PrimaryCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryCityChip({ label = 'PrimaryCityChip', onDelete }: PrimaryCityChipProps) {
  return (
    <>
      <Heavy0063 />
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
