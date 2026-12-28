import pi from "../lib/pi";

type PiWorkerScope = {
  onmessage: ((event: MessageEvent<number>) => void) | null;
  postMessage: (message: number) => void;
};

const workerScope = self as unknown as PiWorkerScope;

workerScope.onmessage = (event) => {
  workerScope.postMessage(pi(event.data));
};
