interface EarningRow {
  date: string;
  itemSalesCount: number;
  earning: string;
}

interface EarningTableProps {
  data: EarningRow[];
}

const EarningTable: React.FC<EarningTableProps> = ({ data }) => {
  return (
    <div className="card common-card border shadow-none border-gray-five">
      <div className="card-body">
        <div className="table-responsive">
          <table className="table text-body mt--24">
            <thead>
              <tr>
                <th>Date</th>
                <th>Item Sales Count</th>
                <th>Earning</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, index) => (
                <tr key={index}>
                  <td>{row.date}</td>
                  <td>{row.itemSalesCount}</td>
                  <td>{row.earning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EarningTable;