import { Chip } from '@mui/material';
import { Heavy0814 } from '../barrel-components';

export interface SoftRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftRegionChip({ label = 'SoftRegionChip', onDelete }: SoftRegionChipProps) {
  return (
    <>
      <Heavy0814 />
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
