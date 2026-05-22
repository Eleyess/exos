import React from "react";

// 1. On définit le type des props
interface GreetingProps {
  name: string;
}

// 2. On applique le type au composant
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;