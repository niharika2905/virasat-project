// ArtFormPage.js
import React from 'react';
import { useParams } from 'react-router-dom';
import artFormsData from './artFormsData';

const ArtFormPage = () => {
    const { stateName } = useParams(); // Get state name from URL parameters
    const stateData = artFormsData[stateName];

    if (!stateData) {
        return <h2>Art form information not available.</h2>;
    }

    return (
        <div style={{ textAlign: 'center' }}>
            <h1>{stateName} Art Forms</h1>
            <img src={stateData.image} alt={`${stateName} Art`} style={{ width: '300px', height: 'auto' }} />
            <p>{stateData.description}</p>
        </div>
    );
};

export default ArtFormPage;