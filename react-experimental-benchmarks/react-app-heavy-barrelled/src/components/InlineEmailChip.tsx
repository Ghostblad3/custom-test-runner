import { Chip } from '@mui/material';
import { Heavy0765 } from '../barrel-components';

export interface InlineEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineEmailChip({ label = 'InlineEmailChip', onDelete }: InlineEmailChipProps) {
  return (
    <>
      <Heavy0765 />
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
