import { Chip } from '@mui/material';
import { Heavy0835 } from '../barrel-components';

export interface DenseLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseLabelChip({ label = 'DenseLabelChip', onDelete }: DenseLabelChipProps) {
  return (
    <>
      <Heavy0835 />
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
