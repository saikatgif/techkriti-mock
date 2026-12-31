import { NextResponse } from "next/server";

export interface Workshop {
  id: string;
  title: string;
  category: "AI/ML" | "Robotics" | "Web3" | "Aerospace" | "Cybersecurity";
  date: string;
  fee: number;
  seatsLeft: number;
  description: string;
}

const WORKSHOPS: Workshop[] = [
  {
    id: "WS-01",
    title: "Autonomous Robotics & ROS 2 Navigation",
    category: "Robotics",
    date: "Mar 26, 2026",
    fee: 999,
    seatsLeft: 8,
    description:
      "Build and simulate an autonomous mobile robot using ROS 2, LiDAR SLAM, and Nav2 path planning in a live Gazebo arena.",
  },
  {
    id: "WS-02",
    title: "Applied LLMs & Agentic Workflows",
    category: "AI/ML",
    date: "Mar 26, 2026",
    fee: 799,
    seatsLeft: 14,
    description:
      "Design tool-calling AI agents with structured outputs, retrieval-augmented generation, and automated evaluation pipelines.",
  },
  {
    id: "WS-03",
    title: "Zero-Knowledge Proofs & Smart Contract Auditing",
    category: "Web3",
    date: "Mar 27, 2026",
    fee: 899,
    seatsLeft: 21,
    description:
      "Write Circom circuits, verify ZK-SNARK proofs on-chain, and audit Solidity contracts for reentrancy and access-control flaws.",
  },
  {
    id: "WS-04",
    title: "Real-Time Computer Vision on Edge Devices",
    category: "AI/ML",
    date: "Mar 27, 2026",
    fee: 849,
    seatsLeft: 5,
    description:
      "Quantize and deploy object detection and pose-estimation models for low-latency inference on embedded edge accelerators.",
  },
  {
    id: "WS-05",
    title: "UAV Avionics & PX4 Flight Control",
    category: "Aerospace",
    date: "Mar 28, 2026",
    fee: 1299,
    seatsLeft: 11,
    description:
      "Configure flight controllers, tune PID stabilization loops, and run MAVLink telemetry missions with autonomous waypoint routing.",
  },
  {
    id: "WS-06",
    title: "Offensive Security & Binary Exploitation Lab",
    category: "Cybersecurity",
    date: "Mar 29, 2026",
    fee: 749,
    seatsLeft: 17,
    description:
      "Hands-on walkthrough of stack overflows, reverse engineering with Ghidra, and modern exploit mitigation techniques in a sandboxed CTF.",
  },
];

export async function GET() {
  return NextResponse.json(WORKSHOPS);
}
