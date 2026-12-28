// Global lightweight stand-ins for every @mui/material component used under src/.
// They render plain DOM with the same roles, labels and callbacks the components
// rely on, so tests exercise our components without MUI's styling/portal machinery.
// Registered for all test files via vi.mock in ./setup.ts.
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useId,
  useState,
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';

type Sx = unknown; // MUI's sx prop: accepted and ignored so it never reaches the DOM.

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// ---------- Alert ----------
// MUI's real class names are `MuiAlert-root` and `MuiAlert-color<Severity>`.
export type AlertColor = 'success' | 'info' | 'warning' | 'error';
interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  severity?: AlertColor;
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
  action?: ReactNode;
  variant?: string;
  color?: string;
  icon?: ReactNode;
  sx?: Sx;
}
function Alert({ severity = 'success', onClose, action, children, className, variant: _v, color: _c, icon: _i, sx: _sx, ...rest }: AlertProps) {
  const classes = ['MuiAlert-root', `MuiAlert-color${capitalize(severity)}`, className].filter(Boolean).join(' ');
  return (
    <div role="alert" data-severity={severity} className={classes} {...rest}>
      {children}
      {action}
      {onClose && (
        <button type="button" aria-label="Close" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
}

// ---------- Button / IconButton ----------
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: string;
  color?: string;
  size?: string;
  fullWidth?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  sx?: Sx;
}
function Button({ variant: _v, color: _c, size: _s, fullWidth: _f, startIcon, endIcon, sx: _sx, type = 'button', children, ...rest }: ButtonProps) {
  return (
    <button type={type} {...rest}>
      {startIcon}
      {children}
      {endIcon}
    </button>
  );
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  edge?: 'start' | 'end' | false;
  color?: string;
  size?: string;
  sx?: Sx;
}
function IconButton({ edge: _e, color: _c, size: _s, sx: _sx, type = 'button', children, ...rest }: IconButtonProps) {
  return (
    <button type={type} {...rest}>
      {children}
    </button>
  );
}

// ---------- Typography ----------
const variantTags: Record<string, ElementType> = {
  h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h5', h6: 'h6',
  subtitle1: 'h6', subtitle2: 'h6',
  body1: 'p', body2: 'p',
  caption: 'span', overline: 'span', button: 'span',
  inherit: 'span',
};
interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: string;
  component?: ElementType;
  align?: string;
  gutterBottom?: boolean;
  noWrap?: boolean;
  sx?: Sx;
}
function Typography({ variant = 'body1', component, align: _a, gutterBottom: _g, noWrap: _n, sx: _sx, children, ...rest }: TypographyProps) {
  const Tag: ElementType = component ?? variantTags[variant] ?? 'span';
  return <Tag {...rest}>{children}</Tag>;
}

// ---------- Layout: Box / Container / Stack / Divider / List ----------
interface BoxProps extends HTMLAttributes<HTMLDivElement> {
  component?: ElementType;
  sx?: Sx;
}
function Box({ component, sx: _sx, children, ...rest }: BoxProps) {
  const Tag: ElementType = component ?? 'div';
  return <Tag {...rest}>{children}</Tag>;
}

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  maxWidth?: string | false;
  disableGutters?: boolean;
  fixed?: boolean;
  sx?: Sx;
}
function Container({ maxWidth: _m, disableGutters: _d, fixed: _f, sx: _sx, children, ...rest }: ContainerProps) {
  return <div {...rest}>{children}</div>;
}

interface StackProps extends HTMLAttributes<HTMLDivElement> {
  direction?: CSSProperties['flexDirection'];
  spacing?: number | string;
  divider?: ReactNode;
  useFlexGap?: boolean;
  sx?: Sx;
}
function Stack({ direction = 'column', spacing = 0, divider: _d, useFlexGap: _u, sx: _sx, style, children, ...rest }: StackProps) {
  const gap = typeof spacing === 'number' ? spacing * 8 : spacing;
  return (
    <div {...rest} style={{ display: 'flex', flexDirection: direction, gap, ...style }}>
      {children}
    </div>
  );
}

interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: string;
  variant?: string;
  flexItem?: boolean;
  sx?: Sx;
}
function Divider({ orientation: _o, variant: _v, flexItem: _f, sx: _sx, ...rest }: DividerProps) {
  return <hr {...rest} />;
}

interface ListProps extends HTMLAttributes<HTMLUListElement> {
  dense?: boolean;
  disablePadding?: boolean;
  sx?: Sx;
}
function List({ dense: _d, disablePadding: _p, sx: _sx, children, ...rest }: ListProps) {
  return <ul {...rest}>{children}</ul>;
}

