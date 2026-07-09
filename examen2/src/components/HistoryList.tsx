interface HistoryEntry {
  expression: string;
  result: number;
}

interface HistoryListProps {
  history: HistoryEntry[];
}

const HistoryList = ({ history }: HistoryListProps) => {
  const historyArray = [...history].reverse();

  if (historyArray.length === 0) {
    return <p style={{ fontSize: '1em', textAlign: 'center' }}>Sin operaciones aún</p>;
  }

  return (
    <div style={{ marginTop: '20px', textAlign: 'center' }}>
      <h2>Historial de Operaciones</h2>
      <ul>
        {historyArray.map((entry, index) => (
          <li key={`${entry.expression}-${entry.result}-${index}`}>
            {entry.expression} = {entry.result}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HistoryList;