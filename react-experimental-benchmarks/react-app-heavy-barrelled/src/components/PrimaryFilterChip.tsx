import { Chip } from '@mui/material';
import { Heavy0541 } from '../barrel-components';

export interface PrimaryFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryFilterChip({ label = 'PrimaryFilterChip', onDelete }: PrimaryFilterChipProps) {
  return (
    <>
      <Heavy0541 />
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
