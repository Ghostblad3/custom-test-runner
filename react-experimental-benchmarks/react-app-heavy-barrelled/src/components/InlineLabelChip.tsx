import { Chip } from '@mui/material';
import { Heavy0198 } from '../barrel-components';

export interface InlineLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineLabelChip({ label = 'InlineLabelChip', onDelete }: InlineLabelChipProps) {
  return (
    <>
      <Heavy0198 />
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
