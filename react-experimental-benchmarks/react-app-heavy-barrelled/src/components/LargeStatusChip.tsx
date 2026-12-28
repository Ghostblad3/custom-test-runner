import { Chip } from '@mui/material';
import { Heavy0677 } from '../barrel-components';

export interface LargeStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeStatusChip({ label = 'LargeStatusChip', onDelete }: LargeStatusChipProps) {
  return (
    <>
      <Heavy0677 />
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
