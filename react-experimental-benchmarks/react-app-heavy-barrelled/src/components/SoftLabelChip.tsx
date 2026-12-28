import { Chip } from '@mui/material';
import { Heavy0932 } from '../barrel-components';

export interface SoftLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftLabelChip({ label = 'SoftLabelChip', onDelete }: SoftLabelChipProps) {
  return (
    <>
      <Heavy0932 />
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
