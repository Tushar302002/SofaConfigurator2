import React from 'react'
import FloatingLeftCard from './FloatingLeftCard'
import FloatingBottomCard from './FloatingBottomCard';

function UI({showMeasurements, setShowMeasurements,setActiveMaterial,setCategorySelectedMaterial,clickedMeshCategory,setClickedMeshCategory,activeMaterial,categorySelectedMaterial}) {
    return (
        <>
            <FloatingLeftCard 
            showMeasurements={showMeasurements} 
            setShowMeasurements={setShowMeasurements}
            activeMaterial={activeMaterial}
            setActiveMaterial={setActiveMaterial}
            setCategorySelectedMaterial={setCategorySelectedMaterial}
            clickedMeshCategory={clickedMeshCategory}
            setClickedMeshCategory={setClickedMeshCategory}
            categorySelectedMaterial={categorySelectedMaterial}
            />
            <FloatingBottomCard />
        </>
    );
}

export default UI;