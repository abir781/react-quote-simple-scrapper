import React, { useEffect, useState } from 'react';

const Renderquote = () => {

    const [quotes, setquotes]=useState([]);

     useEffect(() => {
    fetch("http://localhost:4000/ukti")
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setquotes(data);
      })
      .catch(err => console.error(err)); // optional: handle errors
  }, []);

   
    return (
       <div>
  {quotes.map((singlequote, index) => {
    return (
      <div key={index}>
        <p>{singlequote.text}</p>
      </div>
    );
  })}
</div>
    );
};

export default Renderquote;