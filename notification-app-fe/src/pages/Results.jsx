function Results() {
  return (
    <div className="page">
      <h1>Student Results</h1>

      <table className="table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Marks</th>
            <th>Grade</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>DBMS</td>
            <td>89</td>
            <td>A</td>
          </tr>

          <tr>
            <td>Machine Learning</td>
            <td>91</td>
            <td>A+</td>
          </tr>

          <tr>
            <td>Java</td>
            <td>84</td>
            <td>A</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Results;