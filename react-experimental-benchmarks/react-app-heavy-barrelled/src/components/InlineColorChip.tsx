import { Chip } from '@mui/material';
import { Heavy0492 } from '../barrel-components';

export interface InlineColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineColorChip({ label = 'InlineColorChip', onDelete }: InlineColorChipProps) {
  return (
    <>
      <Heavy0492 />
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
