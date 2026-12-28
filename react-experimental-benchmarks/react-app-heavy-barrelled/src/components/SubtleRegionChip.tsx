import { Chip } from '@mui/material';
import { Heavy0990 } from '../barrel-components';

export interface SubtleRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleRegionChip({ label = 'SubtleRegionChip', onDelete }: SubtleRegionChipProps) {
  return (
    <>
      <Heavy0990 />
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
