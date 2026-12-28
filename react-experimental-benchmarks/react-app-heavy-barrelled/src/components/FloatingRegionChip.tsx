import { Chip } from '@mui/material';
import { Heavy0149 } from '../barrel-components';

export interface FloatingRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingRegionChip({ label = 'FloatingRegionChip', onDelete }: FloatingRegionChipProps) {
  return (
    <>
      <Heavy0149 />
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
