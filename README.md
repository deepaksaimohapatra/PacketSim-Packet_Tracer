# PacketSim - Network Topology Simulator

PacketSim is a modern, high-fidelity network topology builder and simulator developed with React and Vite. It provides an interactive canvas to design, configure, and simulate basic network communication, similar to Cisco Packet Tracer but with a focus on web aesthetics and user experience.

![PacketSim Logo](public/vite.svg)

## 🚀 Key Features

### 1. Interactive Topology Builder
- **Categorized Palette**: Devices are organized into logical groups: End Devices, Switches, Routers, and Connections.
- **Drag & Drop Placement**: Easily add and arrange components on an infinite grid-based canvas.
- **Dynamic Snap-to-Grid**: Ensures clean and professional-looking network diagrams.

### 2. Diverse Device Support
- **End Devices**: PC, Laptop, Server, Tablet, and Smartphone, each with unique, identifiable icons.
- **Networking Units**: Layer 2 Switches, Hubs, and Routers for complex routing simulations.
- **Cloud Infrastructure**: Represent external network segments.

### 3. Core Simulation Engine
- **Visual Packet Tracing**: Watch packets (ARP/ICMP) travel across links in real-time with smooth animations.
- **Protocol Support**: Real-time simulation of ARP requests/replies and ICMP Ping sequences.
- **Packet Log**: A dedicated panel to track every network event, status code, and delivery result.

### 4. Advanced Configuration
- **Network Interface Cards (NIC)**: Every device is assigned a unique, persistent MAC address.
- **IPv4 Management**: Configure IP addresses, Subnet Masks, and Default Gateways.
- **Hardware Status**: Visual indicators for active/inactive links and device statuses.


## 🛠️ Use Cases

- **Networking Education**: Learn the fundamentals of IP addressing, ARP, and packet switching through visual demonstration.
- **Topology Prototyping**: Quickly draft and visualize network architectures before implementation.
- **Technical Presentations**: Create clean, professional network diagrams for documentation or meetings.

---

## ⚡ Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

---

## 🏗️ Tech Stack
- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS 4.0
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Icons**: Lucide React + Custom Cisco SVG Set

---

## 📄 License
This project is for educational and simulation purposes.
