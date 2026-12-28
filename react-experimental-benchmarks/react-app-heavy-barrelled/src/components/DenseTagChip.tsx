import { Chip } from '@mui/material';
import { Heavy0461 } from '../barrel-components';

export interface DenseTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseTagChip({ label = 'DenseTagChip', onDelete }: DenseTagChipProps) {
  return (
    <>
      <Heavy0461 />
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
