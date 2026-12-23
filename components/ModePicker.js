"use client";

import { useState } from "react";
import OptionPicker from "./OptionPicker";

const modes = { asl_letter: "ASL Spelling", asl_word: "ASL Words", csl_word: "CSL Words" };

export default function ModePicker() {
  const [mode, setMode] = useState("asl_letter");

  function change(id) {
    setMode(id);
    window.dispatchEvent(new CustomEvent("dexter:mode", { detail: { id, label: modes[id] } }));
  }

  // The recognition runtime reads data-mode when it finishes loading.
  return (
    <div id="modePicker" className="mode-picker" data-mode={mode}>
      <OptionPicker label="Recognition mode" options={modes} value={mode} onChange={change} />
    </div>
  );
}
