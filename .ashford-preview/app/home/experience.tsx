"use client";
import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Icon } from "./ui";

export type Brief = {
  room: number;
  palette?: string;
  estimate?: string;
  project?: string;
};
const Context = createContext<{
  brief: Brief;
  change: (next: Brief) => void;
} | null>(null);
export function useBrief() {
  return useContext(Context)!;
}
export function Experience({ children }: { children: ReactNode }) {
  const [brief, change] = useState<Brief>({ room: -1 });
  return (
    <Context.Provider value={{ brief, change }}>{children}</Context.Provider>
  );
}
export function Attach({
  data,
  children,
}: {
  data: Brief;
  children: ReactNode;
}) {
  const { brief, change } = useBrief();
  return (
    <a
      className="action"
      href="#quote"
      onClick={(e) => {
        change(brief.room === data.room ? { ...brief, ...data } : data);
        e.currentTarget.closest("dialog")?.close();
      }}
    >
      {children}
      <Icon name="diagonal" />
    </a>
  );
}
export function Panel({
  title,
  button,
  children,
  className = "",
}: {
  title: string;
  button: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [visited,visit]=useState(false);
  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        onClick={() => {
          visit(true);
          ref.current?.showModal();
          ref.current?.scrollTo(0, 0);
        }}
      >
        {button}
      </button>
      <dialog
        ref={ref}
        aria-label={title}
        onClick={(e) => {
          if (
            e.target === e.currentTarget ||
            (e.target as Element).closest("a")
          )
            ref.current?.close();
        }}
      >
        <div className="panel-inner">
          <button
            type="button"
            className="round close"
            aria-label="Close"
            onClick={() => ref.current?.close()}
          >
            <Icon name="close" />
          </button>
          {visited && children}
        </div>
      </dialog>
    </>
  );
}
export function Options({
  label,
  items,
  value,
  select,
}: {
  label: string;
  items: readonly string[];
  value: number;
  select: (index: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className="options">
      {items.map((item, i) => (
        <button
          type="button"
          key={item}
          aria-pressed={value === i}
          onClick={() => select(i)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
