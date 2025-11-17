import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white p-4 shadow-md mb-8">
      <div className="container mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-green-600 text-center">
          Controle de Despesas Familiares
        </h1>
      </div>
    </header>
  );
};

export default Header;