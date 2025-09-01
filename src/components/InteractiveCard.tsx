import React from 'react'; // ¡LA COMA HA SIDO ELIMINADA!
import { Button, Card } from '@heroui/react';

export const InteractiveCard = () => {
  const [count, setCount] = React.useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <Card className="bg-gray-800 border border-gray-700 p-6">
      <h2 className="text-xl font-bold text-cyan-400 mb-2">
        Componente Interactivo (React)
      </h2>
      <p className="text-gray-300 mb-4">
        Esta tarjeta es una "isla" de React. El backend funciona. ¡Haz clic en el botón!
      </p>
      <Button color="primary" onClick={handleClick}>
        Clics: {count}
      </Button>
    </Card>
  );
};