import { Chip } from '@mui/material';
import { Heavy0957 } from '../barrel-components';

export interface FloatingColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingColorChip({ label = 'FloatingColorChip', onDelete }: FloatingColorChipProps) {
  return (
    <>
      <Heavy0957 />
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
