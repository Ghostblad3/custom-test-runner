import { Chip } from '@mui/material';
import { Heavy0915 } from '../barrel-components';

export interface LargeLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeLabelChip({ label = 'LargeLabelChip', onDelete }: LargeLabelChipProps) {
  return (
    <>
      <Heavy0915 />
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
