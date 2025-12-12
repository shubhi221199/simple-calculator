/* eslint-disable default-case */
import { Button, Typography, Box } from "@mui/material";
import React, { useState } from "react";

const Main = () => {
  const [currentValue, setCurrentValue] = useState("");
  const [previousValue, setPreviousValue] = useState("");
  const [operation, setOperation] = useState(null);

  const handleNumber = (num) => {
    setCurrentValue(currentValue + num);
  };

  const handleOperator = (op) => {
    if (!currentValue) return;

    setPreviousValue(currentValue);
    setOperation(op);
    setCurrentValue("");
  };

  const handleBackspace = () => {
    if (currentValue.length > 0) {
      setCurrentValue(currentValue.slice(0, -1));
    }
  };

  const clearAll = () => {
    setCurrentValue("");
    setPreviousValue("");
    setOperation(null);
  };

  const calculate = () => {
    if (!previousValue || !currentValue || !operation) return;

    const prev = Number(previousValue);
    const curr = Number(currentValue);
    let result = 0;

    switch (operation) {
      case "+":
        result = prev + curr;
        break;
      case "-":
        result = prev - curr;
        break;
      case "*":
        result = prev * curr;
        break;
      case "/":
        result = curr === 0 ? "undefined" : prev / curr;
        break;
    }

    setCurrentValue(String(result));
    setPreviousValue("");
    setOperation(null);
  };

  const buttons = [
    "AC",
    "⌫",
    "%",
    "/",
    "7",
    "8",
    "9",
    "*",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "=",
  ];

  const handleClick = (btn) => {
    if (btn === "AC") return clearAll();
    if (btn === "⌫") return handleBackspace();

    if (btn === "%") {
      if (!currentValue) return;
      setCurrentValue(String(Number(currentValue) / 100));
      return;
    }

    if (!isNaN(btn) || btn === ".") return handleNumber(btn);
    if (btn === "=") return calculate();

    return handleOperator(btn);
  };

  return (
    <Box
      sx={{
        width: 360,
        margin: "40px auto",
        padding: 3,
        borderRadius: 5,
        backgroundColor: "#000",
        boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
      }}
    >
      <Box
        sx={{
          color: "white",
          padding: "10px 15px",
          minHeight: 80,
          textAlign: "right",
          marginBottom: 3,
        }}
      >
        <Typography sx={{ fontSize: 22, opacity: 0.6 }}>
          {previousValue && operation ? `${previousValue} ${operation}` : ""}
        </Typography>

        <Typography sx={{ fontSize: 48, fontWeight: "bold" }}>
          {currentValue || "0"}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 1.5,
        }}
      >
        {buttons.map((btn, i) => (
          <Button
            key={i}
            onClick={() => handleClick(btn)}
            sx={{
              height: 70,
              minWidth: 0,
              borderRadius: btn === "0" ? "35px" : "100%",
              gridColumn: btn === "0" ? "span 2" : "span 1",
              fontSize: 26,
              fontWeight: "bold",

              color: ["+", "-", "*", "/", "="].includes(btn)
                ? "white"
                : btn === "AC" || btn === "⌫" || btn === "%"
                ? "black"
                : "white",

              backgroundColor: ["+", "-", "*", "/", "="].includes(btn)
                ? "#FF9500"
                : btn === "AC" || btn === "⌫" || btn === "%"
                ? "#D4D4D2"
                : "#505050",

              "&:hover": {
                backgroundColor: ["+", "-", "*", "/", "="].includes(btn)
                  ? "#e08900"
                  : btn === "AC" || btn === "⌫" || btn === "%"
                  ? "#c1c1be"
                  : "#3d3d3d",
              },
            }}
          >
            {btn}
          </Button>
        ))}
      </Box>
    </Box>
  );
};

export default Main;
