export const crewList = [
  { id: "CR001", name: "Rajesh Kumar Singh", depot: "Central Delhi", role: "Driver", hours: "6h", restStatus: "Ready" },
  { id: "CR002", name: "Amit Sharma", depot: "Central Delhi", role: "Conductor", hours: "8h", restStatus: "On Rest" },
  { id: "CR003", name: "Suresh Yadav", depot: "North Delhi", role: "Driver", hours: "12h", restStatus: "Exhausted" },
  { id: "CR004", name: "Vinod Gupta", depot: "South Delhi", role: "Conductor", hours: "4h", restStatus: "Ready" },
  { id: "CR005", name: "Manoj Tiwari", depot: "East Delhi", role: "Driver", hours: "7h", restStatus: "Ready" },
  { id: "CR006", name: "Deepak Verma", depot: "West Delhi", role: "Conductor", hours: "5h", restStatus: "Ready" },
  { id: "CR007", name: "Ravi Prakash", depot: "Central Delhi", role: "Driver", hours: "9h", restStatus: "On Rest" },
  { id: "CR008", name: "Sanjay Kumar", depot: "North Delhi", role: "Conductor", hours: "3h", restStatus: "Ready" }
];

export const routes = [
  { id: 42, name: "Route 42", desc: "Red Fort → AIIMS", stops: 25, distance: "18 km", duration: "65 min", status: "Active", zone: "Central Delhi" },
  { id: 204, name: "Route 204", desc: "Kashmere Gate → Nehru Place", stops: 32, distance: "22 km", duration: "75 min", status: "Active", zone: "Central Delhi" },
  { id: 615, name: "Route 615", desc: "Dwarka Sector 21 → New Delhi Railway Station", stops: 28, distance: "26 km", duration: "80 min", status: "Draft", zone: "Central Delhi" }
];

export const crewDutyChart = [
  { day: "Mon", hours: 8.5 },
  { day: "Tue", hours: 9.2 },
  { day: "Wed", hours: 8.8 },
  { day: "Thu", hours: 9.5 },
  { day: "Fri", hours: 8.3 },
  { day: "Sat", hours: 7.8 },
  { day: "Sun", hours: 6.5 }
];

export const reportMetrics = [
  { date: "2025-01-15", metric: "Crew Utilization", value: "89.5%", change: "+2.1%", status: "Good" },
  { date: "2025-01-15", metric: "Bus Efficiency", value: "92.3%", change: "+1.8%", status: "Excellent" },
  { date: "2025-01-15", metric: "Route Coverage", value: "87.2%", change: "-0.5%", status: "Average" },
  { date: "2025-01-15", metric: "On-Time Performance", value: "85.8%", change: "+3.2%", status: "Good" },
  { date: "2025-01-15", metric: "Maintenance Schedule", value: "94.1%", change: "+0.9%", status: "Excellent" }
];
