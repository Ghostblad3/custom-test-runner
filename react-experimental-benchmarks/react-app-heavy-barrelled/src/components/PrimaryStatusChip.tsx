import { Chip } from '@mui/material';
import { Heavy0109 } from '../barrel-components';

export interface PrimaryStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryStatusChip({ label = 'PrimaryStatusChip', onDelete }: PrimaryStatusChipProps) {
  return (
    <>
      <Heavy0109 />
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
