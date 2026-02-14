import React, { useRef, useEffect, useState } from "react";
import { Button } from '@/components/ui/button';
import { AgCharts } from 'ag-charts-react';
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const ACTIONS = [[-1, 0], [0, 1], [1, 0], [0, -1]]; // up, right, down, left

/* -------- Maze Environment -------- */
class Maze {
  constructor(grid, w, h) {
    this.grid = grid;
    this.w = w;
    this.h = h;
    this.start = this.findCell(2);
    this.goal = this.findCell(3);
  }
  findCell(v) {
    for (let r = 0; r < this.h; r++) for (let c = 0; c < this.w; c++) {
      if (this.grid[r * this.w + c] === v) return { r, c };
    }
    return null;
  }
  coordToState(r, c) { return r * this.w + c; }
  stateToCoord(s) { return { r: Math.floor(s / this.w), c: s % this.w }; }
  isWall(r, c) { return r < 0 || c < 0 || r >= this.h || c >= this.w || this.grid[r * this.w + c] === 1; }
  reset() { const { r, c } = this.start; return this.coordToState(r, c); }
  step(state, action) {
    const { r, c } = this.stateToCoord(state);
    const [dr, dc] = ACTIONS[action];
    const nr = r + dr, nc = c + dc;

    if (this.isWall(nr, nc)) return { nextState: state, reward: -5, done: false }; // heavy penalty for walls

    const ns = this.coordToState(nr, nc);
    const cell = this.grid[nr * this.w + nc];

    if (cell === 3) return { nextState: ns, reward: 100, done: true }; // big reward for success

    return { nextState: ns, reward: -1, done: false }; // step penalty
  }
}

/* -------- Q-learning Agent -------- */
class QAgent {
  constructor(S, A, { alpha = 0.1, gamma = 0.99, epsilon = 1, epsMin = 0.05, epsDecay = 0.995 } = {}) {
    this.S = S; this.A = A; this.alpha = alpha; this.gamma = gamma;
    this.epsilon = epsilon; this.epsMin = epsMin; this.epsDecay = epsDecay;
    this.Q = Array.from({ length: S }, () => Array(A).fill(0));
  }
  resetQ() { this.Q = Array.from({ length: this.S }, () => Array(this.A).fill(0)); this.epsilon = 1; }
  choose(s) {
    if (Math.random() < this.epsilon) return Math.floor(Math.random() * this.A);
    const row = this.Q[s]; let max = row[0], idx = 0;
    for (let a = 1; a < this.A; a++)if (row[a] > max) { max = row[a]; idx = a; }
    return idx;
  }
  update(s, a, r, s2) {
    const maxNext = Math.max(...this.Q[s2]);
    this.Q[s][a] += this.alpha * (r + this.gamma * maxNext - this.Q[s][a]);
  }
  decay() { this.epsilon = Math.max(this.epsMin, this.epsilon * this.epsDecay); }
}

