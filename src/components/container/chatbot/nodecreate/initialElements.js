export const nodes = [
  {
    id: "1",
    type: "input",
    position: { x: 250, y: 100 },
    data: { label: "Start" },
  },
  {
    id: "2",
    type: "textUpdater",
    position: { x: 250, y: 250 },
    data: { label: "Decision" },
  },
  {
    id: "3",
    type: "send message",
    position: { x: 250, y: 400 },
    data: { label: "Send Message" },
  },
  {
    id: "4",
    type: "send message",
    position: { x: 250, y: 450 },
    data: { label: "Send Message" },
  },
];

export const edges = [
  { id: "e1-2", source: "1", target: "2" },
  { id: "e2-3", source: "2", target: "3" },
  { id: "e3-4", source: "1", target: "3" },
];
