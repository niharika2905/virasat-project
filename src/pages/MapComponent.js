import React from 'react';
import IndiaMap from 'react-svgmap-india'; // Assuming you have a package to render India map SVG

export default function MapComponent({ setSelectedState }) {
    const handleStateClick = (stateName) => {
        setSelectedState(stateName); // Update selected state in the parent component
        alert(`You clicked on ${stateName}`);
    };

    const handleMouseEnter = (stateName) => {
        setSelectedState(stateName); // Update hovered state in the parent component
    };

    const handleMouseLeave = () => {
        setSelectedState(''); // Clear hovered state when the mouse leaves
    };

    return (
        <div style={{ textAlign: 'center' }}>
            <IndiaMap
                onClick={(selectedValue) => handleStateClick(selectedValue)}
                onMouseEnter={(hoveredValue) => handleMouseEnter(hoveredValue)}
                onMouseLeave={() => handleMouseLeave()}
                size="500px"
                mapColor="white"
                strokeColor="#4f4f4f"
                strokeWidth="1"
                hoverColor="#48d8f5"
            />
        </div>
    );
}
