import { Chip } from '@mui/material';
import { Heavy0882 } from '../barrel-components';

export interface InlineRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineRegionChip({ label = 'InlineRegionChip', onDelete }: InlineRegionChipProps) {
  return (
    <>
      <Heavy0882 />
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
