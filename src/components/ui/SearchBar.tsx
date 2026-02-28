'use client';

import { clsx } from 'clsx';
import { Search, X } from 'lucide-react';
import { InputHTMLAttributes, forwardRef, useState } from 'react';

interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  onSearch?: (query: string) => void;
  onChange?: (query: string) => void;
  compact?: boolean;
}

const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ onSearch, onChange, compact = false, className, placeholder = 'Search cards...', ...props }, ref) => {
    const [value, setValue] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setValue(e.target.value);
      onChange?.(e.target.value);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        onSearch?.(value);
      }
    };

    const handleClear = () => {
      setValue('');
      onChange?.('');
      onSearch?.('');
    };

    return (
      <div className={clsx('relative', className)}>
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-dim"
          size={compact ? 14 : 18}
        />
        <input
          ref={ref}
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={clsx(
            'w-full bg-card-surface border border-border rounded-lg text-foreground placeholder:text-foreground-dim',
            'focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25',
            'transition-all duration-200',
            compact ? 'pl-8 pr-8 py-1.5 text-xs' : 'pl-10 pr-10 py-2.5 text-sm'
          )}
          {...props}
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground-dim hover:text-foreground transition-colors"
          >
            <X size={compact ? 14 : 16} />
          </button>
        )}
      </div>
    );
  }
);

SearchBar.displayName = 'SearchBar';

export default SearchBar;
