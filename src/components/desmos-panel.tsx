"use client";

import { ChevronDown, Expand, Minimize2, MoveDiagonal2, PanelRightOpen, X } from "lucide-react";
import { CSSProperties, useMemo, useState } from "react";

type CalculatorMode = "closed" | "fixed" | "popup";
type CalculatorType = "graphing" | "scientific";

interface PopupRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface DesmosPanelProps {
  mode: CalculatorMode;
  calculatorType: CalculatorType;
  minimized: boolean;
  fullscreen: boolean;
  popupRect: PopupRect;
  onCalculatorTypeChange: (value: CalculatorType) => void;
  onOpenPopup: () => void;
  onDock: () => void;
  onToggleMinimized: () => void;
  onClose: () => void;
  onEnterFullscreen: () => void;
  onExitFullscreen: () => void;
  onDragStart: (event: React.PointerEvent<HTMLDivElement>) => void;
  onResizeStart: (edge: "left" | "right" | "bottom", event: React.PointerEvent<HTMLDivElement>) => void;
}

function ScientificCalculator() {
  const [expression, setExpression] = useState("");
  const [display, setDisplay] = useState("0");

  const buttons = [
    ["7", "8", "9", "/", "sqrt"],
    ["4", "5", "6", "*", "^"],
    ["1", "2", "3", "-", "("],
    ["0", ".", "pi", "+", ")"],
    ["sin", "cos", "tan", "log", "ln"]
  ];

  const appendValue = (value: string) => {
    const normalized =
      value === "pi" ? "pi" : value === "sqrt" ? "sqrt(" : ["sin", "cos", "tan", "log", "ln"].includes(value) ? `${value}(` : value;
    const nextExpression = `${expression}${normalized}`;
    setExpression(nextExpression);
    setDisplay(nextExpression);
  };

  const clearAll = () => {
    setExpression("");
    setDisplay("0");
  };

  const backspace = () => {
    const next = expression.slice(0, -1);
    setExpression(next);
    setDisplay(next || "0");
  };

  const evaluateExpression = () => {
    try {
      const sanitized = expression
        .replace(/pi/g, "Math.PI")
        .replace(/\bln\(/g, "Math.log(")
        .replace(/\blog\(/g, "Math.log10(")
        .replace(/\bsqrt\(/g, "Math.sqrt(")
        .replace(/\bsin\(/g, "Math.sin(")
        .replace(/\bcos\(/g, "Math.cos(")
        .replace(/\btan\(/g, "Math.tan(")
        .replace(/\^/g, "**");

      const result = Function(`"use strict"; return (${sanitized});`)();
      const output = Number.isFinite(result) ? String(result) : "Error";
      setExpression(output === "Error" ? expression : output);
      setDisplay(output);
    } catch {
      setDisplay("Error");
    }
  };

  return (
    <div className="scientific-calculator">
      <div className="scientific-calculator__display">
        <span>{display}</span>
      </div>
      <div className="scientific-calculator__controls">
        <button type="button" className="icon-pill" onClick={clearAll}>
          AC
        </button>
        <button type="button" className="icon-pill" onClick={backspace}>
          Del
        </button>
        <button type="button" className="primary-button" onClick={evaluateExpression}>
          =
        </button>
      </div>
      <div className="scientific-calculator__grid">
        {buttons.flat().map((value) => (
          <button key={value} type="button" className="choice-button scientific-calculator__button" onClick={() => appendValue(value)}>
            <span>{value}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function CalculatorBody({ calculatorType }: { calculatorType: CalculatorType }) {
  if (calculatorType === "scientific") {
    return <ScientificCalculator />;
  }

  return (
    <div className="desmos-frame-shell">
      <iframe
        src="https://www.desmos.com/calculator"
        title="Desmos graphing calculator"
        className="desmos-frame"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="clipboard-write"
      />
    </div>
  );
}

export function DesmosPanel({
  mode,
  calculatorType,
  minimized,
  fullscreen,
  popupRect,
  onCalculatorTypeChange,
  onOpenPopup,
  onDock,
  onToggleMinimized,
  onClose,
  onEnterFullscreen,
  onExitFullscreen,
  onDragStart,
  onResizeStart
}: DesmosPanelProps) {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const popupStyle: CSSProperties = useMemo(
    () =>
      fullscreen
        ? {}
        : {
            left: popupRect.x,
            top: popupRect.y,
            width: popupRect.width,
            height: popupRect.height
          },
    [fullscreen, popupRect]
  );

  if (mode === "closed") {
    return null;
  }

  const switcher = (
    <div className="calculator-switcher">
      <button
        type="button"
        className={switcherOpen ? "calculator-switcher__button calculator-switcher__button--open" : "calculator-switcher__button"}
        onClick={() => setSwitcherOpen((current) => !current)}
        aria-haspopup="listbox"
        aria-expanded={switcherOpen}
      >
        <span>{calculatorType === "graphing" ? "Graphing" : "Scientific"}</span>
        <ChevronDown size={14} className={switcherOpen ? "chevron-open" : ""} />
      </button>
      {switcherOpen ? (
        <div className="calculator-switcher__menu" role="listbox">
          {(["graphing", "scientific"] as CalculatorType[]).map((option) => (
            <button
              key={option}
              type="button"
              className={calculatorType === option ? "calculator-switcher__option calculator-switcher__option--active" : "calculator-switcher__option"}
              onClick={() => {
                onCalculatorTypeChange(option);
                setSwitcherOpen(false);
              }}
            >
              {option === "graphing" ? "Graphing" : "Scientific"}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );

  if (mode === "fixed") {
    return (
      <aside className="panel desmos-panel reveal-card is-visible" aria-label="Calculator">
        <div className="desmos-panel__minimal-bar">
          <button type="button" className="icon-button desmos-icon-button" onClick={onOpenPopup} title="Pop out calculator" aria-label="Pop out calculator">
            <MoveDiagonal2 size={16} />
          </button>
          {switcher}
          <div />
        </div>
        <CalculatorBody calculatorType={calculatorType} />
      </aside>
    );
  }

  return (
    <div className={fullscreen ? "desmos-popup desmos-popup--fullscreen" : "desmos-popup"} style={popupStyle}>
      <div className="desmos-popup__chrome">
        <div className="desmos-popup__header" onPointerDown={fullscreen ? undefined : onDragStart}>
          <div className="desmos-popup__title">Calculator</div>
          {switcher}
          <div className="desmos-popup__actions">
            {!fullscreen ? (
              <button type="button" className="icon-button desmos-icon-button" onClick={onEnterFullscreen} title="Full screen" aria-label="Full screen">
                <Expand size={16} />
              </button>
            ) : null}
            <button type="button" className="icon-button desmos-icon-button" onClick={onDock} title="Dock to side" aria-label="Dock to side">
              <PanelRightOpen size={16} />
            </button>
            <button type="button" className="icon-button desmos-icon-button" onClick={onToggleMinimized} title={minimized ? "Open calculator" : "Minimize calculator"} aria-label={minimized ? "Open calculator" : "Minimize calculator"}>
              <Minimize2 size={16} />
            </button>
            <button type="button" className="icon-button desmos-icon-button" onClick={onClose} title="Close calculator" aria-label="Close calculator">
              <X size={16} />
            </button>
          </div>
        </div>

        {!minimized ? (
          <>
            <div className="desmos-popup__body">
              <CalculatorBody calculatorType={calculatorType} />
            </div>
            {!fullscreen ? (
              <>
                <div className="desmos-resize-handle desmos-resize-handle--left" onPointerDown={(event) => onResizeStart("left", event)} />
                <div className="desmos-resize-handle desmos-resize-handle--right" onPointerDown={(event) => onResizeStart("right", event)} />
                <div className="desmos-resize-handle desmos-resize-handle--bottom" onPointerDown={(event) => onResizeStart("bottom", event)} />
              </>
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  );
}
