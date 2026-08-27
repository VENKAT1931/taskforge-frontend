import "./DashboardCards.css";

function DashboardCards({ stats }) {

  const cards = [
    {
      title: "Total Tasks",
      value: stats.totalTasks,
      icon: "📋",
      color: "#2563eb",
    },
    {
      title: "Pending",
      value: stats.pendingTasks,
      icon: "⏳",
      color: "#f59e0b",
    },
    {
      title: "Completed",
      value: stats.completedTasks,
      icon: "✅",
      color: "#22c55e",
    },
    {
      title: "Users",
      value: stats.totalUsers,
      icon: "👥",
      color: "#8b5cf6",
    },
  ];

  return (
    <div className="cards-container">
      {cards.map((card, index) => (
        <div
          key={index}
          className="dashboard-card"
          style={{
            borderLeft: `6px solid ${card.color}`,
          }}
        >
          <div className="card-icon">
            {card.icon}
          </div>

          <h3>{card.title}</h3>

          <h1
            style={{
              color: card.color,
            }}
          >
            {card.value}
          </h1>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;