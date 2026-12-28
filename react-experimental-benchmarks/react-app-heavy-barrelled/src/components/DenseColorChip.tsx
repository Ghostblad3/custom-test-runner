import { Chip } from '@mui/material';
import { Heavy0743 } from '../barrel-components';

export interface DenseColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseColorChip({ label = 'DenseColorChip', onDelete }: DenseColorChipProps) {
  return (
    <>
      <Heavy0743 />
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
