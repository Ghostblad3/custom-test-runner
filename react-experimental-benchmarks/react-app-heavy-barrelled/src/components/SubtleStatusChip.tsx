import { Chip } from '@mui/material';
import { Heavy0699 } from '../barrel-components';

export interface SubtleStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleStatusChip({ label = 'SubtleStatusChip', onDelete }: SubtleStatusChipProps) {
  return (
    <>
      <Heavy0699 />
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
