import './ResponsiveTable.css';

export function ResponsiveTable({ columns, data, striped = true, hover = true, compact = false }) {
  if (!data || data.length === 0) {
    return (
      <div className="resp-table-empty">
        <p className="resp-empty-text">No data available</p>
      </div>
    );
  }

  return (
    <div className={`resp-table-wrapper ${compact ? 'resp-compact' : ''} ${striped ? 'resp-striped' : ''} ${hover ? 'resp-hover' : ''}`}>
      <table className="resp-table" role="grid">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} scope="col" style={{ width: col.width }}>
                <div className="resp-th-content">
                  <span className="resp-th-label">{col.header}</span>
                  {col.tooltip && (
                    <span className="resp-th-tooltip" title={col.tooltip}>?</span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIdx) => (
            <tr key={rowIdx} className={row.className}>
              {columns.map((col) => (
                <td key={col.key} data-label={col.header}>
                  {col.render ? col.render(row[col.key], row, rowIdx) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Test case specific columns
export function testCaseColumns() {
  return [
    {
      key: 'kind',
      header: 'Case Type',
      width: '120px',
      render: (val) => (
        <span className={`test-case-badge test-case-${val.toLowerCase()}`}>{val}</span>
      ),
    },
    {
      key: 'input',
      header: 'Input',
      width: '200px',
      render: (val) => (
        <code className="resp-code">{val}</code>
      ),
    },
    {
      key: 'expected',
      header: 'Expected',
      width: '150px',
      render: (val) => (
        <code className="resp-code resp-code-success">{val}</code>
      ),
    },
    {
      key: 'actual',
      header: 'Actual',
      width: '150px',
      render: (val, row) => (
        <code className={`resp-code ${row.status === 'PASS' ? 'resp-code-success' : 'resp-code-fail'}`}>
          {val}
        </code>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      width: '90px',
      render: (val) => (
        <span className={`test-status-badge test-status-${val.toLowerCase()}`}>{val}</span>
      ),
    },
  ];
}
