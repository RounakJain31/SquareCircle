import React from "react";
import "./App.css";


export default function App() {
    return (
    <div className="app-root">
    <h1 className="title">Square & Circle</h1>

    <div className="square" data-testid="square">
    <div className="circle" data-testid="circle" />
    </div>
    </div>
    );
}