import Card from "../components/Card";

function Home() {
  return (
    <div className="container">

      <Card
        title="Events"
        description="View all upcoming campus events."
      />

      <Card
        title="Results"
        description="Check semester examination results."
      />

      <Card
        title="Placements"
        description="Latest placement drives and companies."
      />

    </div>
  );
}

export default Home;