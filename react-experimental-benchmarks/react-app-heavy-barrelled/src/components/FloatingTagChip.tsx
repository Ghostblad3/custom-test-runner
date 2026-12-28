import { Chip } from '@mui/material';
import { Heavy0508 } from '../barrel-components';

export interface FloatingTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingTagChip({ label = 'FloatingTagChip', onDelete }: FloatingTagChipProps) {
  return (
    <>
      <Heavy0508 />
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
