import React from "react";
const ListItem = React.memo(({ item }) => {
  console.log(`Rendering ListItem: ${item}`); 
  return (
    <li className="px-4 py-3 bg-white border-b border-gray-200 rounded-lg shadow-sm mb-2 transition-transform duration-200 ease-in-out hover:scale-105">
      {item}
    </li>
  );
});

export default ListItem