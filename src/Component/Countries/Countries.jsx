import React, { use } from 'react';
import Country from '../Country/Country';
const Countries = ({jsonPromise}) => {
    const jsObj = use(jsonPromise)
    console.log(jsObj);
    return (
        <div>
            {
                jsObj.countries.map(country => <Country key={country.cca3.cca3} country = {country}></Country>)
            }
        </div>
    );
};

export default Countries;