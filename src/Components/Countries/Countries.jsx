import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css';

const Countries = ({countriesPromise}) => {

    const [visitedCountries, setVisitedCountries] = useState([]);

 const handleVisitedCountries = (country) =>{
        console.log(country);
        const newVisitedCountry = [visitedCountries, country];
        setVisitedCountries(newVisitedCountry);
    };

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;

   

    return (
        <div>
            <h1>On The Go : {countries.length}</h1>
            <h3>Total Visited Country : {visitedCountries.length}</h3>

            
            <div className='Countries'>
                {countries.map(country => (
    <Country
        key={country.ccn3}
        country={country}
        handleVisitedCountries={handleVisitedCountries}
    />
))}
            </div>
        </div>
    );
};

export default Countries;