interface ListItemProps extends HTMLAttributes<HTMLLIElement> {
  secondaryAction?: ReactNode;
  dense?: boolean;
  sx?: Sx;
}
function ListItem({ secondaryAction, dense: _d, sx: _sx, children, ...rest }: ListItemProps) {
  if (!secondaryAction) return <li {...rest}>{children}</li>;
  return (
    <li {...rest}>
      <div>{children}</div>
      {secondaryAction}
    </li>
  );
}

interface ListItemTextProps extends HTMLAttributes<HTMLDivElement> {
  primary?: ReactNode;
  secondary?: ReactNode;
  sx?: Sx;
}
function ListItemText({ primary, secondary, sx: _sx, children, ...rest }: ListItemTextProps) {
  return (
    <div {...rest}>
      {primary ?? children}
      {secondary && <p>{secondary}</p>}
    </div>
  );
}

// ---------- Form: FormControlLabel / TextField / Checkbox / Switch ----------
interface FormControlLabelProps {
  control: ReactElement<{ disabled?: boolean }>;
  label: ReactNode;
  disabled?: boolean;
  labelPlacement?: string;
  sx?: Sx;
}
function FormControlLabel({ control, label, disabled, labelPlacement: _l, sx: _sx }: FormControlLabelProps) {
  const control2 = disabled !== undefined ? cloneElement(control, { disabled }) : control;
  return (
    <label>
      {control2}
      <span>{label}</span>
    </label>
  );
}

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: ReactNode;
  helperText?: ReactNode;
  variant?: string;
  size?: string;
  fullWidth?: boolean;
  error?: boolean;
  sx?: Sx;
}
function TextField({ id, label, helperText, variant: _v, size: _s, fullWidth: _f, error, required, sx: _sx, ...rest }: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = helperText ? `${inputId}-helper-text` : undefined;
  return (
    <div>
      {label !== undefined && (
        <label htmlFor={inputId}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={error || undefined}
        aria-describedby={helperId}
        required={required}
        {...rest}
      />
      {helperText && <p id={helperId}>{helperText}</p>}
    </div>
  );
}

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size' | 'color'> {
  onChange?: (event: ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  color?: string;
  size?: string;
  icon?: ReactNode;
  checkedIcon?: ReactNode;
  indeterminate?: boolean;
  sx?: Sx;
}
function Checkbox({ onChange, color: _c, size: _s, icon: _i, checkedIcon: _ci, indeterminate: _in, sx: _sx, ...rest }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      {...rest}
      onChange={(event) => onChange?.(event, event.target.checked)}
    />
  );
}

// MUI's Switch renders a checkbox input exposed with role="switch".
function Switch(props: CheckboxProps) {
  return <Checkbox role="switch" {...props} />;
}

// ---------- Chip ----------
interface ChipProps {
  label?: ReactNode;
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  onDelete?: (event: MouseEvent<HTMLElement>) => void;
  deleteIcon?: ReactElement<{ onClick?: (event: MouseEvent<HTMLElement>) => void }>;
  icon?: ReactNode;
  avatar?: ReactNode;
  disabled?: boolean;
  variant?: string;
  color?: string;
  size?: string;
  clickable?: boolean;
  sx?: Sx;
}
function Chip({ label, onClick, onDelete, deleteIcon, icon, avatar, disabled, variant: _v, color: _c, size: _s, clickable: _cl, sx: _sx }: ChipProps) {
  const handleDelete = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    onDelete?.(event);
  };
  let deleteNode: ReactNode = null;
  if (onDelete) {
    deleteNode = deleteIcon && isValidElement(deleteIcon)
      ? cloneElement(deleteIcon, { onClick: handleDelete })
      : <span onClick={handleDelete}>×</span>;
  }
  return (
    <div
      role={onClick ? 'button' : undefined}
      aria-disabled={disabled || undefined}
      onClick={onClick}
    >
      {avatar}
      {icon}
      <span>{label}</span>
      {deleteNode}
    </div>
  );
}

// ---------- Dialog family ----------
const DialogContext = createContext<{ titleId?: string }>({});

interface DialogProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean;
  onClose?: (event: object, reason: 'backdropClick' | 'escapeKeyDown') => void;
  maxWidth?: string | false;
  fullWidth?: boolean;
  sx?: Sx;
}
function Dialog({ open, onClose, maxWidth: _m, fullWidth: _f, sx: _sx, children }: DialogProps) {
  const titleId = useId();
  if (!open) return null;
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') onClose?.(event, 'escapeKeyDown');
  };
  return (
    <DialogContext.Provider value={{ titleId }}>
      <div role="presentation">
        <div aria-hidden="true" onClick={(event) => onClose?.(event, 'backdropClick')} />
        <div role="dialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={handleKeyDown}>
          {children}
        </div>
      </div>
    </DialogContext.Provider>
  );
}

