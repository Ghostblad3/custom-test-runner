import { Chip } from '@mui/material';
import { Heavy0063 } from '../barrel-components';

export interface FloatingStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingStatusChip({ label = 'FloatingStatusChip', onDelete }: FloatingStatusChipProps) {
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
