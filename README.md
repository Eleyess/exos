# React + TypeScript Checkpoint

## 📌 Description

Ce projet consiste à convertir des composants React JavaScript en TypeScript et à consommer une API simple.

On travaille avec :

* React
* TypeScript
* Axios
* JSONPlaceholder API

---

# 🚀 Installation du projet

## 1. Créer le projet React avec TypeScript

```bash
npx create-react-app my-app --template typescript
cd my-app
npm start
```

---

## 2. Installer Axios

```bash
npm install axios
```

---

# 📁 Structure du projet

```
src/
│
├── App.tsx
├── Greeting.tsx
├── Counter.tsx
└── index.tsx
```

---

# 🟦 Partie 1 : Greeting Component

## 📌 Fichier : `src/Greeting.tsx`

### Objectif :

Créer un composant fonctionnel avec des props typées.

### Code :

```tsx
import React from "react";

interface GreetingProps {
  name: string;
}

const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
```

---

## 📌 Fichier : `src/App.tsx`

```tsx
import React from "react";
import Greeting from "./Greeting";

function App() {
  return (
    <div>
      <Greeting name="Abdillahi" />
    </div>
  );
}

export default App;
```

---

# 🟨 Partie 2 : Counter Component

## 📌 Fichier : `src/Counter.tsx`

### Objectif :

Créer un composant class avec state typé.

### Code :

```tsx
import React, { Component } from "react";

interface CounterState {
  count: number;
}

class Counter extends Component<{}, CounterState> {
  state: CounterState = {
    count: 0,
  };

  increment = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
```

---

## 📌 Fichier : `src/App.tsx` (mise à jour)

```tsx
import React from "react";
import Counter from "./Counter";

function App() {
  return (
    <div>
      <Counter />
    </div>
  );
}

export default App;
```

---

# 📌 Concepts appris

✔ Création d’un projet React TypeScript
✔ Typage des props avec interface
✔ Typage du state
✔ Utilisation de composants fonctionnels et class
✔ Manipulation de state avec setState

---

# 🌐 API utilisée

Le projet peut être étendu avec l’API :

https://jsonplaceholder.typicode.com/users

---

# 🎯 Objectif final

* Comprendre TypeScript dans React
* Sécuriser les composants avec des types
* Structurer un projet propre
* Préparer des projets professionnels
