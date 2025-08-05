import React from "react";

const LinkCard = ({ link }) => {
  return (
    <div className="link-card">
      <h4>{link.title}</h4>
      <a href={link.url} target="_blank" rel="noopener noreferrer">
        {link.url}
      </a>
    </div>
  );
};

export default LinkCard;
