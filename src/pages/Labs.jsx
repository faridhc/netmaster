import { Terminal, Command, Code } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Labs = () => {
  useScrollReveal();
  const labScenarios = [
    {
      id: 1,
      title: "Basic Router Configuration",
      difficulty: "Beginner",
      objective: "Configure hostname, secret passwords, and interface IP addresses.",
      steps: [
        "Enter global configuration mode.",
        "Set the hostname to 'R1'.",
        "Configure the GigabitEthernet0/0 interface.",
        "Enable the interface and verify connectivity."
      ],
      commands: [
        "Router> enable",
        "Router# configure terminal",
        "Router(config)# hostname R1",
        "R1(config)# enable secret cisco123",
        "R1(config)# interface g0/0",
        "R1(config-if)# ip address 192.168.1.1 255.255.255.0",
        "R1(config-if)# no shutdown",
        "R1(config-if)# end",
        "R1# show ip interface brief"
      ]
    },
    {
      id: 2,
      title: "VLAN & Trunking Setup",
      difficulty: "Intermediate",
      objective: "Create VLANs and configure 802.1Q trunking between switches.",
      steps: [
        "Create VLAN 10 (Sales) and VLAN 20 (Marketing).",
        "Assign ports to VLANs.",
        "Configure the interconnecting port as a trunk."
      ],
      commands: [
        "Switch# vlan database",
        "Switch(vlan)# vlan 10 name Sales",
        "Switch(vlan)# vlan 20 name Marketing",
        "Switch(config)# interface f0/1",
        "Switch(config-if)# switchport mode access",
        "Switch(config-if)# switchport access vlan 10",
        "Switch(config)# interface g0/1",
        "Switch(config-if)# switchport mode trunk",
        "Switch(config-if)# switchport trunk allowed vlan 10,20"
      ]
    }
  ];

  return (
    <div className="labs-page">
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Practice Labs</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Hands-on configuration scenarios to sharpen your CLI skills.
        </p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        {labScenarios.map(lab => (
          <section key={lab.id} className="card" style={{ padding: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Terminal color="var(--primary)" />
                <h2 style={{ fontSize: '1.75rem' }}>{lab.title}</h2>
              </div>
              <span className="badge" style={{ backgroundColor: lab.difficulty === 'Beginner' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)', color: lab.difficulty === 'Beginner' ? 'var(--success)' : 'var(--warning)' }}>
                {lab.difficulty}
              </span>
            </div>

            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.05rem' }}>
              <strong>Objective:</strong> {lab.objective}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Configuration Steps</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {lab.steps.map((step, i) => (
                    <li key={i} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.95rem' }}>
                      <span style={{ color: 'var(--primary)', fontWeight: '700' }}>{i + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Code size={18} /> Cisco IOS Commands
                </h3>
                <div className="code-block" style={{ margin: 0 }}>
                  {lab.commands.map((cmd, i) => (
                    <div key={i} className="cli-line">
                      <span className="cli-prompt">{cmd.split(' ')[0]}</span>
                      <span className="cli-command">{cmd.split(' ').slice(1).join(' ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 1100px) {
          .labs-page .card > div { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  );
};

export default Labs;
