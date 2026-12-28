import { Chip } from '@mui/material';
import { Heavy0978 } from '../barrel-components';

export interface FloatingFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingFilterChip({ label = 'FloatingFilterChip', onDelete }: FloatingFilterChipProps) {
  return (
    <>
      <Heavy0978 />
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