function DialogTitle({ sx: _sx, children, ...rest }: HTMLAttributes<HTMLHeadingElement> & { sx?: Sx }) {
  const { titleId } = useContext(DialogContext);
  return (
    <h2 id={titleId} {...rest}>
      {children}
    </h2>
  );
}

function DialogContent({ sx: _sx, dividers: _d, children, ...rest }: HTMLAttributes<HTMLDivElement> & { sx?: Sx; dividers?: boolean }) {
  return <div {...rest}>{children}</div>;
}

function DialogContentText({ sx: _sx, children, ...rest }: HTMLAttributes<HTMLParagraphElement> & { sx?: Sx }) {
  return <p {...rest}>{children}</p>;
}

function DialogActions({ sx: _sx, disableSpacing: _d, children, ...rest }: HTMLAttributes<HTMLDivElement> & { sx?: Sx; disableSpacing?: boolean }) {
  return <div {...rest}>{children}</div>;
}

// ---------- Tabs / Tab ----------
interface TabsContextValue {
  value: unknown;
  onChange?: (event: MouseEvent<HTMLElement>, value: unknown) => void;
}
const TabsContext = createContext<TabsContextValue>({ value: undefined });

interface TabsProps {
  value?: unknown;
  onChange?: (event: MouseEvent<HTMLElement>, value: any) => void;
  variant?: string;
  orientation?: string;
  sx?: Sx;
  children?: ReactNode;
}
function Tabs({ value, onChange, variant: _v, orientation: _o, sx: _sx, children }: TabsProps) {
  return (
    <TabsContext.Provider value={{ value, onChange }}>
      <div role="tablist">
        {Children.map(children, (child, index) => {
          if (!isValidElement<TabProps>(child)) return child;
          const tabValue = child.props.value ?? index;
          return cloneElement(child, { muiTabValue: tabValue });
        })}
      </div>
    </TabsContext.Provider>
  );
}

interface TabProps {
  label?: ReactNode;
  value?: unknown;
  disabled?: boolean;
  icon?: ReactNode;
  iconPosition?: string;
  sx?: Sx;
  /** Injected by Tabs: the value this tab represents. */
  muiTabValue?: unknown;
}
function Tab({ label, value: _v, disabled, icon, iconPosition: _i, sx: _sx, muiTabValue }: TabProps) {
  const { value, onChange } = useContext(TabsContext);
  const selected = value === muiTabValue;
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      onClick={(event) => onChange?.(event, muiTabValue)}
    >
      {icon}
      {label}
    </button>
  );
}

// ---------- Rating ----------
interface RatingProps {
  name?: string;
  value?: number | null;
  defaultValue?: number | null;
  max?: number;
  readOnly?: boolean;
  disabled?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: number | null) => void;
  size?: string;
  precision?: number;
  icon?: ReactNode;
  emptyIcon?: ReactNode;
  sx?: Sx;
}
function Rating({ name, value, defaultValue = null, max = 5, readOnly, disabled, onChange, size: _s, precision: _p, icon: _i, emptyIcon: _e, sx: _sx }: RatingProps) {
  const generatedName = useId();
  const [internal, setInternal] = useState<number | null>(defaultValue);
  const current = value !== undefined ? value : internal;
  const groupName = name ?? generatedName;
  const items = Array.from({ length: max }, (_, i) => i + 1);
  return (
    <span role="radiogroup">
      {items.map((item) => (
        <label key={item}>
          <input
            type="radio"
            name={groupName}
            value={item}
            aria-label={`${item} Star${item !== 1 ? 's' : ''}`}
            checked={current === item}
            disabled={disabled || readOnly}
            onChange={(event) => {
              setInternal(item);
              onChange?.(event, item);
            }}
          />
        </label>
      ))}
    </span>
  );
}

// ---------- Progress ----------
interface LinearProgressProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'determinate' | 'indeterminate' | 'buffer' | 'query';
  value?: number;
  color?: string;
  sx?: Sx;
}
function LinearProgress({ variant = 'indeterminate', value, color: _c, sx: _sx, ...rest }: LinearProgressProps) {
  const determinate = variant === 'determinate';
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={determinate ? value : undefined}
      {...rest}
    >
      <div style={{ width: determinate ? `${value ?? 0}%` : '100%' }} />
    </div>
  );
}

// ---------- CssBaseline ----------
function CssBaseline(_props: { children?: ReactNode }) {
  return null;
}

export const muiMocks = {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  Container,
  CssBaseline,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  FormControlLabel,
  IconButton,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Rating,
  Stack,
  Switch,
  Tab,
  Tabs,
  TextField,
  Typography,
};

export default muiMocks;
