import { Chip } from '@mui/material';
import { Heavy0917 } from '../barrel-components';

export interface CompactCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactCityChip({ label = 'CompactCityChip', onDelete }: CompactCityChipProps) {
  return (
    <>
      <Heavy0917 />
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
