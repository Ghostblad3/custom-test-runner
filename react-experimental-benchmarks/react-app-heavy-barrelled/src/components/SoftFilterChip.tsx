import { Chip } from '@mui/material';
import { Heavy0999 } from '../barrel-components';

export interface SoftFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftFilterChip({ label = 'SoftFilterChip', onDelete }: SoftFilterChipProps) {
  return (
    <>
      <Heavy0999 />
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
