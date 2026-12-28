import { Chip } from '@mui/material';
import { Heavy0234 } from '../barrel-components';

export interface SubtleLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleLabelChip({ label = 'SubtleLabelChip', onDelete }: SubtleLabelChipProps) {
  return (
    <>
      <Heavy0234 />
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
