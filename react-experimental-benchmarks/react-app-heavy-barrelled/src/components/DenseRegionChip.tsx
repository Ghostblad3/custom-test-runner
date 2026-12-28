import { Chip } from '@mui/material';
import { Heavy0849 } from '../barrel-components';

export interface DenseRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseRegionChip({ label = 'DenseRegionChip', onDelete }: DenseRegionChipProps) {
  return (
    <>
      <Heavy0849 />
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
