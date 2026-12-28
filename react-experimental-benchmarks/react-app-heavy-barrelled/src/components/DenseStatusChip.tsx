import { Chip } from '@mui/material';
import { Heavy0593 } from '../barrel-components';

export interface DenseStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseStatusChip({ label = 'DenseStatusChip', onDelete }: DenseStatusChipProps) {
  return (
    <>
      <Heavy0593 />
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
