import { Chip } from '@mui/material';
import { Heavy0426 } from '../barrel-components';

export interface PrimaryLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryLabelChip({ label = 'PrimaryLabelChip', onDelete }: PrimaryLabelChipProps) {
  return (
    <>
      <Heavy0426 />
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
