function PointsTable() {
  return (
    <div style={{padding:"20px"}}>
      <h3>Points Table</h3>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Team</th>
            <th>Matches</th>
            <th>Wins</th>
            <th>Points</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Team A</td>
            <td>2</td>
            <td>1</td>
            <td>2</td>
          </tr>
        </tbody>
      </table>

    </div>
  );
}

export default PointsTable;