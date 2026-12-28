import { Chip } from '@mui/material';
import { Heavy0331 } from '../barrel-components';

export interface LargeTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeTagChip({ label = 'LargeTagChip', onDelete }: LargeTagChipProps) {
  return (
    <>
      <Heavy0331 />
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
