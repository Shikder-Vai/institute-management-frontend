import React from 'react';

// Badge Component
export const Badge = ({ className = '', variant = 'default', children, ...props }) => {
  const variants = {
    default: 'bg-primary text-primary-foreground hover:bg-primary/80',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/80',
    outline: 'text-foreground border border-input bg-background hover:bg-accent hover:text-accent-foreground'
  };

  return (
    <div
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Textarea Component
export const Textarea = ({ className = '', ...props }) => {
  return (
    <textarea
      className={`flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
};

// Select Components (simplified)
export const Select = ({ children, value, onValueChange, ...props }) => {
  return (
    <div className="relative" {...props}>
      {children}
    </div>
  );
};

export const SelectTrigger = ({ className = '', children, ...props }) => {
  return (
    <button
      className={`flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const SelectValue = ({ placeholder, ...props }) => {
  return <span className="text-muted-foreground" {...props}>{placeholder}</span>;
};

export const SelectContent = ({ children, ...props }) => {
  return (
    <div
      className="relative z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md"
      {...props}
    >
      {children}
    </div>
  );
};

export const SelectItem = ({ children, value, ...props }) => {
  return (
    <div
      className="relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground"
      {...props}
    >
      {children}
    </div>
  );
};

// Dialog Components (simplified)
export const Dialog = ({ children, open, onOpenChange, ...props }) => {
  if (!open) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
      <div className="relative z-50 grid w-full max-w-lg gap-4 border bg-background p-6 shadow-lg sm:rounded-lg">
        {children}
      </div>
    </div>
  );
};

export const DialogTrigger = ({ children, asChild, ...props }) => {
  return <div {...props}>{children}</div>;
};

export const DialogContent = ({ children, className = '', ...props }) => {
  return <div className={className} {...props}>{children}</div>;
};

export const DialogHeader = ({ children, ...props }) => {
  return <div className="flex flex-col space-y-1.5 text-center sm:text-left" {...props}>{children}</div>;
};

export const DialogTitle = ({ children, ...props }) => {
  return <h2 className="text-lg font-semibold leading-none tracking-tight" {...props}>{children}</h2>;
};

export const DialogDescription = ({ children, ...props }) => {
  return <p className="text-sm text-muted-foreground" {...props}>{children}</p>;
};

export const DialogFooter = ({ children, ...props }) => {
  return <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2" {...props}>{children}</div>;
};

// Table Components
export const Table = ({ className = '', children, ...props }) => {
  return (
    <div className="relative w-full overflow-auto">
      <table className={`w-full caption-bottom text-sm ${className}`} {...props}>
        {children}
      </table>
    </div>
  );
};

export const TableHeader = ({ className = '', children, ...props }) => {
  return <thead className={`[&_tr]:border-b ${className}`} {...props}>{children}</thead>;
};

export const TableBody = ({ className = '', children, ...props }) => {
  return <tbody className={`[&_tr:last-child]:border-0 ${className}`} {...props}>{children}</tbody>;
};

export const TableRow = ({ className = '', children, ...props }) => {
  return (
    <tr
      className={`border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted ${className}`}
      {...props}
    >
      {children}
    </tr>
  );
};

export const TableHead = ({ className = '', children, ...props }) => {
  return (
    <th
      className={`h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 ${className}`}
      {...props}
    >
      {children}
    </th>
  );
};

export const TableCell = ({ className = '', children, ...props }) => {
  return (
    <td className={`p-4 align-middle [&:has([role=checkbox])]:pr-0 ${className}`} {...props}>
      {children}
    </td>
  );
};

// Tabs Components
export const Tabs = ({ children, defaultValue, className = '', ...props }) => {
  const [activeTab, setActiveTab] = React.useState(defaultValue);
  
  return (
    <div className={className} {...props}>
      {React.Children.map(children, child => 
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </div>
  );
};

export const TabsList = ({ children, activeTab, setActiveTab, ...props }) => {
  return (
    <div
      className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground"
      {...props}
    >
      {React.Children.map(children, child => 
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </div>
  );
};

export const TabsTrigger = ({ children, value, activeTab, setActiveTab, ...props }) => {
  return (
    <button
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${
        activeTab === value ? 'bg-background text-foreground shadow-sm' : 'hover:bg-background/50'
      }`}
      onClick={() => setActiveTab(value)}
      {...props}
    >
      {children}
    </button>
  );
};

export const TabsContent = ({ children, value, activeTab, ...props }) => {
  if (activeTab !== value) return null;
  
  return (
    <div
      className="mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      {...props}
    >
      {children}
    </div>
  );
};

// Checkbox Component
export const Checkbox = ({ className = '', checked, onCheckedChange, ...props }) => {
  return (
    <input
      type="checkbox"
      className={`h-4 w-4 rounded border border-primary text-primary focus:ring-2 focus:ring-primary ${className}`}
      checked={checked}
      onChange={(e) => onCheckedChange && onCheckedChange(e.target.checked)}
      {...props}
    />
  );
};

// Calendar Component (simplified)
export const Calendar = ({ mode = 'single', selected, onSelect, className = '', ...props }) => {
  const handleDateClick = (date) => {
    if (onSelect) {
      onSelect(date);
    }
  };

  return (
    <div className={`p-3 ${className}`} {...props}>
      <div className="text-center mb-4">
        <h3 className="font-semibold">Calendar</h3>
        <p className="text-sm text-muted-foreground">Select a date</p>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
          <div key={day} className="p-2 font-medium text-muted-foreground">{day}</div>
        ))}
        {Array.from({ length: 35 }, (_, i) => {
          const date = new Date();
          date.setDate(date.getDate() - date.getDay() + i);
          const isSelected = selected && date.toDateString() === selected.toDateString();
          
          return (
            <button
              key={i}
              className={`p-2 hover:bg-accent hover:text-accent-foreground rounded-md ${
                isSelected ? 'bg-primary text-primary-foreground' : ''
              }`}
              onClick={() => handleDateClick(date)}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Popover Components
export const Popover = ({ children, ...props }) => {
  const [open, setOpen] = React.useState(false);
  
  return (
    <div className="relative" {...props}>
      {React.Children.map(children, child => 
        React.cloneElement(child, { open, setOpen })
      )}
    </div>
  );
};

export const PopoverTrigger = ({ children, asChild, open, setOpen, ...props }) => {
  return (
    <div onClick={() => setOpen(!open)} {...props}>
      {children}
    </div>
  );
};

export const PopoverContent = ({ children, open, setOpen, className = '', ...props }) => {
  if (!open) return null;
  
  return (
    <div
      className={`absolute z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

