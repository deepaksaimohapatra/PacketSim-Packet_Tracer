import React from 'react';
import { NetworkCanvas } from './components/canvas/NetworkCanvas';
import { Device, DEVICE_TYPES, PC, Router, Switch } from './simulation/device';
import { Link } from './simulation/link';
import { useTopologyStore } from './store/useTopologyStore';
import { Toolbar } from './components/toolbar/Toolbar';
import { SimulationControls } from './components/panels/SimulationControls';
import { Network, Sun, Moon } from 'lucide-react';
import { PropertyPanel } from './components/panels/PropertyPanel';

import { useSimulationStore } from './store/useSimulationStore';

function App() {
  const [darkMode, setDarkMode] = React.useState(false);
  const addDevice = useTopologyStore(state => state.addDevice);
  const addLink = useTopologyStore(state => state.addLink);
  const { init: initSim } = useSimulationStore();

  React.useEffect(() => {
    initSim();

    // Seed initial topology if empty
    if (useTopologyStore.getState().devices.length === 0) {
      const pc1 = new PC(100, 200, 'PC-1', '192.168.1.10');
      const switch1 = new Switch(400, 200, 'Switch-1');
      const router1 = new Router(700, 100, 'Router-1');
      const pc2 = new PC(700, 400, 'PC-2', '192.168.2.10');

      addDevice(pc1);
      addDevice(switch1);
      addDevice(router1);
      addDevice(pc2);

      addLink(new Link(pc1.id, 'eth0', switch1.id, 'port1'));
      addLink(new Link(switch1.id, 'port2', router1.id, 'eth0'));
      // addLink(new Link(switch1.id, 'port3', pc2.id, 'eth0')); 
    }
  }, []);

  return (
    <div className={`w-screen h-screen flex flex-col font-sans selection:bg-primary selection:text-white ${darkMode ? 'dark text-slate-200' : 'text-slate-700'}`}>
      <div className="flex-1 flex flex-col bg-canvas transition-colors duration-300">
        <header className="h-14 bg-panel/80 backdrop-blur-md border-b border-border flex items-center px-6 shadow-md z-30 transition-colors duration-300 sticky top-0">
          <Network className="w-6 h-6 text-primary mr-2" />
          <h1
            className="font-bold text-2xl tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent cursor-pointer select-none hover:opacity-80 transition-opacity duration-300"
            onClick={() => window.location.reload()}
            title="Reload Application"
          >
            Packet<span className="font-extrabold text-primary">Sim</span>
          </h1>
          <div className="ml-auto flex items-center space-x-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className="h-6 w-px bg-border mx-2" />
            <SimulationControls />
          </div>
        </header>
        <main className="flex-1 flex overflow-hidden">
          <Toolbar />

          <NetworkCanvas />

          <aside className="w-80 bg-panel/80 backdrop-blur-md border-l border-border p-4 hidden lg:flex flex-col z-20 overflow-hidden transition-colors duration-300">
            <PropertyPanel />
            {/* Packet Log could go here or in a bottom panel */}
          </aside>
        </main>
      </div>
    </div>
  );
}

export default App;
