import React, { Component } from "react";

// 1. On définit le type du state
interface CounterState {
  count: number;
}

// 2. On crée le composant avec typage
class Counter extends Component<{}, CounterState> {

  // 3. Initialisation du state
  state: CounterState = {
    count: 0,
  };

  // 4. Fonction pour augmenter le compteur
  increment = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>

        <button onClick={this.increment}>
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;