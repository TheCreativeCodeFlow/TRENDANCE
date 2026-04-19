import { useSimulationRunner } from '../hooks/useSimulationRunner';

const SimulationPanel = () => {
  const { loading, result, runSimulation } = useSimulationRunner();

  return (
    <section className="simulation-panel" aria-label="Workflow simulation">
      <h2>Simulation</h2>
      <button type="button" onClick={runSimulation} disabled={loading}>
        {loading ? 'Running...' : 'Run Simulation'}
      </button>

      {result && !result.valid.isValid ? (
        <div className="simulation-errors">
          <h3>Validation Errors</h3>
          <ul>
            {result.valid.errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {result && result.valid.isValid ? (
        <ol className="simulation-steps">
          {result.steps.map((entry) => (
            <li key={`${entry.nodeId}-${entry.step}`}>
              <span>Step {entry.step}:</span> Node {entry.nodeId} ({entry.type})
            </li>
          ))}
        </ol>
      ) : null}
    </section>
  );
};

export { SimulationPanel };
