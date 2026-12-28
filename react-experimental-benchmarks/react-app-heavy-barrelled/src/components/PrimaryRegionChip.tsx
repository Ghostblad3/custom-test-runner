import { Chip } from '@mui/material';
import { Heavy0926 } from '../barrel-components';

export interface PrimaryRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryRegionChip({ label = 'PrimaryRegionChip', onDelete }: PrimaryRegionChipProps) {
  return (
    <>
      <Heavy0926 />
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
