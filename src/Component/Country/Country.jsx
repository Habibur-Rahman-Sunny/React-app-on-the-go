import React from 'react';

const Country = ({country}) => {
    return (
        <div>
            <img src={country.flags.flags.png} alt={country.flags.flags.svg} />
            <h2>{country.name.common}</h2>
            <p>Area{country.area.area}</p>
        </div>
    );
};

export default Country;