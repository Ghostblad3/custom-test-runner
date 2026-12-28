import { Chip } from '@mui/material';
import { Heavy0967 } from '../barrel-components';

export interface CompactLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactLabelChip({ label = 'CompactLabelChip', onDelete }: CompactLabelChipProps) {
  return (
    <>
      <Heavy0967 />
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
