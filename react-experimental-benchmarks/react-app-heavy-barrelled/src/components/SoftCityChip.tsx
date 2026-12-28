import { Chip } from '@mui/material';
import { Heavy0418 } from '../barrel-components';

export interface SoftCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftCityChip({ label = 'SoftCityChip', onDelete }: SoftCityChipProps) {
  return (
    <>
      <Heavy0418 />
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
