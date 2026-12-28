import { Chip } from '@mui/material';
import { Heavy0778 } from '../barrel-components';

export interface LargeColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeColorChip({ label = 'LargeColorChip', onDelete }: LargeColorChipProps) {
  return (
    <>
      <Heavy0778 />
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
