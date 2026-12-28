import { Chip } from '@mui/material';
import { Heavy0382 } from '../barrel-components';

export interface GhostCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostCityChip({ label = 'GhostCityChip', onDelete }: GhostCityChipProps) {
  return (
    <>
      <Heavy0382 />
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
