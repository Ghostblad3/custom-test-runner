import { Chip } from '@mui/material';
import { Heavy0071 } from '../barrel-components';

export interface DenseEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseEmailChip({ label = 'DenseEmailChip', onDelete }: DenseEmailChipProps) {
  return (
    <>
      <Heavy0071 />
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
