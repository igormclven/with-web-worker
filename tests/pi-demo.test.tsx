import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PiDemo } from "@/components/pi-demo";

class MockWorker {
  static instances: MockWorker[] = [];

  onmessage: ((event: MessageEvent<number>) => void) | null = null;
  onerror: (() => void) | null = null;
  postMessage = vi.fn();
  terminate = vi.fn();

  constructor() {
    MockWorker.instances.push(this);
  }
}

beforeEach(() => {
  MockWorker.instances = [];
  vi.stubGlobal("Worker", MockWorker);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("PiDemo", () => {
  it("creates the worker lazily and sends 100000 iterations", () => {
    render(<PiDemo />);

    expect(MockWorker.instances).toHaveLength(0);

    const button = screen.getByRole("button", { name: "Calculate PI" });
    fireEvent.click(button);

    expect(MockWorker.instances).toHaveLength(1);
    expect(MockWorker.instances[0].postMessage).toHaveBeenCalledWith(100_000);
    expect(button).toBeDisabled();
    expect(screen.getByText("Calculando…")).toBeVisible();
  });

  it("renders the worker result inline", () => {
    render(<PiDemo />);
    fireEvent.click(screen.getByRole("button", { name: "Calculate PI" }));

    const worker = MockWorker.instances[0];
    act(() => {
      worker.onmessage?.(new MessageEvent("message", { data: 3.141572653589808 }));
    });

    expect(screen.getByText("3.141572653589808")).toBeVisible();
    expect(screen.getByRole("button", { name: "Calculate PI" })).toBeEnabled();
  });

  it("shows an accessible error and allows retrying", () => {
    render(<PiDemo />);
    fireEvent.click(screen.getByRole("button", { name: "Calculate PI" }));

    const worker = MockWorker.instances[0];
    act(() => {
      worker.onerror?.();
    });

    expect(worker.terminate).toHaveBeenCalledOnce();
    expect(screen.getByRole("alert")).toHaveTextContent(
      "No se pudo completar el cálculo. Inténtalo de nuevo.",
    );
    expect(screen.getByRole("button", { name: "Calculate PI" })).toBeEnabled();
  });

  it("terminates the worker when the component unmounts", () => {
    const { unmount } = render(<PiDemo />);
    fireEvent.click(screen.getByRole("button", { name: "Calculate PI" }));

    const worker = MockWorker.instances[0];
    unmount();

    expect(worker.terminate).toHaveBeenCalledOnce();
  });
});
