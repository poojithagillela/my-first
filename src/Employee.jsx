function Employee(props) {
  return (
    <div
      style={{
        border: "2px solid black",
        borderRadius: "10px",
        padding: "15px",
        margin: "15px",
        width: "300px",
        backgroundColor: "#f5f5f5",
        textAlign:"center",
      }}
    >
      <h2>Employee Details</h2>

      <p><b>Employee Name:</b> {props.name}</p>
      <p><b>Employee ID:</b> {props.id}</p>
      <p><b>Department:</b> {props.department}</p>
      <p><b>Designation:</b> {props.designation}</p>
      <p><b>Salary:</b> ₹{props.salary}</p>
    </div>
  );
}

export default Employee;