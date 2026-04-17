import { memo, useRef, useState, useEffect, useCallback } from 'react';
import { LoadingSpinner } from '@shared/ui';

const SortIcon = ({ direction }) => (
  <span aria-hidden="true" style={{ marginLeft: 4, fontSize: 11, color: '#1976d2' }}>
    {direction === 'asc' ? '▲' : '▼'}
  </span>
);

const TableRow = memo(({ item, columns, onRowClick, style, minWidth }) => (
  <div
    style={{
      ...style,
      display: 'flex',
      alignItems: 'center',
      borderBottom: '1px solid #e0e0e0',
      cursor: onRowClick ? 'pointer' : 'default',
      boxSizing: 'border-box',
      background: '#fff',
      minWidth,
      width: minWidth,
    }}
    onClick={() => onRowClick && onRowClick(item)}
  >
    {columns.map((col) => (
      <div
        key={col.key}
        style={{
          width: col.width,
          minWidth: col.width,
          flexShrink: 0,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          padding: '0 12px',
          fontSize: 14,
          boxSizing: 'border-box',
        }}
      >
        {col.render ? col.render(item) : (item[col.key] ?? '—')}
      </div>
    ))}
  </div>
));
TableRow.displayName = 'TableRow';

const VirtualizedTable = ({
  data = [],
  columns = [],
  rowHeight = 60,
  onRowClick,
  loading = false,
  height = 600,
  overscanCount = 5,
  emptyMessage = 'Нет данных',
  sortConfig = { field: null, direction: 'asc' },
  onSort,
}) => {
  const bodyRef = useRef(null);
  const headerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);

  // Total table width from column definitions
  const minWidth = columns.reduce((sum, col) => sum + (col.width || 150), 0);

  const handleBodyScroll = useCallback((e) => {
    setScrollTop(e.currentTarget.scrollTop);
    // Sync horizontal scroll to header
    if (headerRef.current) {
      headerRef.current.scrollLeft = e.currentTarget.scrollLeft;
    }
  }, []);

  // Reset scroll when data changes
  useEffect(() => {
    setScrollTop(0);
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
      bodyRef.current.scrollLeft = 0;
    }
    if (headerRef.current) headerRef.current.scrollLeft = 0;
  }, [data]);

  if (loading) return <LoadingSpinner />;

  if (!data.length) {
    return (
      <div style={{ textAlign: 'center', padding: 24, color: '#666' }}>
        {emptyMessage}
      </div>
    );
  }

  const rh = typeof rowHeight === 'function' ? null : rowHeight;
  const totalHeight = rh ? data.length * rh : data.reduce((acc, _, i) => acc + rowHeight(i), 0);

  const startIndex = rh ? Math.max(0, Math.floor(scrollTop / rh) - overscanCount) : 0;
  const visibleCount = rh ? Math.ceil(height / rh) + overscanCount * 2 : data.length;
  const endIndex = Math.min(data.length - 1, startIndex + visibleCount);
  const offsetTop = rh ? startIndex * rh : 0;

  const visibleRows = [];
  for (let i = startIndex; i <= endIndex; i++) {
    const rHeight = rh ?? rowHeight(i);
    visibleRows.push(
      <TableRow
        key={data[i]?.id ?? i}
        item={data[i]}
        columns={columns}
        onRowClick={onRowClick}
        style={{ height: rHeight, minHeight: rHeight }}
        minWidth={minWidth}
      />
    );
  }

  return (
    // Outer wrapper: clips overflow, provides horizontal scroll for the whole table
    <div style={{ width: '100%', overflowX: 'auto', border: '1px solid #e0e0e0', borderRadius: 4 }}>

      {/* ── Sticky header (scrolls horizontally in sync with body) ── */}
      <div
        ref={headerRef}
        style={{
          overflowX: 'hidden', // hidden — scrolled programmatically from body
          overflowY: 'hidden',
          position: 'sticky',
          top: 0,
          zIndex: 2,
          background: '#fafafa',
          borderBottom: '2px solid #e0e0e0',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            height: 48,
            minWidth,
            width: minWidth,
            boxSizing: 'border-box',
          }}
        >
          {columns.map((col) => {
            const isSortable = col.sortable !== false && !!onSort;
            const isActive = sortConfig.field === col.key;
            return (
              <div
                key={col.key}
                role={isSortable ? 'button' : undefined}
                tabIndex={isSortable ? 0 : undefined}
                aria-sort={
                  isSortable && isActive
                    ? sortConfig.direction === 'asc' ? 'ascending' : 'descending'
                    : undefined
                }
                onClick={isSortable ? () => onSort(col.key) : undefined}
                onKeyDown={isSortable ? (e) => (e.key === 'Enter' || e.key === ' ') && onSort(col.key) : undefined}
                style={{
                  width: col.width,
                  minWidth: col.width,
                  flexShrink: 0,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  padding: '0 12px',
                  cursor: isSortable ? 'pointer' : 'default',
                  userSelect: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  color: isActive ? '#1976d2' : 'inherit',
                  outline: 'none',
                  fontSize: 14,
                  fontWeight: 600,
                  boxSizing: 'border-box',
                }}
              >
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{col.label}</span>
                {isSortable && isActive && <SortIcon direction={sortConfig.direction} />}
                {isSortable && !isActive && (
                  <span aria-hidden="true" style={{ marginLeft: 4, fontSize: 11, color: '#bdbdbd' }}>⇅</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Scrollable body (vertical + horizontal) ── */}
      <div
        ref={bodyRef}
        onScroll={handleBodyScroll}
        style={{
          height,
          overflowY: 'auto',
          overflowX: 'auto',
        }}
      >
        {/* Spacer for virtual scroll height */}
        <div style={{ height: totalHeight, position: 'relative', minWidth }}>
          <div style={{ position: 'absolute', top: offsetTop, left: 0 }}>
            {visibleRows}
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(VirtualizedTable);
