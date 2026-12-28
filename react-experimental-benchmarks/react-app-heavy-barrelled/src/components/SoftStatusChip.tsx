import { Chip } from '@mui/material';
import { Heavy0095 } from '../barrel-components';

export interface SoftStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftStatusChip({ label = 'SoftStatusChip', onDelete }: SoftStatusChipProps) {
  return (
    <>
      <Heavy0095 />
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
