import { Chip } from '@mui/material';
import { Heavy0974 } from '../barrel-components';

export interface FloatingLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingLabelChip({ label = 'FloatingLabelChip', onDelete }: FloatingLabelChipProps) {
  return (
    <>
      <Heavy0974 />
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