/* -------- React Component -------- */
export default function App() {
  const canvasRef = useRef(null);
  const [episodes, setEpisodes] = useState([]);
  const [running, setRunning] = useState(false);
  const [episodeLimit, setEpisodeLimit] = useState(10); // default
  const [chartOptions, setChartOptions] = useState({
    fontSize: 5,
    minHeight: 200,
    minWidth: 200,
    width: "80vw",
    height: "80vw",
    data: [],
    axes: [{ type: 'number', position: 'bottom', title: { text: 'Trials' } }, { type: 'number', position: 'left', title: { text: 'Steps Taken' } }],
    series: [{
      type: 'line', xKey: 'ep', yKey: 'steps', marker: {
        itemStyler: (params) => {
          return { fill: params.datum.steps >= 200 ? '#f00' : '#0f0' };
        }
      }
    }],
  });
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToEnd = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        left: scrollContainerRef.current.scrollWidth,
        behavior: 'smooth',
      });
    }
  };

  const scrollToStart = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        left: 0,
        behavior: 'smooth',
      });
    }
  };

  const [agent, setAgent] = useState(() => new QAgent(
    64, 4,
    { alpha: 0.5, gamma: 0.95, epsilon: 1, epsMin: 0.05, epsDecay: 0.95 }
  ));
  const grid = [
    2, 0, 0, 0, 0, 0, 1, 0,
    1, 1, 0, 1, 1, 0, 1, 0,
    0, 0, 0, 0, 1, 0, 0, 0,
    0, 1, 1, 0, 1, 1, 1, 0,
    0, 0, 0, 0, 0, 0, 0, 0,
    0, 1, 1, 1, 1, 1, 0, 1,
    0, 0, 0, 0, 0, 0, 0, 0,
    1, 1, 1, 1, 1, 1, 0, 3
  ];
  const env = new Maze(grid, 8, 8);

  const drawMaze = (agentState = null, episodeDone = false) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const cw = canvas.width / env.w, ch = canvas.height / env.h;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let r = 0; r < env.h; r++) {
      for (let c = 0; c < env.w; c++) {
        const cell = env.grid[r * env.w + c];
        ctx.fillStyle = cell === 1 ? "#333" : cell === 2 ? "#6cf" : cell === 3 ? "#6c6" : "#fff";
        ctx.fillRect(c * cw, r * ch, cw - 1, ch - 1);
      }
    }
    if (agentState !== null) {
      const { r, c } = env.stateToCoord(agentState);
      ctx.fillStyle = episodeDone ? "#f00" : "#ffa500";
      ctx.beginPath();
      ctx.arc(c * cw + cw / 2, r * ch + ch / 2, cw / 3, 0, 2 * Math.PI);
      ctx.fill();
    }
  };

  useEffect(() => { drawMaze(); }, []);

  async function runEpisodes(n) {
    if (running) return;
    setRunning(true);
    let log = [];
    const chartData = [];
    for (let ep = 1; ep <= n; ep++) {
      let s = env.reset(); let done = false; let steps = 0;

      while (!done && steps < 200) {
        const a = agent.choose(s);
        const { nextState, reward, done: d } = env.step(s, a);
        agent.update(s, a, reward, nextState);
        s = nextState; done = d; steps++;
        drawMaze(s, false);
        await new Promise(r => setTimeout(r, 5));
      }
      agent.decay();
      drawMaze(s, true);
      const success = done;
      log.push({ ep, steps, success });
      setEpisodes([...log]);
      chartData.push({ ep, steps });
      setChartOptions({
        minHeight: 200,
        minWidth: 200,
        width: "80vw",
        height: "80vw",
        data: [...chartData],
        axes: chartOptions.axes,
        series: chartOptions.series,
      });
      await new Promise(r => setTimeout(r, 100)); // pause between episodes
    }

    setEpisodeLimit(10);
    setAgent(() => new QAgent(
      64, 4,
      { alpha: 0.5, gamma: 0.95, epsilon: 1, epsMin: 0.05, epsDecay: 0.95 }
    ));
    setRunning(false);
  }

  const handleEpisodeLimitChange = (value: string) => {
    console.log("value - ", value);
    setEpisodeLimit(Number(value));
  }

  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-col w-full justify-between md:justify-start max-w-6xl self-center">
        <div ref={scrollContainerRef} className="flex h-full flex-row justify-between w-full overflow-x-auto snap-x snap-mandatory">
          <div className="flex flex-none flex-row snap-center w-full md:w-1/2 aspect-square">
            <canvas ref={canvasRef} width={240} height={240} className="w-full h-full" />
          </div>

          <div className="flex flex-none flex-col snap-start w-full md:w-1/2 aspect-square">
            <div className="flex flex-col flex-grow w-full h-full">
              <AgCharts options={chartOptions} className="w-full h-full" />
            </div>
          </div>
        </div>
        <div className="flex flex-row justify-between items-center mb-6 mt-4 md:hidden">
          <button onClick={() => scrollToStart()} className='flex justify-center items-center mt-10 hover:cursor-pointer hover:scale-105 transition-all duration-300'>
            <svg fill="white" transform="rotate(0)" height="20px" width="20px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 511.955 511.955" xmlSpace="preserve">
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
              <g id="SVGRepo_iconCarrier">
                <g>
                  <g>
                    <path d="M511.813,254.103c-0.96-5.227-5.653-10.853-10.88-8.853H36.293l195.2-195.093c4.053-4.267,3.947-10.987-0.213-15.04 c-4.16-3.947-10.667-3.947-14.827,0L3.12,248.45c-4.16,4.16-4.16,10.88,0,15.04l213.333,213.333 c4.267,4.053,10.987,3.947,15.04-0.213c3.947-4.16,3.947-10.667,0-14.827l-195.2-195.2h464.96 C507.76,266.583,512.88,260.717,511.813,254.103z"></path>
                  </g>
                </g>
              </g>
            </svg>
            <h3 className='ml-4 font-light'>Maze</h3>
          </button>

          <button onClick={() => scrollToEnd()} className='flex justify-center items-center mt-10 hover:cursor-pointer hover:scale-105 transition-all duration-300'>
            <h3 className='mr-4 font-light'>Graph</h3>
            <svg className="rotate-180" fill="white" height="20px" width="20px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 511.955 511.955" xmlSpace="preserve">
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
              <g id="SVGRepo_iconCarrier">
                <g>
                  <g>
                    <path d="M511.813,254.103c-0.96-5.227-5.653-10.853-10.88-8.853H36.293l195.2-195.093c4.053-4.267,3.947-10.987-0.213-15.04 c-4.16-3.947-10.667-3.947-14.827,0L3.12,248.45c-4.16,4.16-4.16,10.88,0,15.04l213.333,213.333 c4.267,4.053,10.987,3.947,15.04-0.213c3.947-4.16,3.947-10.667,0-14.827l-195.2-195.2h464.96 C507.76,266.583,512.88,260.717,511.813,254.103z"></path>
                  </g>
                </g>
              </g>
            </svg>
          </button>

        </div>
        <div className="flex flex-col mt-2 block justify-center">
          <span className="text-sm text-gray-500 text-center">Trials</span>
          <RadioGroup value={String(episodeLimit)} onValueChange={(value) => handleEpisodeLimitChange(value)} className="flex flex-row mt-1 justify-center">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="10" id="option-one" />
              <Label htmlFor="option-one">10</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="50" id="option-two" />
              <Label htmlFor="option-two">50</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="100" id="option-three" />
              <Label htmlFor="option-three">100</Label>
            </div>
          </RadioGroup>
          <Button
            // asChild 
            variant="default"
            disabled={running}
            onClick={() => runEpisodes(episodeLimit)}
            className="mt-2 bg-green-500 hover:bg-green-600 text-white rounded-none mt-4"
          >
            START {episodeLimit}
          </Button>
        </div>
        <div className="flex flex-row justify-between items-center font-light mt-10">
          <p>Note: Using the Q-Learning algorithm to navigate a maze in fewer steps with each trail as the agent learns.</p>
        </div>
      </div>
    </div>
  );
}